// templum-gads-evento — envia etapas do funil do CRM (Templum OS) ao Google Ads como conversões offline.
// Envio pela Data Manager API (exigida pelo Google para integrações novas). Cadastro das ações pela Google Ads API.
// Chamado pelas automações do CRM (funil INBOUND) com cabeçalho X-Bridge-Key (gads_config.bridge_key_eventos).
// Corpo: {lead_id, evento, email, telefone, gclid, gbraid, wbraid, wpp_ref, valor, teste}
//   evento: reuniao_agendada | compareceu | proposta ; teste=true → Google só VALIDA, nada é contado.
// Outros modos (mesma chave): {"modo":"reprocessar"} reenvia pendências/erros; {"modo":"setup","conta":"2026"|"antiga"} cria as ações.
// Conta antiga (995): recebe "lead" (só ela) e as etapas quando houver clique do anúncio (gclid/gbraid/wbraid).
//   Cada clique pertence a uma conta só: a outra ignora, então não duplica. Para a conta antiga vai SEM e-mail/telefone,
//   para ela não reivindicar por e-mail um lead cujo clique foi da conta 2026.
// 13/11/2026: (1) clique com "teste"/"test" no gclid/gbraid/wbraid vira teste e NUNCA é enviado (status bloqueado_teste).
//             (2) lead de WhatsApp sem código: recupera o clique por horário (até 10 min antes da criação do card),
//                 só quando há UM único clique no intervalo, com anúncio, não usado por outro lead, e nenhum outro
//                 lead de WhatsApp criado no mesmo intervalo. Marcado em wpp_ref como "HORARIO:<código>".
// 17/11/2026: envio repetido do mesmo lead/evento que chega COM identificador depois de um registro "sem_identificador"
//             atualiza esse registro e envia (antes era descartado como duplicado).
// 07/12/2026: formulario também espelha na ação Tally da conta antiga (meta da campanha VENCEDOR 9001),
//             sem mudar metas/primary/CPA. Conta 2026 (Conversão por evento) permanece. modo=backfill_tally_9001.
import { createClient } from "jsr:@supabase/supabase-js@2";

const API = "https://googleads.googleapis.com/v25";
const DM = "https://datamanager.googleapis.com/v1/events:ingest";
const CID = "8207934798"; // Conta 2026 Templum
const CID_ANTIGA = "9951750345"; // Conta antiga (Templum Consultoria)
const CLIQUE_TESTE = /teste|test/i;
const JANELA_HORARIO_MIN = 10;
const ACOES: Record<string, { nome: string; categoria: string }> = {
  reuniao_agendada: { nome: "CRM | Reunião agendada", categoria: "BOOK_APPOINTMENT" },
  compareceu: { nome: "CRM | Compareceu à reunião", categoria: "QUALIFIED_LEAD" },
  proposta: { nome: "CRM | Proposta enviada", categoria: "QUALIFIED_LEAD" },
};
const ACOES_ANTIGA: Record<string, { nome: string; categoria: string; primaria: boolean }> = {
  lead: { nome: "CRM | Lead", categoria: "SUBMIT_LEAD_FORM", primaria: true },
  reuniao_agendada: { ...ACOES.reuniao_agendada, primaria: false },
  compareceu: { ...ACOES.compareceu, primaria: false },
  proposta: { ...ACOES.proposta, primaria: false },
  venda: { nome: "CRM | Venda", categoria: "PURCHASE", primaria: false }, // alimentada pela planilha
};
// Reserva do formulário do site: mesma ação da tag ("Conversão por evento", WEBPAGE) como fonte adicional.
// O Google junta com a tag pelo transactionId (= lead_event_id que a página de obrigado envia).
const ACAO_FORMULARIO = "7637235753";
// Ações Tally da conta antiga usadas nas metas específicas das campanhas (ex.: ISO 9001 + SGI).
// NÃO alterar primary_for_goal nem metas de campanha daqui.
const ACAO_TALLY_ANTIGA: Record<string, string> = {
  "ISO 9001": "6797144587",
  SGI: "6797202227",
  "ISO 14001": "6797205257",
  "ISO 45001": "6797197661",
  "ISO 27001": "6797241024",
  "PBQP-H": "6797196185",
};
const MAX_TENTATIVAS = 72; // reenvio de hora em hora por até 3 dias

const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
const json = (o: unknown, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { "Content-Type": "application/json" } });
const limpo = (v: unknown) => {
  const s = String(v ?? "").trim();
  return !s || /^\{.*\}$/.test(s) || s === "null" || s === "undefined" ? "" : s; // placeholder não resolvido vira vazio
};
const ehCliqueTeste = (...v: unknown[]) => v.some((x) => !!x && CLIQUE_TESTE.test(String(x)));
// Código de atendimento do WhatsApp das LPs: 6 caracteres do alfabeto do gerador (sem 0, O, 1, I, L).
// Aceita qualquer texto em volta: "(ref ABC123)", "Código de atendimento: ABC123", a mensagem inteira ou só "ABC123".
// Devolve os candidatos do fim para o começo; quem decide é o banco (site_whatsapp_refs).
function candidatosRef(v: unknown): string[] {
  const s = limpo(v).toUpperCase();
  if (!s) return [];
  const toks = s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").split(/[^A-Z0-9]+/).filter((t) => /^[A-HJKMNP-Z2-9]{6}$/.test(t));
  return [...new Set(toks.reverse())];
}
async function cfg(chave: string) {
  const { data } = await sb.from("gads_config").select("valor").eq("chave", chave).maybeSingle();
  return data?.valor as string | undefined;
}
async function sha256(s: string) {
  const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
  return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join("");
}
function normEmail(e: string) {
  let s = e.trim().toLowerCase().replace(/\s+/g, "");
  if (!/^[^@]+@[^@]+\.[^@]+$/.test(s)) return "";
  const [u, d] = s.split("@");
  if (d === "gmail.com" || d === "googlemail.com") s = u.replace(/\./g, "") + "@" + d;
  return s;
}
function normTel(t: string) {
  let d = t.replace(/\D/g, "").replace(/^0+/, "");
  if (!d) return "";
  if (!(d.startsWith("55") && (d.length === 12 || d.length === 13))) d = "55" + d;
  return d.length >= 12 && d.length <= 13 ? "+" + d : "";
}
function isoBrasilia(iso: string) {
  const d = new Date(new Date(iso).getTime() - 3 * 3600 * 1000); // UTC-3, sem horário de verão
  return d.toISOString().slice(0, 19) + "-03:00";
}

function normaDeTexto(...vals: unknown[]): string {
  const s = vals.map((v) => String(v || "")).join(" ").toUpperCase();
  if (!s.trim()) return "";
  if (/PBQP/.test(s)) return "PBQP-H";
  if (/27001/.test(s)) return "ISO 27001";
  if (/45001/.test(s)) return "ISO 45001";
  if (/14001/.test(s)) return "ISO 14001";
  if (/9001/.test(s)) return "ISO 9001";
  if (/\bSGI\b/.test(s)) return "SGI";
  return "";
}

/** Resolve a ação Tally da conta antiga pela norma do lead/campanha. Não cria ação nova. */
async function resolverAcaoTallyAntiga(leadId: string, wppRef: string | null, produtoHint = ""): Promise<{ norma: string; acao: string } | null> {
  let campanha = "";
  let produto = limpo(produtoHint);
  const uuid = leadId.replace(/^site:/i, "");
  if (/^[0-9a-f-]{36}$/i.test(uuid)) {
    const { data: l } = await sb.from("templum_inbound_leads").select("utm_campaign,title,source").eq("lead_id", uuid).maybeSingle();
    if (l) {
      campanha = String((l as any).utm_campaign || "");
      if (!produto) produto = String((l as any).title || "");
    }
  }
  if (wppRef) {
    const ref = wppRef.replace(/^HORARIO:/i, "");
    const { data: rf } = await sb.from("site_whatsapp_refs").select("utm_campaign,norma,pagina").eq("ref", ref).maybeSingle();
    if (rf) {
      if (!campanha) campanha = String((rf as any).utm_campaign || "");
      if (!produto) produto = [ (rf as any).norma, (rf as any).pagina ].filter(Boolean).join(" ");
    }
  }
  const norma = normaDeTexto(produto, campanha, produtoHint);
  if (!norma) return null;
  const acao = ACAO_TALLY_ANTIGA[norma];
  if (!acao) return null;
  return { norma, acao };
}

// Lead de WhatsApp que chegou SEM código (a pessoa apagou ou trocou o texto): tenta achar o clique pelo horário.
// Regra conservadora: na dúvida, não associa.
async function recuperarPorHorario(leadId: string) {
  if (!/^[0-9a-f-]{36}$/i.test(leadId)) return null;
  const { data: l } = await sb.from("templum_inbound_leads").select("source,created_at,criado_em_real").eq("lead_id", leadId).maybeSingle();
  if (!l || !/whatsapp/i.test(String(l.source || ""))) return null;
  const t0 = new Date(l.criado_em_real || l.created_at).getTime();
  if (!t0) return null;
  const { data: refs } = await sb.from("site_whatsapp_refs").select("ref,criado_em,gclid,gbraid,wbraid")
    .gte("criado_em", new Date(t0 - JANELA_HORARIO_MIN * 60000).toISOString()).lte("criado_em", new Date(t0 + 60000).toISOString());
  if (!refs || refs.length !== 1) return null; // zero ou mais de um clique no intervalo: não associa
  const rf: any = refs[0];
  if (!(rf.gclid || rf.gbraid || rf.wbraid) || ehCliqueTeste(rf.gclid, rf.gbraid, rf.wbraid)) return null;
  const { count: usado } = await sb.from("gads_eventos").select("id", { count: "exact", head: true })
    .in("wpp_ref", [rf.ref, "HORARIO:" + rf.ref]).neq("lead_id", leadId);
  if ((usado || 0) > 0) return null; // código já ligado a outro lead
  const tr = new Date(rf.criado_em).getTime();
  const { data: outros } = await sb.from("templum_inbound_leads").select("lead_id").ilike("source", "%whatsapp%")
    .gte("created_at", new Date(tr - 60000).toISOString()).lte("created_at", new Date(tr + JANELA_HORARIO_MIN * 60000).toISOString());
  if ((outros || []).some((o: any) => String(o.lead_id) !== leadId)) return null; // outro lead de WhatsApp no mesmo intervalo
  return rf;
}

async function token(dm = true) {
  // dm=true → credencial da Data Manager API (segredos DATAMANAGER_*, separados do Placar); dm=false → Google Ads API (GADS_*)
  const id = (dm && Deno.env.get("DATAMANAGER_CLIENT_ID")) || Deno.env.get("GADS_CLIENT_ID")!;
  const sec = (dm && Deno.env.get("DATAMANAGER_CLIENT_SECRET")) || Deno.env.get("GADS_CLIENT_SECRET")!;
  const rt = (dm && Deno.env.get("DATAMANAGER_REFRESH_TOKEN")) || Deno.env.get("GADS_REFRESH_TOKEN")!;
  const r = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ client_id: id, client_secret: sec, refresh_token: rt, grant_type: "refresh_token" }),
  });
  const j = await r.json();
  if (!j.access_token) throw new Error("token google: " + (j.error_description || j.error));
  const H: Record<string, string> = { Authorization: "Bearer " + j.access_token, "Content-Type": "application/json" };
  return { H, escopos: String(j.scope || "") };
}
async function post(url: string, H: Record<string, string>, body: unknown) {
  const r = await fetch(url, { method: "POST", headers: H, body: JSON.stringify(body) });
  const t = await r.text(); let j: any; try { j = JSON.parse(t); } catch { j = { texto: t.slice(0, 500) }; }
  return { ok: r.ok, status: r.status, j };
}
const erroMsg = (j: any) => {
  const e = Array.isArray(j) ? j[0]?.error : (j?.error || j?.partialFailureError);
  const viol = e?.details?.flatMap((d: any) => d.fieldViolations || d.errors || []) || [];
  const det = viol.map((x: any) => x.description || x.message || x.reason || JSON.stringify(x.errorCode)).filter(Boolean).join(" | ");
  return [e?.status, e?.message, det].filter(Boolean).join(" — ") || JSON.stringify(j).slice(0, 400);
};

// ---------- setup: cria as ações (secundárias) e tira do lance as ações indicadas (Google Ads API) ----------
async function setup(secundarias: string[], conta = "2026") {
  const antiga = conta === "antiga";
  const C = antiga ? CID_ANTIGA : CID;
  const lista: Record<string, { nome: string; categoria: string; primaria?: boolean }> = antiga ? ACOES_ANTIGA : ACOES;
  const prefixo = antiga ? "acao_antiga_" : "acao_";
  const { H } = await token(false);
  const dev = Deno.env.get("GADS_DEV_TOKEN"); if (dev) H["developer-token"] = dev;
  const out: any = { criadas: [], existentes: [], secundarias: [] };
  const q = await post(`${API}/customers/${C}/googleAds:search`, H, { query: "SELECT conversion_action.id, conversion_action.name, conversion_action.status FROM conversion_action WHERE conversion_action.status != 'REMOVED'" });
  if (!q.ok) throw new Error("listar ações: " + erroMsg(q.j));
  const porNome = new Map<string, string>((q.j.results || []).map((r: any) => [r.conversionAction.name, String(r.conversionAction.id)]));
  for (const [ev, a] of Object.entries(lista)) {
    if (ev === "formulario") continue;
    let id = porNome.get(a.nome);
    if (id) out.existentes.push(a.nome);
    else {
      const c = await post(`${API}/customers/${C}/conversionActions:mutate`, H, { operations: [{ create: {
        name: a.nome, type: "UPLOAD_CLICKS", category: a.categoria, status: "ENABLED", primaryForGoal: !!a.primaria,
        countingType: "ONE_PER_CLICK", clickThroughLookbackWindowDays: "90" } }] });
      if (!c.ok) throw new Error(`criar ${a.nome}: ` + erroMsg(c.j));
      id = String(c.j.results[0].resourceName).split("/").pop()!; out.criadas.push(a.nome);
    }
    await sb.from("gads_config").upsert({ chave: prefixo + ev, valor: id!, atualizado_em: new Date().toISOString() });
  }
  if (secundarias.length) {
    const ops = secundarias.map((id) => ({ update: { resourceName: `customers/${C}/conversionActions/${id}`, primaryForGoal: false }, updateMask: "primaryForGoal" }));
    const u = await post(`${API}/customers/${C}/conversionActions:mutate`, H, { operations: ops, partialFailure: true });
    out.secundarias = u.ok ? (u.j.results || []).map((r: any) => r.resourceName || "(falhou)") : [];
    if (!u.ok || u.j.partialFailureError) out.erro_secundarias = erroMsg(u.j);
  }
  out.conta = antiga ? "antiga" : "2026";
  return out;
}

// ---------- envio de um evento (Data Manager API) ----------
async function enviarConta(H: Record<string, string>, conta: string, acao: string, e: any, teste: boolean) {
  const body = {
    destinations: [{ operatingAccount: { accountType: "GOOGLE_ADS", accountId: conta }, productDestinationId: acao.split("/").pop()! }],
    encoding: "HEX", consent: { adUserData: "CONSENT_GRANTED", adPersonalization: "CONSENT_GRANTED" },
    events: [e], validateOnly: teste,
  };
  const r = await post(DM, H, body);
  if (!r.ok) {
    const msg = erroMsg(r.j);
    const permanente = r.status === 400 && !/PERMISSION|SCOPE|UNAUTHENTICATED|not been used|disabled/i.test(msg);
    return { status: permanente ? "falhou" : "erro", erro: `HTTP ${r.status}: ${msg}`, resposta: r.j };
  }
  return { status: teste ? "validado" : "enviado", resposta: r.j };
}
async function enviar(H: Record<string, string>, ev: any) {
  // trava de segurança: clique de teste nunca vai ao Google, nem no modo de validação
  if (ehCliqueTeste(ev.gclid, ev.gbraid, ev.wbraid)) return { status: "bloqueado_teste", erro: "clique de teste: nunca enviado ao Google" };
  const e: any = { eventTimestamp: isoBrasilia(ev.momento), transactionId: ev.order_id, eventSource: "WEB" };
  if (ev.valor) { e.conversionValue = Number(ev.valor); e.currency = "BRL"; }
  const ad: any = {};
  if (ev.gclid) ad.gclid = ev.gclid; else if (ev.gbraid) ad.gbraid = ev.gbraid; else if (ev.wbraid) ad.wbraid = ev.wbraid;
  if (Object.keys(ad).length) e.adIdentifiers = ad;
  const ids: any[] = [];
  if (ev.email_sha256) ids.push({ emailAddress: ev.email_sha256 });
  if (ev.telefone_sha256) ids.push({ phoneNumber: ev.telefone_sha256 });
  if (ids.length) e.userData = { userIdentifiers: ids };
  const teste = !!ev.teste;
  const soAntiga = ev.evento === "lead" || ev.destino === "antiga";

  // conta antiga: só com clique do anúncio e sem dados pessoais (evita reivindicar lead da conta 2026 por e-mail)
  let antiga: any = null;
  if (ACOES_ANTIGA[ev.evento] && e.adIdentifiers) {
    const acaoA = await cfg("acao_antiga_" + ev.evento);
    if (!acaoA) antiga = { status: "erro", erro: "ação da conta antiga não configurada (rode o setup com conta=antiga)" };
    else { const eA = { ...e }; delete eA.userData; antiga = await enviarConta(H, CID_ANTIGA, acaoA, eA, teste); }
  }
  if (soAntiga) {
    if (!e.adIdentifiers) return { status: "sem_identificador", erro: "conta antiga exige gclid/gbraid/wbraid" };
    if (!antiga) return { status: "falhou", erro: "evento sem ação na conta antiga" };
    return { status: antiga.status, erro: antiga.erro, resposta: { conta_antiga: antiga.resposta ?? null } };
  }

  // conta 2026: comportamento de sempre
  let acao = ev.evento === "formulario" ? ACAO_FORMULARIO : await cfg("acao_" + ev.evento);
  if (!acao) return { status: "erro", erro: "ação de conversão não configurada (rode o setup)" };
  if (!e.adIdentifiers && !e.userData) return { status: "sem_identificador", erro: "sem gclid/gbraid/wbraid, e-mail ou telefone" };
  const r = await enviarConta(H, CID, acao, e, teste);

  // formulario: espelha na Tally da conta antiga (ação já usada na meta da campanha). Sem mudar metas.
  let tally: any = null;
  if (ev.evento === "formulario" && e.adIdentifiers) {
    const mapa = await resolverAcaoTallyAntiga(String(ev.lead_id || ""), ev.wpp_ref || null, limpo(ev.produto));
    if (mapa) {
      const eT = { ...e }; delete eT.userData;
      const envio = await enviarConta(H, CID_ANTIGA, mapa.acao, eT, teste);
      tally = { norma: mapa.norma, acao: mapa.acao, status: envio.status, erro: envio.erro ?? null, resposta: envio.resposta ?? null };
    } else {
      tally = { status: "ignorado", erro: "norma sem ação Tally mapeada" };
    }
  }

  const resposta = {
    conta_2026: r.resposta ?? null,
    conta_antiga: antiga ? { status: antiga.status, erro: antiga.erro ?? null } : null,
    conta_antiga_tally: tally,
  };
  // Status principal continua sendo o da Conta 2026 (formulario) / etapa CRM.
  // Se o espelho Tally falhar, registra no payload mas não derruba o envio 2026.
  return { status: r.status, erro: r.erro, resposta };
}
async function processar(H: Record<string, string>, row: any) {
  const res: any = await enviar(H, row);
  const tent = (row.tentativas || 0) + 1;
  let status = res.status;
  if (status === "erro" && tent >= MAX_TENTATIVAS) status = "falhou";
  await sb.from("gads_eventos").update({ status, tentativas: tent, ultimo_erro: res.erro ?? null, resposta: res.resposta ?? null,
    enviado_em: status === "enviado" ? new Date().toISOString() : null }).eq("id", row.id);
  return { id: row.id, evento: row.evento, status, erro: res.erro, resposta: res.resposta };
}

/** Backfill: manda de novo só o espelho Tally ISO 9001, sem alterar metas nem recriar CRM | Lead. */
async function backfillTally9001(H: Record<string, string>, limite = 40) {
  const acao = ACAO_TALLY_ANTIGA["ISO 9001"];
  const { data: leads } = await sb.from("templum_inbound_leads")
    .select("lead_id,utm_campaign,source,created_at")
    .ilike("utm_campaign", "%ISO-9001%")
    .gte("created_at", new Date(Date.now() - 21 * 86400000).toISOString())
    .order("created_at", { ascending: false })
    .limit(80);
  const out: any[] = [];
  for (const l of leads || []) {
    if (out.length >= limite) break;
    const leadId = String((l as any).lead_id);
    const camp = String((l as any).utm_campaign || "");
    if (!/RS-TESTE-VENCEDOR|ISO-9001/i.test(camp)) continue;
    // Preferir formulario (wpp-{ref}); senão lead com gclid (form site).
    const { data: form } = await sb.from("gads_eventos").select("*")
      .eq("lead_id", leadId).eq("evento", "formulario").eq("status", "enviado").eq("teste", false)
      .not("gclid", "is", null).order("criado_em", { ascending: false }).limit(1).maybeSingle();
    let row: any = form;
    if (!row) {
      const { data: leadEv } = await sb.from("gads_eventos").select("*")
        .eq("lead_id", leadId).eq("evento", "lead").eq("status", "enviado").eq("teste", false)
        .not("gclid", "is", null).order("criado_em", { ascending: false }).limit(1).maybeSingle();
      row = leadEv;
    }
    if (!row || !(row.gclid || row.gbraid || row.wbraid)) {
      out.push({ lead_id: leadId, status: "sem_clique" });
      continue;
    }
    // Já espelhou?
    const ja = row.resposta && (row.resposta as any).conta_antiga_tally;
    if (ja && ja.status === "enviado" && String(ja.acao) === acao) {
      out.push({ lead_id: leadId, status: "ja_enviado", order_id: row.order_id });
      continue;
    }
    const e: any = {
      eventTimestamp: isoBrasilia(row.momento || row.criado_em || new Date().toISOString()),
      transactionId: row.evento === "formulario" ? row.order_id : `${row.order_id}:tally9001`,
      eventSource: "WEB",
      adIdentifiers: row.gclid ? { gclid: row.gclid } : (row.gbraid ? { gbraid: row.gbraid } : { wbraid: row.wbraid }),
    };
    const envio = await enviarConta(H, CID_ANTIGA, acao, e, false);
    const tally = { norma: "ISO 9001", acao, status: envio.status, erro: envio.erro ?? null, resposta: envio.resposta ?? null, backfill: true };
    const resp = { ...(typeof row.resposta === "object" && row.resposta ? row.resposta : {}), conta_antiga_tally: tally };
    await sb.from("gads_eventos").update({ resposta: resp }).eq("id", row.id);
    out.push({ lead_id: leadId, order_id: e.transactionId, via: row.evento, status: envio.status, erro: envio.erro ?? null });
  }
  return { ok: true, processados: out.length, out };
}

Deno.serve(async (req) => {
  if (req.method !== "POST") return json({ ok: false, erro: "use POST" }, 405);
  const chave = await cfg("bridge_key_eventos");
  if (!chave || req.headers.get("x-bridge-key") !== chave) return json({ ok: false, erro: "nao_autorizado" }, 401);
  let b: any = {}; try { b = await req.json(); } catch { return json({ ok: false, erro: "corpo_invalido" }, 400); }
  try {
    if (b.modo === "setup") return json({ ok: true, ...(await setup(Array.isArray(b.secundarias) ? b.secundarias : [], b.conta === "antiga" ? "antiga" : "2026")) });
    if (b.modo === "escopos") { const { escopos } = await token(); return json({ ok: true, escopos }); }
    if (b.modo === "reprocessar") {
      const { H } = await token();
      const { data } = await sb.from("gads_eventos").select("*").in("status", ["pendente", "erro"]).eq("teste", false)
        .lt("tentativas", MAX_TENTATIVAS).order("id").limit(50);
      const out = []; for (const r of data || []) out.push(await processar(H, r));
      return json({ ok: true, processados: out.length, out });
    }
    if (b.modo === "backfill_tally_9001") {
      const { H } = await token();
      return json(await backfillTally9001(H, Math.min(80, Number(b.limite) || 40)));
    }
    const evento = limpo(b.evento), lead = limpo(b.lead_id);
    if (!ACOES[evento] && evento !== "formulario" && evento !== "lead") return json({ ok: false, erro: "evento inválido" }, 400);
    const tx = limpo(b.transaction_id);
    if (evento === "formulario" && !tx) return json({ ok: false, erro: "formulário exige transaction_id" }, 400);
    if (!lead) return json({ ok: false, erro: "sem lead_id" }, 400);
    const email = normEmail(limpo(b.email)), tel = normTel(limpo(b.telefone));
    let teste = b.teste === true || b.teste === "true";
    // Lead vindo do WhatsApp das LPs: sem gclid no card, mas com o código de atendimento gravado pela SDR.
    // Busca o clique do anúncio pelo código em site_whatsapp_refs (aceita qualquer texto em volta do código).
    const cands = candidatosRef(b.wpp_ref);
    let wppRef: string | null = cands[0] || null;
    let gclid = limpo(b.gclid) || null, gbraid = limpo(b.gbraid) || null, wbraid = limpo(b.wbraid) || null;
    if (cands.length) {
      const { data: rfs } = await sb.from("site_whatsapp_refs").select("ref,gclid,gbraid,wbraid").in("ref", cands);
      const rf: any = cands.map((c) => (rfs || []).find((x: any) => x.ref === c)).find(Boolean);
      if (rf) {
        wppRef = rf.ref;
        if (!gclid && !gbraid && !wbraid) { gclid = rf.gclid || null; gbraid = rf.gbraid || null; wbraid = rf.wbraid || null; }
      }
    }
    // Sem clique e sem código válido: tenta recuperar pelo horário (só leads de WhatsApp, regra conservadora).
    let recuperado = false;
    if (!gclid && !gbraid && !wbraid) {
      try {
        const rh: any = await recuperarPorHorario(lead);
        if (rh) { gclid = rh.gclid || null; gbraid = rh.gbraid || null; wbraid = rh.wbraid || null; wppRef = "HORARIO:" + rh.ref; recuperado = true; }
      } catch (_) { /* recuperação é opcional: segue sem clique */ }
    }
    // Clique de teste (gclid falso como TESTE_WPP): registra como teste e não envia.
    const cliqueTeste = ehCliqueTeste(gclid, gbraid, wbraid);
    if (cliqueTeste) teste = true;
    const row = {
      lead_id: lead, evento,
      order_id: evento === "formulario" ? (teste ? `${tx}:teste:${Date.now()}` : tx) : `${lead}:${evento}${teste ? ":teste:" + Date.now() : ""}`,
      momento: limpo(b.momento) || new Date().toISOString(),
      gclid, gbraid, wbraid, wpp_ref: wppRef,
      tem_email: !!email, tem_telefone: !!tel,
      email_sha256: email ? await sha256(email) : null, telefone_sha256: tel ? await sha256(tel) : null,
      valor: Number(limpo(b.valor)) || null, teste,
      destino: limpo(b.destino) === "antiga" ? "antiga" : null,
      produto: limpo(b.produto) || limpo(b.norma) || null,
    };
    // produto não é coluna: remove antes do insert
    const produtoHint = row.produto;
    delete (row as any).produto;
    const ins = await sb.from("gads_eventos").insert(row).select("*").single();
    if (ins.error) {
      if (/duplicate key/i.test(ins.error.message)) {
        // 17/11/2026: se o registro anterior ficou "sem_identificador" e este envio trouxe o clique
        // (ou e-mail/telefone, fora da conta antiga), atualiza o registro e envia, em vez de descartar.
        const { data: ex } = await sb.from("gads_eventos").select("*").eq("order_id", row.order_id).maybeSingle();
        const temClique = !!(gclid || gbraid || wbraid);
        const soAnt = evento === "lead" || row.destino === "antiga";
        const temUsuario = !soAnt && !!(row.email_sha256 || row.telefone_sha256);
        if (ex && ex.status === "sem_identificador" && !ex.teste && !teste && (temClique || temUsuario)) {
          const upd: any = { status: "pendente", tentativas: 0, ultimo_erro: "atualizado: identificador chegou depois" };
          if (temClique) { upd.gclid = gclid; upd.gbraid = gbraid; upd.wbraid = wbraid; }
          if (wppRef) upd.wpp_ref = wppRef;
          if (row.email_sha256) { upd.email_sha256 = row.email_sha256; upd.tem_email = true; }
          if (row.telefone_sha256) { upd.telefone_sha256 = row.telefone_sha256; upd.tem_telefone = true; }
          const { data: atual } = await sb.from("gads_eventos").update(upd).eq("id", ex.id).select("*").single();
          let H2: Record<string, string>;
          try { H2 = (await token()).H; } catch (_) { return json({ ok: true, id: ex.id, atualizado: true, status: "pendente", na_fila: true }); }
          const r2 = await processar(H2, { ...atual, produto: produtoHint });
          return json({ ok: r2.status !== "falhou", atualizado: true, ...r2 });
        }
        // Já enviado: se for formulario, tenta só o espelho Tally (idempotente via transactionId na ação).
        if (ex && evento === "formulario" && ex.status === "enviado" && !teste && temClique) {
          const { H } = await token();
          const mapa = await resolverAcaoTallyAntiga(lead, wppRef || ex.wpp_ref, produtoHint || "");
          if (mapa) {
            const eT: any = {
              eventTimestamp: isoBrasilia(ex.momento || new Date().toISOString()),
              transactionId: ex.order_id,
              eventSource: "WEB",
              adIdentifiers: gclid ? { gclid } : (gbraid ? { gbraid } : { wbraid }),
            };
            const envio = await enviarConta(H, CID_ANTIGA, mapa.acao, eT, false);
            const tally = { norma: mapa.norma, acao: mapa.acao, status: envio.status, erro: envio.erro ?? null, resposta: envio.resposta ?? null };
            const resp = { ...(typeof ex.resposta === "object" && ex.resposta ? ex.resposta : {}), conta_antiga_tally: tally };
            await sb.from("gads_eventos").update({ resposta: resp }).eq("id", ex.id);
            return json({ ok: envio.status === "enviado", duplicado: true, tally_espelhado: true, id: ex.id, tally });
          }
        }
        return json({ ok: true, duplicado: true });
      }
      throw new Error(ins.error.message);
    }
    if (cliqueTeste) {
      await sb.from("gads_eventos").update({ status: "bloqueado_teste", tentativas: 0, ultimo_erro: "clique de teste: nunca enviado ao Google" }).eq("id", ins.data.id);
      return json({ ok: true, id: ins.data.id, evento, status: "bloqueado_teste" });
    }
    // grava primeiro; se o login do Google falhar, o evento fica na fila e o reenvio de hora em hora resolve
    let H: Record<string, string>;
    try { H = (await token()).H; } catch (e) {
      const msg = String((e as Error).message || e);
      await sb.from("gads_eventos").update({ status: "erro", tentativas: 1, ultimo_erro: msg }).eq("id", ins.data.id);
      return json({ ok: true, id: ins.data.id, evento, status: "erro", erro: msg, na_fila: true });
    }
    const r = await processar(H, { ...ins.data, produto: produtoHint });
    return json({ ok: r.status !== "falhou", recuperado_por_horario: recuperado, ...r });
  } catch (e) {
    return json({ ok: false, erro: String((e as Error).message || e) }, 500);
  }
});
