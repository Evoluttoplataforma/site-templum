// Worker da Templum v3 — serve arquivos estáticos (dist) e expõe:
//   POST /api/lead          → salva lead no Supabase + Mailchimp + Templum OS + ManyChat (em paralelo)
//   POST /api/bn-interesse  → LP Black November: etiqueta BN26_LP_INTERESSE no card
//                             aberto do funil BLACKNOVEMBER, sem mudar a etapa.
//                             Quem não tem card nasce em Espera.
//   POST /api/bn-sync-phone → Fluxos BLACKNOVEMBER: copia contact_phone de outro
//                             card do mesmo e-mail (prioridade INBOUND) para o
//                             card BN. Header X-Templum-Bn-Sync-Phone + secret
//                             BN_SYNC_PHONE_SECRET. Não altera o card Inbound.
//   POST /api/form-evento   → funil do formulário em site_form_eventos (sem dados pessoais)
//   POST /api/whatsapp-ref  → código do clique de WhatsApp em site_whatsapp_refs (sem dados pessoais)
//   POST /api/whatsapp-ref-apply → lê cf_ref_whatsapp no card Orbit, busca UTMs em
//                             site_whatsapp_refs e grava cf_utm_* / página / produto / gclid
//                             se estiverem vazios. Também preenche cf_link_da_imagem via
//                             Drive/utm_content (LP Orbit/IG sem meta-natives).
//                             Header X-Templum-Ref-Apply + WHATSAPP_REF_APPLY_SECRET.
//                             Com ref + gclid/gbraid/wbraid reais: chama templum-gads-evento
//                             (lead + formulario / wpp-{ref}), mesmos order_id do fluxo 901c.
//                             Clique de teste não envia. Dedupe no Google/edge.
//   POST /api/whatsapp-ads-heal → recupera WA pago (gclid real) no INBOUND sem
//                             wpp-{ref} em gads_eventos: apply UTM + envia Ads
//                             (mesmos order_id). Cron */30. Não toca form/isca/
//                             reunião/compareceu/proposta nem campanhas Ads.
//   POST /api/meta-natives-apply → Lead Ads Meta: copia Full name / Phone number /
//                             empresa (e e-mail custom se houver) para campos nativos,
//                             formata telefone 55… e grava UTM a partir de __meta.
//                             Se cf_link_da_imagem estiver vazio (ou ainda for Ads
//                             Manager): prioriza mapa Drive por utm_content
//                             (config/criativos-drive.json); senão Graph/ad_id;
//                             fallback Ads Manager. Mesmo header/secret do
//                             whatsapp-ref-apply.
//                             Lead comercial vai ao funil INBOUND (etapa NOVO LEAD). Não cria negócio no Pipedrive.
//                             Inscrição de evento NÃO vai ao INBOUND
//                             (ver isInscricaoEvento). Webinar ISO 9001 cai no funil MQL
//                             (tag "webinar 9001:2026") via saveToMqlWebinar (ORBIT_CRM_API_KEY).
//                             LPs de campanha (ORBIT_MQL_INSCRICAO) vão ao funil da campanha
//                             (padrão MQL Novo Lead; Nova Era: LIVES / Novo inscrito).
//                             Replay da Nova Era só etiqueta o card aberto do LIVES
//                             (L2010_REPLAY_CADASTRO). Não muda fase, não abre Inbound,
//                             não dispara E0, Meta, Mailchimp nem ManyChat.
//                             Dedup só no funil de destino (não reutiliza Teste Igor).
//                             Curso de Entendimento ISO 9001:2026 vai ao funil
//                             ATIVAÇÃO DE ALUNOS (Ignição), não ao INBOUND.
//                             Isca digital (evento "isca" / "isca-resultado") também vai
//                             ao MQL (Novo Lead, tags isca + slug + produto), não ao INBOUND.
//                             LP /iso-9001-advocacia-v2/, /consultoria/pbqp-h-lp-v2/ e
//                             /consultoria/iso-27001-lp-v2/: faixas acima de R$ 100 mil vão ao
//                             INBOUND; até R$ 100 mil vai ao MQL.
//                             /consultoria/iso-9001-lp-v2/ segue o INBOUND (NOVO LEAD),
//                             como as demais LPs comerciais (fim do piloto Teste Igor).
//   POST /api/track         → envia eventos ao Meta Conversions API (CAPI), server-side
//   POST   /api/saida       → pesquisa de saída das LPs de Ads (não vira lead no CRM)
//   GET    /api/saida       → leitura da pesquisa (senha Templum@2026), p/ /saida-ads
//   GET    /api/leads       → leitura interna de leads (senha protegida)
//   DELETE /api/leads       → exclui um lead no Supabase por id (senha protegida)
//   GET    /api/crm-report  → leads do funil INBOUND real da Templum (tabela templum_inbound_leads), p/ /relatorio-inbound (senha protegida, reusa LEADS_PASSWORD)
//   POST /api/asaas-webhook → recebe webhook de pagamento do Asaas (eventos pagos, ex.:
//                             Planejamento Estratégico) e marca status_pagamento='pago' no
//                             lead correspondente em site_leads (rodar supabase-site-leads-pagamento.sql antes)
//   POST /api/email-opt-out → descadastro de e-mail de marketing (LGPD). Grava a tag
//                             email-opt-out em TODOS os cards do CRM com aquele e-mail.
//                             Os Fluxos leem a tag e param. Transição: também unsub
//                             Mailchimp enquanto as lives ainda saem de lá.
//   POST /api/tag-diagnostico-nova-era → fluxo do Templum OS (entrada em Interesse
//                             comercial). Grava a tag "solicitou diagnóstico nova era"
//                             no Mailchimp e no ManyChat. Não passa pelo Make.
//   GET  /api/email-opt-out → gera link assinado (?email=&token=LEADS_PASSWORD)
//
// Secrets/vars (Cloudflare → Worker → Settings → Variables and Secrets):
//   SUPABASE_URL           (opcional) default já no código
//   SUPABASE_ANON_KEY      (SECRETO) chave anon do Supabase
//   SUPABASE_SERVICE_KEY   (SECRETO) chave service role — necessária para GET /api/leads e para o webhook do Asaas
//   MAILCHIMP_API_KEY      ex.: abc123...-us21
//   MAILCHIMP_LIST_ID      ex.: 1a2b3c4d5e
//   MAILCHIMP_TAG          (opcional) default: site-templum
//   PIPEDRIVE_API_TOKEN    (SECRETO) token da API do Pipedrive
//   ORBIT_CRM_API_KEY      (SECRETO) chave da API do CRM Orbit (CRM → Chaves de API)
//   BN_SYNC_PHONE_SECRET   (SECRETO) header X-Templum-Bn-Sync-Phone do fluxo
//                          BN26 · Sync telefone · ao criar card
//   INTERVALO_E0_FLUXOS_SECRET (SECRETO) X-Fluxos-Secret do webhook GF (path em fluxos.e0InboundPathKey)
//   NOVA_ERA_E0_FLUXOS_SECRET (SECRETO) X-Fluxos-Secret do webhook E0 Nova Era (path nova-era-certificacao-iso-e0)
//   MQL_E0_WEBHOOK_SECRETS (SECRETO, opcional) JSON { "<path_key>": "<secret>", ... } para várias campanhas E0
//   MANYCHAT_API_KEY       (SECRETO) token da API do ManyChat (Settings → API)
//   MAILCHIMP_TAG_WEBHOOK_SECRET (SECRETO) X-Fluxos-Secret do fluxo Interesse comercial
//   LEADS_PASSWORD         senha para GET /api/leads (default: Templum@3321)
//   MAPADOSITE_PASSWORD    senha (Basic Auth) para /mapadosite (default: Tp3321@)
//   META_PIXEL_ID          ex.: 4177249519256900 — conta 1
//   META_CAPI_TOKEN        (SECRETO) token CAPI — conta 1
//   META_TEST_EVENT_CODE   (opcional) só para testes
//   META_PIXEL_ID_2        (opcional) 2ª conta Meta
//   META_CAPI_TOKEN_2      (opcional, SECRETO) token CAPI da 2ª conta
//   META_TEST_EVENT_CODE_2 (opcional) 2ª conta
//   ASAAS_API_KEY          (SECRETO) Chave de API do Asaas (Configurações → Integrações) — usada pra
//                          buscar nome/e-mail do cliente por customer id (o webhook não manda isso)
//   ASAAS_WEBHOOK_TOKEN    (SECRETO) token que você mesmo escolhe (32-255 chars) ao cadastrar o
//                          webhook no painel Asaas — vem de volta no header "asaas-access-token"
//   TURNSTILE_SECRET_KEY   (SECRETO) segredo do widget Turnstile templum-leads.
//                          Token válido segue normal. Falha técnica (timeout, script,
//                          rede, 110200, 200100), com honeypot vazio e pelo menos 3s,
//                          grava o lead marcado nao_verificado e não dispara a
//                          conversão da Meta. Status 600xxx ou outro código fora
//                          dessa lista recusa o envio (error turnstile), sem gravar.
//                          TURNSTILE_ESTRITO=1 volta a recusar todo token ausente
//                          ou inválido, sem novo deploy do critério. Honeypot
//                          preenchido é descartado. No máximo 20 envios por IP
//                          a cada hora. Se o siteverify estiver fora, o lead
//                          segue verificado (não perde cadastro).
//   ZOOM_ACCOUNT_ID        (SECRETO) conta Server-to-Server do Zoom
//   ZOOM_CLIENT_ID         (SECRETO)
//   ZOOM_CLIENT_SECRET     (SECRETO)
//                          Inscrição do Mês da Qualidade (evento mes-da-qualidade-2026)
//                          adiciona o inscrito no webinar e grava o link curto no card.
//                          Vale até 30/11/2026, 23h59, horário de Brasília.
//
// GA4/Google Ads: tratados no navegador (gtag); server-side duplicaria eventos.
// Campanhas LP → MQL: config/mql-campaigns.json (ver docs/campanhas-mql.md).

import mqlCampaignsConfig from "./config/mql-campaigns.json" with { type: "json" };
import criativosDriveConfig from "./config/criativos-drive.json" with { type: "json" };
import { sanitizeFormEvento } from "./form-evento.js";
import { camposH1, notaH1, leadEhTesteH1 } from "./h1-experimento.js";
import { sanitizeWhatsappRef } from "./whatsapp-ref.js";
import { mqAttendanceTag, resolveZoomShortLink } from "./zoom-short-link.js";
import {
  ZOOM_ERROR_TAG,
  ZOOM_JOIN_FIELD,
  ZOOM_MQ_EVENT,
  ZOOM_SHORT_FIELD,
  ZOOM_WEBINAR_ID,
  addWebinarRegistrant,
  splitZoomName,
  zoomAccessToken,
  zoomLinkFields,
} from "./zoom-registrant.js";

const META_API_VERSION = "v21.0";

// Hosts antigos de campanha pontual (ex-Divia). Precisam de Workers Route no
// site-templum; senão o Cloudflare responde 522. Destino = LP atual.
const LEGACY_LP_HOST_REDIRECTS = {
  "lpsassmaq.templum.com.br": "https://templum.com.br/consultoria/sassmaq-4-0/",
  "lpiso9001.templum.com.br": "https://templum.com.br/consultoria/iso-9001-lp/",
  "lpiso14001.templum.com.br": "https://templum.com.br/consultoria/iso-14001-lp/",
  "lpiso27001.templum.com.br": "https://templum.com.br/consultoria/iso-27001-lp/",
  "lpiso.templum.com.br": "https://templum.com.br/consultoria/",
  "lppbqp.templum.com.br": "https://templum.com.br/consultoria/pbqp-h-lp/",
};

// Lead qualificado da LP /diagnostico-de-gestao: faixas de faturamento acima de
// R$ 100 mil/mês. Precisa bater EXATAMENTE com a lista da LP (o pixel do
// navegador dispara o mesmo evento) — senão o CAPI emite sozinho e o Meta conta
// duas vezes em vez de deduplicar.
const LP_QUALIFICADO = "diagnostico-de-gestao";
const EVENTO_QUALIFICADO = "lead_qualificado_diagnostico";
const FATURAMENTO_QUALIFICADO = [
  "R$ 100 mil a R$ 300 mil",
  "R$ 300 mil a R$ 500 mil",
  "R$ 500 mil a R$ 1 milhão",
  "Acima de R$ 1 milhão",
];

export default {
  async scheduled(event, env, ctx) {
    // Heal WA→Ads a cada 30 min (ver triggers.crons no wrangler.toml).
    ctx.waitUntil(
      runWhatsappAdsHeal(env, { origem: "cron", cron: event && event.cron }).catch((e) => {
        console.error("[whatsapp-ads-heal] cron", e && e.message);
        return { ok: false, erro: String(e && e.message || e).slice(0, 160) };
      }),
    );
  },

  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    // Rotas de API têm prioridade — ANTES do redirect www, para não perder POST body.
    if (url.pathname === "/api/pesquisa-gf" || url.pathname === "/api/pesquisa-ne") {
      if (request.method === "OPTIONS") {
        return new Response(null, {
          status: 204,
          headers: {
            "Access-Control-Allow-Origin": "*",
            "Access-Control-Allow-Headers": "content-type",
            "Access-Control-Allow-Methods": "POST, OPTIONS",
          },
        });
      }
      if (request.method !== "POST") return corsJson({ ok: false, error: "method_not_allowed" }, 405);
      if (url.pathname === "/api/pesquisa-ne") return handlePesquisaNe(request, env);
      return handlePesquisaGf(request, env);
    }
    if (url.pathname === "/api/saida") {
      if (request.method === "OPTIONS") {
        return new Response(null, {
          status: 204,
          headers: {
            "Access-Control-Allow-Origin": "*",
            "Access-Control-Allow-Headers": "content-type",
            "Access-Control-Allow-Methods": "POST, GET, OPTIONS",
          },
        });
      }
      if (request.method === "POST") return handleSaida(request, env);
      if (request.method === "GET") return handleSaidaRead(request, env);
      return corsJson({ ok: false, error: "method_not_allowed" }, 405);
    }
    if (url.pathname === "/api/bn-interesse") {
      if (request.method === "OPTIONS") {
        return new Response(null, {
          status: 204,
          headers: {
            "Access-Control-Allow-Origin": "*",
            "Access-Control-Allow-Headers": "content-type",
            "Access-Control-Allow-Methods": "POST, OPTIONS",
          },
        });
      }
      if (request.method !== "POST") return corsJson({ ok: false, error: "method_not_allowed" }, 405);
      return handleBnInteresse(request, env);
    }
    if (url.pathname === "/api/bn-sync-phone") {
      if (request.method === "OPTIONS") {
        return new Response(null, {
          status: 204,
          headers: {
            "Access-Control-Allow-Origin": "*",
            "Access-Control-Allow-Headers": "content-type, x-templum-bn-sync-phone",
            "Access-Control-Allow-Methods": "POST, OPTIONS",
          },
        });
      }
      if (request.method !== "POST") return corsJson({ ok: false, error: "method_not_allowed" }, 405);
      return handleBnSyncPhone(request, env);
    }
    if (url.pathname === "/api/lead") {
      if (request.method === "OPTIONS") {
        return new Response(null, {
          status: 204,
          headers: {
            "Access-Control-Allow-Origin": "*",
            "Access-Control-Allow-Headers": "content-type",
            "Access-Control-Allow-Methods": "POST, OPTIONS",
          },
        });
      }
      if (request.method !== "POST") return corsJson({ ok: false, error: "method_not_allowed" }, 405);
      return handleLead(request, env, ctx);
    }
    if (url.pathname === "/api/form-evento") {
      if (request.method === "OPTIONS") {
        return new Response(null, {
          status: 204,
          headers: {
            "Access-Control-Allow-Origin": "*",
            "Access-Control-Allow-Headers": "content-type",
            "Access-Control-Allow-Methods": "POST, OPTIONS",
          },
        });
      }
      if (request.method !== "POST") return corsJson({ ok: false, error: "method_not_allowed" }, 405);
      return handleFormEvento(request, env);
    }
    if (url.pathname === "/api/whatsapp-ref") {
      if (request.method === "OPTIONS") {
        return new Response(null, {
          status: 204,
          headers: {
            "Access-Control-Allow-Origin": "*",
            "Access-Control-Allow-Headers": "content-type",
            "Access-Control-Allow-Methods": "POST, OPTIONS",
          },
        });
      }
      if (request.method !== "POST") return corsJson({ ok: false, error: "method_not_allowed" }, 405);
      return handleWhatsappRef(request, env);
    }
    if (url.pathname === "/api/whatsapp-ref-apply") {
      if (request.method === "OPTIONS") {
        return new Response(null, {
          status: 204,
          headers: {
            "Access-Control-Allow-Origin": "*",
            "Access-Control-Allow-Headers": "content-type, x-templum-ref-apply",
            "Access-Control-Allow-Methods": "POST, OPTIONS",
          },
        });
      }
      if (request.method !== "POST") return corsJson({ ok: false, error: "method_not_allowed" }, 405);
      return handleWhatsappRefApply(request, env, ctx);
    }
    if (url.pathname === "/api/whatsapp-ads-heal") {
      if (request.method === "OPTIONS") {
        return new Response(null, {
          status: 204,
          headers: {
            "Access-Control-Allow-Origin": "*",
            "Access-Control-Allow-Headers": "content-type, x-templum-ref-apply",
            "Access-Control-Allow-Methods": "POST, OPTIONS",
          },
        });
      }
      if (request.method !== "POST") return corsJson({ ok: false, error: "method_not_allowed" }, 405);
      return handleWhatsappAdsHeal(request, env);
    }
    if (url.pathname === "/api/meta-natives-apply") {
      if (request.method === "OPTIONS") {
        return new Response(null, {
          status: 204,
          headers: {
            "Access-Control-Allow-Origin": "*",
            "Access-Control-Allow-Headers": "content-type, x-templum-ref-apply",
            "Access-Control-Allow-Methods": "POST, OPTIONS",
          },
        });
      }
      if (request.method !== "POST") return corsJson({ ok: false, error: "method_not_allowed" }, 405);
      return handleMetaNativesApply(request, env);
    }
    if (url.pathname === "/api/crm-lead") {
      if (request.method === "OPTIONS") {
        return new Response(null, {
          status: 204,
          headers: {
            "Access-Control-Allow-Origin": "*",
            "Access-Control-Allow-Headers": "content-type",
            "Access-Control-Allow-Methods": "POST, OPTIONS",
          },
        });
      }
      if (request.method !== "POST") return corsJson({ ok: false, error: "method_not_allowed" }, 405);
      return handleCrmLeadLookup(request, env);
    }
    if (url.pathname === "/api/track") {
      if (request.method !== "POST") return json({ ok: false, error: "method_not_allowed" }, 405);
      return handleTrack(request, env);
    }
    if (url.pathname === "/api/leads") {
      if (request.method === "GET") return handleLeadsRead(request, env);
      if (request.method === "DELETE") return handleLeadDelete(request, env);
      return json({ ok: false, error: "method_not_allowed" }, 405);
    }
    if (url.pathname === "/api/crm-report") {
      if (request.method !== "GET") return json({ ok: false, error: "method_not_allowed" }, 405);
      return handleCrmReport(request, env);
    }
    if (url.pathname === "/api/raffle") {
      if (request.method === "POST") return handleRaffleInsert(request, env);
      if (request.method === "GET")  return handleRaffleRead(request, env);
      return json({ ok: false, error: "method_not_allowed" }, 405);
    }
    if (url.pathname === "/api/raffle/draw") {
      if (request.method !== "POST") return json({ ok: false, error: "method_not_allowed" }, 405);
      return handleRaffleDraw(request, env);
    }
    if (url.pathname === "/api/pipedrive") {
      if (request.method !== "GET") return json({ ok: false, error: "method_not_allowed" }, 405);
      return handlePipedriveSearch(request, env);
    }
    if (url.pathname === "/api/pipedrive-batch") {
      if (request.method !== "POST") return json({ ok: false, error: "method_not_allowed" }, 405);
      return handlePipedriveBatch(request, env);
    }
    if (url.pathname === "/api/webinar-mql-backfill") {
      if (request.method !== "POST") return json({ ok: false, error: "method_not_allowed" }, 405);
      return handleWebinarMqlBackfill(request, env);
    }
    if (url.pathname === "/api/asaas-webhook") {
      if (request.method !== "POST") return json({ ok: false, error: "method_not_allowed" }, 405);
      return handleAsaasWebhook(request, env);
    }
    if (url.pathname === "/api/email-opt-out/status") {
      return handleEmailOptOutStatus(request, env);
    }
    if (url.pathname === "/api/email-opt-out") {
      if (request.method === "POST") return handleEmailOptOut(request, env);
      if (request.method === "GET") return handleEmailOptOutLink(request, env);
      return json({ ok: false, error: "method_not_allowed" }, 405);
    }
    if (url.pathname === "/api/tag-diagnostico-nova-era") {
      if (request.method !== "POST") return json({ ok: false, error: "method_not_allowed" }, 405);
      return handleTagDiagnosticoNovaEra(request, env);
    }

    // LPs legadas (campanha pontual): host → página atual (301, path/query descartados).
    const legacyLpDest = LEGACY_LP_HOST_REDIRECTS[url.hostname.toLowerCase()];
    if (legacyLpDest) return Response.redirect(legacyLpDest, 301);

    // Canônico sem "www": www.templum.com.br/* → templum.com.br/* (301, preserva path+query).
    if (url.hostname.startsWith("www.")) {
      url.hostname = url.hostname.slice(4);
      return Response.redirect(url.toString(), 301);
    }

    if (
      url.pathname === "/nova-era-da-certificacao-iso/replay" ||
      url.pathname === "/nova-era-da-certificacao-iso/replay/"
    ) {
      url.pathname = "/a-nova-era-da-iso/replay/";
      return Response.redirect(url.toString(), 301);
    }

    if (
      url.pathname === "/programa-transicao-iso-9001-2026" ||
      url.pathname === "/programa-transicao-iso-9001-2026/"
    ) {
      url.pathname = "/curso-entendimento-iso-9001-2026/lista-de-espera/";
      return Response.redirect(url.toString(), 301);
    }

    if (
      url.pathname === "/curso-entendimento-iso-9001-2026" ||
      url.pathname === "/curso-entendimento-iso-9001-2026/"
    ) {
      url.pathname = "/curso-entendimento-iso-9001-2026/lista-de-espera/";
      return Response.redirect(url.toString(), 301);
    }

    if (
      url.pathname === "/black-november" ||
      url.pathname === "/black-november/" ||
      url.pathname === "/black-friday" ||
      url.pathname === "/black-friday/" ||
      url.pathname === "/black-friday-lp" ||
      url.pathname === "/black-friday-lp/" ||
      url.pathname === "/black-friday-templum-os" ||
      url.pathname === "/black-friday-templum-os/"
    ) {
      url.pathname = "/";
      return Response.redirect(url.toString(), 301);
    }

    const zoomShort = url.pathname.match(/^\/z\/([^/]+)\/?$/);
    if (zoomShort) return handleZoomShortLink(zoomShort[1], request.method, env, ctx);

    // Verificação do Google Search Console (método "Arquivo HTML").
    // A camada de assets do Workers derruba o ".html" da URL (307 p/
    // /googleb02be000df71bc63), e o verificador do Google espera 200 na URL
    // EXATA. Então servimos o próprio asset aqui, sem redirect.
    if (url.pathname === "/googleb02be000df71bc63.html") {
      const asset = new URL(request.url);
      asset.pathname = "/googleb02be000df71bc63";
      const res = await env.ASSETS.fetch(new Request(asset.toString(), request));
      return new Response(res.body, {
        status: 200,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }

    // /mapadosite — protegido por senha (Basic Auth). Página interna, não deve ficar pública.
    if (url.pathname === "/mapadosite" || url.pathname === "/mapadosite/") {
      const expected = env.MAPADOSITE_PASSWORD || "Tp3321@";
      if (!checkBasicAuth(request, expected)) {
        return new Response("Autenticação necessária.", {
          status: 401,
          headers: { "WWW-Authenticate": 'Basic realm="Mapa do site", charset="UTF-8"' },
        });
      }
    }

    // Material da live: o arquivo é HTML. Sem attachment o navegador abre a
    // apresentação em vez de baixar quando a pessoa aperta o botão.
    if (url.pathname === REPLAY_NE_MATERIAL || url.pathname === REPLAY_NE_MATERIAL.replace(/\.html$/, "")) {
      const asset = new URL(request.url);
      asset.pathname = REPLAY_NE_MATERIAL.replace(/\.html$/, "");
      const res = await env.ASSETS.fetch(new Request(asset.toString(), request));
      if (!res.ok) return new Response("Not found", { status: 404 });
      const headers = new Headers(res.headers);
      headers.set("content-type", "text/html; charset=utf-8");
      headers.set("content-disposition", 'attachment; filename="Material-de-apoio-Nova-Era.html"');
      headers.set("cache-control", "public, max-age=3600");
      return new Response(res.body, { status: 200, headers });
    }

    // Imagens PNG/JPG: se existir .webp irmão e o browser aceitar WebP, serve WebP.
    // Originais ficam no dist; crawlers sem Accept image/webp continuam no PNG/JPG.
    // Se o .webp não existir ou falhar, cai no asset original (não quebra página).
    if (request.method === "GET" || request.method === "HEAD") {
      const webpRes = await tryServeWebpSibling(request, env);
      if (webpRes) return webpRes;
    }

    // tudo o mais = arquivos estáticos (Astro build em ./dist)
    return env.ASSETS.fetch(request);
  },
};

/** Content negotiation segura: só troca formato se o .webp existir no ASSETS. */
async function tryServeWebpSibling(request, env) {
  try {
    const url = new URL(request.url);
    if (!/\.(png|jpe?g)$/i.test(url.pathname)) return null;
    const accept = request.headers.get("accept") || "";
    if (!/\bimage\/webp\b/i.test(accept)) return null;

    const webpUrl = new URL(request.url);
    webpUrl.pathname = url.pathname.replace(/\.(png|jpe?g)$/i, ".webp");
    const webpReq = new Request(webpUrl.toString(), {
      method: request.method,
      headers: request.headers,
      redirect: "manual",
    });
    const res = await env.ASSETS.fetch(webpReq);
    if (!res || res.status !== 200) return null;

    const headers = new Headers(res.headers);
    headers.set("content-type", "image/webp");
    const vary = headers.get("vary");
    headers.set("vary", vary && !/\bAccept\b/i.test(vary) ? `${vary}, Accept` : "Accept");
    return new Response(res.body, { status: 200, headers });
  } catch (_) {
    return null;
  }
}

async function handleZoomShortLink(code, method, env, ctx) {
  if (method !== "GET" && method !== "HEAD") {
    return new Response("Not found", { status: 404 });
  }
  const token = env.ORBIT_CRM_API_KEY;
  if (!token) return new Response("Not found", { status: 404 });
  const headers = { authorization: "Bearer " + token, accept: "application/json" };
  const result = await resolveZoomShortLink({
    code,
    getLead: async (id) => {
      const res = await fetch(`${ORBIT_BASE}/leads/${id}`, { headers });
      if (!res.ok) return null;
      const payload = await res.json().catch(() => ({}));
      const lead = payload.data || payload.lead || payload;
      return lead && lead.id ? lead : null;
    },
  });
  if (result.status !== 302 || !result.location) {
    return new Response("Not found", { status: 404 });
  }
  if (method === "GET" && result.lead && ctx && ctx.waitUntil) {
    ctx.waitUntil(tagMqAttendance(headers, result.lead));
  }
  return new Response(null, {
    status: 302,
    headers: {
      location: result.location,
      "cache-control": "private, no-store",
    },
  });
}

async function tagMqAttendance(headers, lead) {
  const tag = mqAttendanceTag(new Date(), lead);
  if (!tag || !lead || !lead.id) return;
  const names = (lead.tags || []).map(tagName).filter(Boolean);
  if (names.some((item) => item.toLowerCase() === tag.toLowerCase())) return;
  if (names.length >= 20) return;
  await fetch(`${ORBIT_BASE}/leads/${lead.id}`, {
    method: "PATCH",
    headers: { ...headers, "content-type": "application/json" },
    body: JSON.stringify({ tags: [...names, tag] }),
  }).catch(() => null);
}

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8" },
  });
}

function corsJson(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Headers": "content-type",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
    },
  });
}

function bnEmailOk(raw) {
  const value = normalizeEmail(raw).replace(/\s+/g, "");
  if (!value || value.includes("*|") || value.length > 120) return "";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return "";
  return value;
}

function bnNomeOk(raw) {
  const value = String(raw || "").replace(/[\u0000-\u001f<>]/g, "").trim();
  if (!value || value.includes("*|") || value.includes("@") || value.length > 60) return "";
  return value;
}

function bnColaboradoresOk(raw) {
  const n = Number(raw);
  if (!Number.isInteger(n) || n < 1 || n > 100000) return 0;
  return n;
}

const BN_FAIXA_N = {
  "1 a 20": 20,
  "21 a 50": 49,
  "51 a 80": 80,
  "81 a 100": 100,
  "acima de 100": 101,
};

function bnFaixaOk(raw) {
  const value = String(raw || "").replace(/[\u0000-\u001f<>]/g, "").trim();
  if (!Object.prototype.hasOwnProperty.call(BN_FAIXA_N, value)) return "";
  return value;
}

function bnCertOk(raw) {
  const value = String(raw || "").replace(/[\u0000-\u001f<>]/g, "").trim();
  if (BN_CERTIFICADOS.indexOf(value) === -1) return "";
  return value;
}

function bnRound2(n) {
  return Math.round(Number(n) * 100) / 100;
}

function bnBrl(n) {
  return bnRound2(n).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function bnFaixa9001(n) {
  if (n <= 20) return { label: "1 a 20", setup: 4000, parcela: 2546 };
  if (n <= 50) return { label: "21 a 50", setup: 4000, parcela: 2800 };
  if (n <= 80) return { label: "51 a 80", setup: 4500, parcela: 3200 };
  if (n <= 100) return { label: "81 a 100", setup: 5000, parcela: 3500 };
  return { label: "acima de 100", consulte: true };
}

function bnFaixaGrupo(n) {
  if (n <= 10) return { label: "1 a 10", setup: 4500, parcela: 3700 };
  if (n <= 20) return { label: "11 a 20", setup: 4900, parcela: 3800 };
  if (n <= 49) return { label: "21 a 49", setup: 5200, parcela: 4500 };
  if (n <= 100) return { label: "50 a 100", setup: 6000, parcela: 4700 };
  return { label: "acima de 100", consulte: true };
}

function bnResumoProposta(certificado, colaboradores, faixaInformada) {
  const base = "Certificado: " + certificado + ". " + (faixaInformada ? "Faixa: " + faixaInformada + "." : "Colaboradores: " + colaboradores + ".");
  if (BN_CERT_CONSULTA.indexOf(certificado) !== -1) {
    return base + " Estimativa sob consulta.";
  }
  if (certificado === "PBQP-H") {
    const setupBf = bnRound2(5000 * 0.8);
    const parcelaBf = bnRound2(bnRound2(25000 / 11) * 0.8);
    const anoBf = bnRound2(25000 * 0.8);
    return (
      base +
      " BF consultoria: entrada " + bnBrl(setupBf) +
      " + 11x " + bnBrl(parcelaBf) +
      " (ano " + bnBrl(anoBf) + ")."
    );
  }
  const faixa = certificado === "ISO 9001" ? bnFaixa9001(colaboradores) : bnFaixaGrupo(colaboradores);
  const auditoria = certificado === "ISO 9001" ? "" : " Auditoria inclusa.";
  if (faixa.consulte) {
    return base + (faixaInformada ? "" : " Faixa: acima de 100.") + " Estimativa sob consulta." + auditoria;
  }
  const setupBf = bnRound2(faixa.setup * 0.8);
  const parcelaBf = bnRound2(faixa.parcela * 0.8);
  const ano = bnRound2(faixa.parcela * 11);
  const anoBf = bnRound2(parcelaBf * 11);
  return base
    + (faixaInformada ? "" : " Faixa: " + faixa.label + ".")
    + " Entrada padrão " + bnBrl(faixa.setup) + "."
    + " Entrada Black Friday " + bnBrl(setupBf) + "."
    + " 11x padrão " + bnBrl(faixa.parcela) + "."
    + " 11x Black Friday " + bnBrl(parcelaBf) + "."
    + " Ano padrão " + bnBrl(ano) + "."
    + " Ano Black Friday " + bnBrl(anoBf) + "."
    + auditoria;
}

function bnQuando() {
  return new Intl.DateTimeFormat("pt-BR", {
    timeZone: "America/Sao_Paulo",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date());
}

async function bnInteresseDentroDoLimite(email) {
  const cache = globalThis.caches && caches.default;
  if (!cache) return true;
  const req = new Request("https://templum.com.br/api/bn-interesse-rate/" + encodeURIComponent(email));
  try {
    const hit = await cache.match(req);
    const count = hit ? Number(await hit.text()) || 0 : 0;
    if (count >= 8) return false;
    await cache.put(req, new Response(String(count + 1), {
      headers: { "cache-control": "public, max-age=3600" },
    }));
    return true;
  } catch (_) {
    return true;
  }
}

async function bnBuscarNoFunil(token, email) {
  const r = await fetch(
    `${ORBIT_BASE}/leads/search?term=${encodeURIComponent(email)}&limit=50`,
    { headers: { authorization: "Bearer " + token, accept: "application/json" } },
  ).catch(() => null);
  if (!r || !r.ok) return null;
  const j = await r.json().catch(() => null);
  if (!j) return null;
  const rows = j.data || j.leads || [];
  const mine = [];
  for (const lead of rows.slice(0, 15)) {
    if (!lead || !lead.id) continue;
    let row = lead;
    if (leadContactEmail(row) !== email || row.pipeline_id !== BN_PIPELINE_ID) {
      const one = await fetch(`${ORBIT_BASE}/leads/${lead.id}`, {
        headers: { authorization: "Bearer " + token, accept: "application/json" },
      }).catch(() => null);
      if (!one || !one.ok) continue;
      const d = await one.json().catch(() => ({}));
      row = d.data || d.lead || d;
    }
    if (row && row.id && leadContactEmail(row) === email && row.pipeline_id === BN_PIPELINE_ID) {
      mine.push(row);
    }
  }
  return mine;
}

function bnCardAberto(rows) {
  const abertos = rows.filter((l) => l.stage_id !== BN_STAGE_GANHO && l.stage_id !== BN_STAGE_PERDIDO);
  abertos.sort((a, b) => String(b.updated_at || b.created_at || "").localeCompare(String(a.updated_at || a.created_at || "")));
  return abertos[0] || null;
}

async function bnLerCard(token, id) {
  const res = await fetch(`${ORBIT_BASE}/leads/${id}`, {
    headers: { authorization: "Bearer " + token, accept: "application/json" },
  }).catch(() => null);
  if (!res || !res.ok) return null;
  const payload = await res.json().catch(() => ({}));
  return payload.data || payload.lead || payload;
}

function bnTelefoneOk(raw) {
  const digits = phoneDigits(raw);
  if (digits.length < 10 || digits.length > 11) return "";
  return formatPhoneBrOrbit(raw);
}

function bnEmpresaOk(raw) {
  const s = String(raw || "").trim().replace(/\s+/g, " ");
  if (s.length < 2 || s.length > 120) return "";
  return s;
}

/** Empresa inválida: vazia, igual ao nome, ou espelho do título "Nome - Black Friday". */
function bnEmpresaInvalida(empresa, nome, tituloSufixo) {
  const e = String(empresa || "").trim();
  if (e.length < 2) return true;
  const n = String(nome || "").trim();
  if (n && e.toLowerCase() === n.toLowerCase()) return true;
  const suf = String(tituloSufixo || "Black Friday").trim();
  if (n && e.toLowerCase() === (n + " - " + suf).toLowerCase()) return true;
  if (/\s-\sblack friday(\stemplum os)?$/i.test(e)) return true;
  return false;
}

/**
 * Copia company_name de outro card do mesmo e-mail (prioridade INBOUND).
 * Ignora espelho de título BF e cards do próprio BLACKNOVEMBER.
 */
function pickCompanyFromSiblingLeads(bnLeadId, rows, nome, tituloSufixo) {
  const scored = [];
  for (const row of rows || []) {
    if (!row || !row.id || row.id === bnLeadId) continue;
    if (row.pipeline_id === BN_PIPELINE_ID) continue;
    const company = bnEmpresaOk(row.company_name);
    if (!company || bnEmpresaInvalida(company, row.contact_name || nome, tituloSufixo)) continue;
    scored.push({
      company,
      isInbound: row.pipeline_id === ORBIT_PIPELINE_ID,
      updated: String(row.updated_at || row.created_at || ""),
    });
  }
  scored.sort((a, b) => {
    if (a.isInbound !== b.isInbound) return a.isInbound ? -1 : 1;
    return b.updated.localeCompare(a.updated);
  });
  return scored[0] ? scored[0].company : "";
}

async function bnEmpresaDoCrm(token, email, nome, tituloSufixo, excludeId) {
  const found = await crmSearchLeadsByEmail(token, email);
  return pickCompanyFromSiblingLeads(excludeId || "", found, nome, tituloSufixo);
}

function bnClipAtrib(raw, max) {
  return String(raw || "").replace(/[\u0000-\u001f]/g, " ").replace(/\s+/g, " ").trim().slice(0, max || 200);
}

/** UTM padrão da página quando a URL/cookie não trouxe campanha. */
const BN_PAGINA_UTM_DEFAULTS = {
  "/black-friday-lp/": {
    utm_source: "site",
    utm_medium: "lp",
    utm_campaign: "black-friday-lp",
  },
  "/black-friday/": {
    utm_source: "mailchimp",
    utm_medium: "email",
    utm_campaign: "black-friday",
  },
  "/black-friday-templum-os/": {
    utm_source: "site",
    utm_medium: "lp",
    utm_campaign: "black-friday-templum-os",
  },
};

function bnPaginaPadrao(src, certificado) {
  const fromBody = normalizeWhatsappRefPagina(bnClipAtrib(src && src.pagina, 480));
  if (fromBody) return fromBody;
  const prod = String(certificado || (src && (src.certificado || src.norma || src.produto)) || "")
    .trim()
    .toLowerCase();
  if (prod === "templum-os" || prod === "templum os") return "/black-friday-templum-os/";
  // /black-friday-lp/ sempre manda pagina no body; sem pagina = calculadora/e-mail.
  return "/black-friday/";
}

/** Campos de rastreio (gclid/UTM/página/produto), no mesmo formato do INBOUND. */
function bnAtribCustomFields(body, certificado) {
  const src = body && typeof body === "object" ? body : {};
  const cf = {};
  const gclid = bnClipAtrib(src.gclid, 200);
  const gbraid = bnClipAtrib(src.gbraid, 200);
  const wbraid = bnClipAtrib(src.wbraid, 200);
  if (gclid) cf.cf_gclid = gclid;
  if (gbraid) cf.cf_gbraid = gbraid;
  if (wbraid) cf.cf_wbraid = wbraid;
  for (const [field, key] of [
    ["utm_source", ORBIT_FIELDS.utm_source],
    ["utm_medium", ORBIT_FIELDS.utm_medium],
    ["utm_campaign", ORBIT_FIELDS.utm_campaign],
    ["utm_term", ORBIT_FIELDS.utm_term],
    ["utm_content", ORBIT_FIELDS.utm_content],
  ]) {
    const v = bnClipAtrib(src[field], 180);
    if (v) cf[key] = v;
  }
  const utmId =
    metaAdIdCandidate(src.utm_id) ||
    metaAdIdCandidate(src.ad_id) ||
    bnClipAtrib(src.utm_id, 80);
  if (utmId) cf[ORBIT_FIELDS.utm_id] = utmId;
  const linkImg = linkDaImagemFromLeadSync({
    utm_content: src.utm_content,
    utm_id: utmId,
    ad_id: src.ad_id,
  });
  if (linkImg) cf[ORBIT_FIELDS.link_da_imagem] = linkImg;
  const pagina = bnPaginaPadrao(src, certificado);
  if (pagina) cf[ORBIT_FIELDS.pagina] = pagina;
  // pagina no CRM é URL absoluta; defaults indexam por path (/black-friday-lp/).
  const paginaPath = normLpPath(pathOnly(pagina));
  const defaults = BN_PAGINA_UTM_DEFAULTS[paginaPath];
  if (defaults) {
    for (const [field, key] of [
      ["utm_source", ORBIT_FIELDS.utm_source],
      ["utm_medium", ORBIT_FIELDS.utm_medium],
      ["utm_campaign", ORBIT_FIELDS.utm_campaign],
    ]) {
      if (!cf[key] && defaults[field]) cf[key] = defaults[field];
    }
  }
  const produto = orbitProdutoSelect(certificado || src.certificado || src.norma || "");
  if (produto) cf[ORBIT_FIELDS.norma] = produto;
  return cf;
}

function bnMergeCustomFields(prevCf, nextCf) {
  const prev = prevCf && typeof prevCf === "object" ? prevCf : {};
  const next = nextCf && typeof nextCf === "object" ? nextCf : {};
  const merged = { ...prev };
  let changed = false;
  for (const [k, v] of Object.entries(next)) {
    if (cfEmpty(v)) continue;
    if (cfEmpty(prev[k])) {
      merged[k] = v;
      changed = true;
    }
  }
  return changed ? merged : null;
}

async function bnGravarInteresse(env, {
  email,
  nome,
  empresa,
  telefone,
  tituloSufixo,
  resumo,
  origem,
  source,
  custom_fields,
}) {
  const token = env.ORBIT_CRM_API_KEY;
  if (!token) return corsJson({ ok: false, error: "not_configured" }, 503);
  if (!(await bnInteresseDentroDoLimite(email))) {
    return corsJson({ ok: false, error: "rate_limit" }, 429);
  }

  const headers = {
    "content-type": "application/json",
    authorization: "Bearer " + token,
    accept: "application/json",
  };
  const rows = await bnBuscarNoFunil(token, email);
  if (!rows) return corsJson({ ok: false, error: "crm" }, 502);

  const aberto = bnCardAberto(rows);
  if (!aberto && rows.some((l) => l.stage_id === BN_STAGE_GANHO)) {
    return corsJson({ ok: true, action: "already" });
  }

  let empresaOk = bnEmpresaOk(empresa);
  if (!empresaOk || bnEmpresaInvalida(empresaOk, nome, tituloSufixo)) {
    empresaOk = await bnEmpresaDoCrm(token, email, nome, tituloSufixo, aberto && aberto.id);
  }

  const nota = BN_NOTA_PROPOSTA + " (" + bnQuando() + "). " + resumo + " " + origem;
  const trackingKeys = [
    ORBIT_FIELDS.pagina,
    ORBIT_FIELDS.utm_source,
    ORBIT_FIELDS.utm_medium,
    ORBIT_FIELDS.utm_campaign,
    ORBIT_FIELDS.utm_term,
    ORBIT_FIELDS.utm_content,
    ORBIT_FIELDS.utm_id,
    ORBIT_FIELDS.link_da_imagem,
    "cf_gclid",
    "cf_gbraid",
    "cf_wbraid",
  ];
  function bnTrackingOnly(cf) {
    const out = {};
    if (!cf || typeof cf !== "object") return out;
    for (const k of trackingKeys) {
      if (!cfEmpty(cf[k])) out[k] = cf[k];
    }
    return out;
  }

  if (aberto) {
    const fresco = (await bnLerCard(token, aberto.id)) || aberto;
    const tinhaTag = leadTagList(fresco).includes(BN_TAG_PROPOSTA.toLowerCase());
    const tinhaResumo = String(fresco.notes || fresco.note || "").includes(resumo);
    const companyAtual = String(fresco.company_name || "").trim();
    const companyRuim = !companyAtual || bnEmpresaInvalida(companyAtual, fresco.contact_name || nome, tituloSufixo);
    const patch = {};
    if (!tinhaTag) {
      const tagged = appendCrmTag(fresco.tags, BN_TAG_PROPOSTA);
      if (tagged.added) patch.tags = tagged.tags;
    }
    if (!tinhaResumo) patch.notes = mergeWebinarNotes(fresco.notes || fresco.note, nota);
    if (telefone && !bnLeadPhoneRaw(fresco)) patch.contact_phone = telefone;
    if (nome && !String(fresco.contact_name || "").trim()) patch.contact_name = nome;
    if (empresaOk && companyRuim) patch.company_name = empresaOk;
    const cfMerged = bnMergeCustomFields(fresco.custom_fields, custom_fields);
    if (cfMerged) patch.custom_fields = cfMerged;
    if (!Object.keys(patch).length) {
      return corsJson({ ok: true, action: "already", lead_id: fresco.id || aberto.id });
    }
    let res = await fetch(`${ORBIT_BASE}/leads/${aberto.id}`, {
      method: "PATCH",
      headers,
      body: JSON.stringify(patch),
    }).catch(() => null);
    // Se cf_produto (ou outro campo) barrar o PATCH, reenvia só o rastreio.
    if ((!res || !res.ok) && patch.custom_fields) {
      const onlyTrack = bnTrackingOnly(patch.custom_fields);
      const retryPatch = { ...patch };
      if (Object.keys(onlyTrack).length) retryPatch.custom_fields = onlyTrack;
      else delete retryPatch.custom_fields;
      res = await fetch(`${ORBIT_BASE}/leads/${aberto.id}`, {
        method: "PATCH",
        headers,
        body: JSON.stringify(retryPatch),
      }).catch(() => null);
    }
    if (!res || !res.ok) return corsJson({ ok: false, error: "crm" }, 502);
    return corsJson({ ok: true, action: "tagged", lead_id: aberto.id });
  }

  const payload = {
    title: (empresaOk || nome || email) + " - " + tituloSufixo,
    pipeline_id: BN_PIPELINE_ID,
    stage_id: BN_STAGE_ESPERA,
    contact_name: nome || email,
    contact_email: email,
    source: source || "mailchimp",
    tags: [BN_TAG_PROPOSTA],
    notes: nota,
  };
  if (empresaOk) payload.company_name = empresaOk;
  if (telefone) payload.contact_phone = telefone;
  if (custom_fields && Object.keys(custom_fields).length) {
    payload.custom_fields = custom_fields;
  }

  async function bnPostLead(body) {
    const criado = await fetch(`${ORBIT_BASE}/leads`, {
      method: "POST",
      headers,
      body: JSON.stringify(body),
    }).catch(() => null);
    if (!criado || !criado.ok) return { ok: false };
    const criadoJson = await criado.json().catch(() => ({}));
    const leadId = (criadoJson && (criadoJson.data && criadoJson.data.id || criadoJson.lead && criadoJson.lead.id || criadoJson.id)) || "";
    return { ok: true, lead_id: leadId || undefined };
  }

  let created = await bnPostLead(payload);
  // Fallback 1: tira cf_produto (SELECT) e mantém UTM/página/gclid.
  if (!created.ok && payload.custom_fields && payload.custom_fields[ORBIT_FIELDS.norma]) {
    const cf = { ...payload.custom_fields };
    delete cf[ORBIT_FIELDS.norma];
    if (Object.keys(cf).length) {
      created = await bnPostLead({ ...payload, custom_fields: cf });
    }
  }
  // Fallback 2: só rastreio.
  if (!created.ok && payload.custom_fields) {
    const onlyTrack = bnTrackingOnly(payload.custom_fields);
    if (Object.keys(onlyTrack).length) {
      created = await bnPostLead({ ...payload, custom_fields: onlyTrack });
    }
  }
  // Fallback 3: cria o card mesmo sem custom fields (não perde o lead).
  if (!created.ok && payload.custom_fields) {
    const bare = { ...payload };
    delete bare.custom_fields;
    created = await bnPostLead(bare);
  }
  if (!created.ok) return corsJson({ ok: false, error: "crm" }, 502);
  return corsJson({ ok: true, action: "created", lead_id: created.lead_id });
}

async function handleBnInteresse(request, env) {
  let body = {};
  try { body = await request.json(); } catch (_) {
    return corsJson({ ok: false, error: "invalid_json" }, 400);
  }
  if (body.proposta !== true) return corsJson({ ok: false, error: "proposta" }, 400);

  const email = bnEmailOk(body.email);
  const nome = bnNomeOk(body.nome);

  const empresa = bnEmpresaOk(body.empresa || body.company_name || body.company);

  if (body.produto === "templum-os") {
    const telefone = bnTelefoneOk(body.telefone || body.phone || body.contact_phone);
    if (!email || !nome || !telefone) return corsJson({ ok: false, error: "proposta" }, 400);
    const planoOs = String(body.plano || "").trim().slice(0, 40);
    const planoTxt = planoOs ? (" Plano: " + planoOs + ".") : "";
    return bnGravarInteresse(env, {
      email,
      nome,
      empresa,
      telefone,
      tituloSufixo: "Black Friday Templum OS",
      resumo: "Produto: Templum OS." + planoTxt + " Pediu contato comercial na LP Black Friday Templum OS.",
      origem: "Origem: formulário da Black Friday Templum OS.",
      source: "site",
      custom_fields: bnAtribCustomFields(body, "Templum OS"),
    });
  }

  const certificado = bnCertOk(body.certificado);
  const faixa = bnFaixaOk(body.faixa);
  const colaboradores = faixa ? BN_FAIXA_N[faixa] : bnColaboradoresOk(body.colaboradores);
  if (!email || !certificado || !colaboradores) return corsJson({ ok: false, error: "proposta" }, 400);
  const telefone = bnTelefoneOk(body.telefone || body.phone || body.contact_phone);
  const resumo = bnResumoProposta(certificado, colaboradores, faixa);
  const origem = body.encaminhado === true
    ? "Origem: formulário da Black Friday."
    : "Origem: e-mail da Black Friday.";
  return bnGravarInteresse(env, {
    email,
    nome,
    empresa,
    telefone,
    tituloSufixo: "Black Friday",
    resumo,
    origem,
    source: body.encaminhado === true ? "site" : "mailchimp",
    custom_fields: bnAtribCustomFields(body, certificado),
  });
}

function bnLeadPhoneRaw(lead) {
  return String((lead && (lead.contact_phone || lead.phone)) || "").trim();
}

function pickPhoneFromSiblingLeads(bnLeadId, rows) {
  const scored = [];
  for (const row of rows || []) {
    if (!row || !row.id || row.id === bnLeadId) continue;
    // Não copiar telefone de outro card do próprio BLACKNOVEMBER.
    if (row.pipeline_id === BN_PIPELINE_ID) continue;
    const raw = bnLeadPhoneRaw(row);
    const digits = phoneDigits(raw);
    if (digits.length < 10) continue;
    scored.push({
      row,
      raw,
      digits,
      isInbound: row.pipeline_id === ORBIT_PIPELINE_ID,
      updated: String(row.updated_at || row.created_at || ""),
    });
  }
  scored.sort((a, b) => {
    if (a.isInbound !== b.isInbound) return a.isInbound ? -1 : 1;
    return b.updated.localeCompare(a.updated);
  });
  return scored[0] || null;
}

async function crmHydrateLead(token, lead) {
  if (!lead || !lead.id) return lead;
  // Se já tem telefone e funil, basta. Sem telefone, busca o card completo.
  if (lead.pipeline_id && phoneDigits(bnLeadPhoneRaw(lead)).length >= 10) return lead;
  const one = await fetch(`${ORBIT_BASE}/leads/${lead.id}`, {
    headers: { authorization: "Bearer " + token, accept: "application/json" },
  }).catch(() => null);
  if (!one || !one.ok) return lead;
  const d = await one.json().catch(() => ({}));
  return d.data || d.lead || d || lead;
}

/**
 * Copia contact_phone de outro card do mesmo e-mail (prioridade INBOUND)
 * para o card BLACKNOVEMBER. Não altera o card fonte.
 */
async function syncBnLeadPhone(env, leadId, opts) {
  const dryRun = !!(opts && opts.dryRun);
  const token = env.ORBIT_CRM_API_KEY;
  if (!token) return { ok: false, error: "not_configured" };
  if (!leadId) return { ok: false, error: "lead_id" };

  const card = await bnLerCard(token, leadId);
  if (!card || !card.id) return { ok: false, error: "lead_not_found" };
  if (card.pipeline_id !== BN_PIPELINE_ID) {
    return { ok: false, error: "wrong_pipeline", pipeline_id: card.pipeline_id };
  }

  const existing = bnLeadPhoneRaw(card);
  if (phoneDigits(existing).length >= 10) {
    return {
      ok: true,
      action: "already",
      lead_id: card.id,
      contact_phone: formatPhoneBrOrbit(existing),
    };
  }

  const email = leadContactEmail(card);
  if (!email || email.indexOf("@") === -1) {
    return { ok: true, action: "not_found", lead_id: card.id, reason: "no_email" };
  }

  const found = await crmSearchLeadsByEmail(token, email);
  const hydrated = [];
  for (const row of found.slice(0, 20)) {
    hydrated.push(await crmHydrateLead(token, row));
  }
  const picked = pickPhoneFromSiblingLeads(card.id, hydrated);
  if (!picked) {
    return { ok: true, action: "not_found", lead_id: card.id, reason: "no_sibling_phone" };
  }

  const contact_phone = formatPhoneBrOrbit(picked.raw);
  const source = {
    lead_id: picked.row.id,
    pipeline_id: picked.row.pipeline_id || null,
    pipeline_name: picked.row.pipeline_name || null,
    is_inbound: picked.isInbound,
  };

  if (dryRun) {
    return {
      ok: true,
      action: "would_update",
      lead_id: card.id,
      contact_phone,
      source,
    };
  }

  const headers = {
    "content-type": "application/json",
    authorization: "Bearer " + token,
    accept: "application/json",
  };
  const res = await fetch(`${ORBIT_BASE}/leads/${card.id}`, {
    method: "PATCH",
    headers,
    body: JSON.stringify({ contact_phone }),
  }).catch(() => null);
  if (!res || !res.ok) {
    const detail = res ? await res.text().catch(() => "") : "";
    return { ok: false, error: "crm", detail: String(detail).slice(0, 300) };
  }
  return {
    ok: true,
    action: "updated",
    lead_id: card.id,
    contact_phone,
    source,
  };
}

async function resolveBnSyncLeadId(env, body) {
  const direct = extractLeadIdFromWebhook(body);
  if (direct) return { leadId: direct };
  const token = env.ORBIT_CRM_API_KEY;
  if (!token) return { error: "not_configured" };
  const email = normalizeEmail(
    body && (body.contact_email || body.email || body.email_alt || (body.lead && body.lead.contact_email)),
  );
  if (!email || email.indexOf("@") === -1) return { error: "lead_id" };
  const found = await crmSearchLeadsByEmail(token, email);
  const bnOpen = (found || []).filter(
    (l) => l && l.pipeline_id === BN_PIPELINE_ID && l.stage_id !== BN_STAGE_GANHO && l.stage_id !== BN_STAGE_PERDIDO,
  );
  bnOpen.sort((a, b) => String(b.updated_at || b.created_at || "").localeCompare(String(a.updated_at || a.created_at || "")));
  if (!bnOpen[0] || !bnOpen[0].id) return { error: "lead_id", reason: "bn_not_found", email };
  return { leadId: bnOpen[0].id, via: "email" };
}

async function handleBnSyncPhone(request, env) {
  const expected = String(env.BN_SYNC_PHONE_SECRET || "").trim();
  const got = String(request.headers.get("X-Templum-Bn-Sync-Phone") || "").trim();
  if (!expected || got !== expected) return corsJson({ ok: false, error: "unauthorized" }, 401);

  let body = {};
  try {
    const raw = await request.text();
    if (raw) {
      try { body = JSON.parse(raw); } catch (_) { body = {}; }
      // Alguns Fluxos mandam o body já como string JSON dentro de um campo.
      if (typeof body === "string") {
        try { body = JSON.parse(body); } catch (_) { body = {}; }
      }
    }
  } catch (_) { body = {}; }
  console.log("[bn-sync-phone] body_keys", Object.keys(body || {}), "sample", JSON.stringify(body).slice(0, 500));

  const resolved = await resolveBnSyncLeadId(env, body);
  if (!resolved.leadId) {
    return corsJson({ ok: false, error: resolved.error || "lead_id", reason: resolved.reason || null }, 400);
  }

  const url = new URL(request.url);
  const dryRun = url.searchParams.get("dry_run") === "1";

  try {
    const result = await syncBnLeadPhone(env, resolved.leadId, { dryRun });
    if (resolved.via) result.resolved_via = resolved.via;
    if (!result.ok) {
      const status = result.error === "lead_not_found" || result.error === "wrong_pipeline" ? 400 : 502;
      return corsJson(result, status);
    }
    return corsJson(result);
  } catch (e) {
    console.error("[bn-sync-phone]", e && e.message);
    return corsJson({ ok: false, error: "fetch_failed" }, 502);
  }
}

function iscaSlugFrom(body) {
  const raw = String(body.isca || body.slug || "").trim();
  if (raw) return raw.replace(/^\/+|\/+$/g, "").split("/").pop();
  const pag = String(body.pagina || "");
  const m = pag.match(/\/presentes\/([^/?#]+)/i);
  if (m) return m[1];
  try {
    const u = new URL(pag, "https://templum.com.br");
    const parts = u.pathname.split("/").filter(Boolean);
    return parts[parts.length - 1] || "";
  } catch (_) {
    return "";
  }
}

function iscaNormaFromSlug(slug) {
  const s = String(slug || "").toLowerCase();
  if (/pbqp|pqo|obra|desempenho/.test(s)) return "PBQP-H";
  if (/45001|perigos/.test(s)) return "ISO 45001";
  if (/14001/.test(s)) return "ISO 14001";
  if (/27001/.test(s)) return "ISO 27001";
  if (/fssc|haccp|aliment/.test(s)) return "FSSC 22000";
  if (/9001|tartaruga|sgi|processos/.test(s)) return "ISO 9001";
  return "";
}

const TEMPLUM_SITE_ORIGIN = "https://templum.com.br";
const BLOG_SITE_ORIGIN = "https://certificacaoiso.com.br";

function stripUrlQueryHash(url) {
  try {
    const u = new URL(url);
    u.hash = "";
    return u.toString();
  } catch (_) {
    return String(url || "").trim();
  }
}

function pathOnly(input) {
  const s = String(input || "").trim();
  if (!s) return "";
  if (/^https?:\/\//i.test(s)) {
    try {
      return new URL(s).pathname || "";
    } catch (_) {
      return "";
    }
  }
  const p = s.split("?")[0].split("#")[0];
  return p.startsWith("/") ? p : `/${p}`;
}

function isBlogPath(path) {
  const p = String(path || "").toLowerCase();
  if (p.includes("certificacaoiso.com.br")) return true;
  if (/^\/consultoria\//.test(p)) return false;
  if (p === "/form/" || p === "/form") return true;
  if (/^\/presentes\//.test(p)) return true;
  if (/^\/consultoria-iso/.test(p)) return true;
  if (/^\/iso-\d/.test(p)) return true;
  if (/^\/pbqp/.test(p)) return true;
  if (/^\/passo-a-passo/.test(p)) return true;
  if (/^\/quanto-custa-iso/.test(p)) return true;
  if (/^\/certificacao-iso/.test(p)) return true;
  return false;
}

function absolutePaginaUrl(input, body) {
  const raw = String(input || "").trim();
  if (!raw) return "";
  if (/^https?:\/\//i.test(raw)) return stripUrlQueryHash(raw);
  let path = raw.split("?")[0].split("#")[0];
  if (!path.startsWith("/")) path = `/${path}`;
  const evento = String(body.evento || "");
  const origin =
    evento === "blog-consultoria" || isBlogPath(path) || isBlogPath(body.content_page)
      ? BLOG_SITE_ORIGIN
      : TEMPLUM_SITE_ORIGIN;
  if (!path.endsWith("/") && !/\.\w+$/.test(path)) path += "/";
  return `${origin}${path}`;
}

/** Página de conteúdo (SEO) + página do submit; grava em lead.pagina / lead.pagina_submit. */
function applyLeadPaginaTracking(lead, body, request) {
  const submitRaw =
    body.pagina_submit ||
    body.pagina ||
    (request && request.headers.get("X-Templum-Page")) ||
    "";
  const submitUrl = absolutePaginaUrl(submitRaw, body);

  const contentCandidates = [
    body.content_page,
    body.pagina_conteudo,
    body.page,
  ].filter(Boolean);

  const landing = String(body.landing_page || body.landing || "").trim();
  if (landing) contentCandidates.push(landing);

  const campaign = String(body.utm_campaign || "").trim();
  if (
    campaign &&
    !["form-blog", "form-consultoria-artigo", "form", "site"].includes(campaign.toLowerCase())
  ) {
    contentCandidates.push(`/${campaign.replace(/^\/+|\/+$/g, "")}/`);
  }

  const referer = request ? request.headers.get("Referer") || "" : "";
  if (referer && /certificacaoiso\.com\.br/i.test(referer)) {
    contentCandidates.unshift(referer);
  }

  // Formulário enviado numa LP (não no /form/ do blog): a página desta visita
  // é a conversão. Landing e utm_campaign gravados de outra página não substituem.
  const submitPath = pathOnly(submitUrl).toLowerCase();
  const submitIsGeneric = !submitPath || submitPath === "/" || submitPath === "/form" || submitPath === "/form/";
  if (!submitIsGeneric && submitUrl) {
    lead.pagina_submit = submitUrl;
    lead.pagina = stripUrlQueryHash(submitUrl).slice(0, 480);
    const bodyReferrerEarly = String(body.referrer || body.blog_first_referrer || "").trim();
    if (bodyReferrerEarly && !lead.referrer) lead.referrer = bodyReferrerEarly.slice(0, 480);
    if (referer && !lead.referrer) lead.referrer = referer.slice(0, 480);
    return;
  }

  let contentUrl = "";
  for (const c of contentCandidates) {
    const abs = absolutePaginaUrl(c, body);
    if (!abs) continue;
    const path = pathOnly(abs).toLowerCase();
    if (path === "/form/" || path === "/form" || path === "/") continue;
    contentUrl = abs;
    break;
  }

  if (!contentUrl && submitUrl) {
    const sp = pathOnly(submitUrl).toLowerCase();
    contentUrl = sp === "/form/" || sp === "/form" ? "" : submitUrl;
  }
  if (!contentUrl && submitUrl) contentUrl = submitUrl;

  lead.pagina_submit = submitUrl || "";
  lead.pagina = contentUrl ? stripUrlQueryHash(contentUrl).slice(0, 480) : "";
  const bodyReferrer = String(body.referrer || body.blog_first_referrer || "").trim();
  if (bodyReferrer && !lead.referrer) lead.referrer = bodyReferrer.slice(0, 480);
  if (referer && !lead.referrer) lead.referrer = referer.slice(0, 480);
}

function isRootBlogPagina(pagina) {
  const p = pathOnly(pagina).toLowerCase();
  return !p || p === "/";
}

/** Blog: página de conteúdo + origem real (não direct/none do kit na /form/). */
function applyBlogLeadAttribution(lead, body) {
  if (lead.evento !== "blog-consultoria") return;

  if (isRootBlogPagina(lead.pagina)) {
    const genericCampaign = ["form-blog", "form-consultoria-artigo", "form", "site"];
    const fromContent = body.content_page || body.pagina_conteudo;
    if (fromContent) {
      lead.pagina = stripUrlQueryHash(absolutePaginaUrl(fromContent, body)).slice(0, 480);
    } else {
      const slug = String(body.utm_campaign || "").trim();
      if (slug && !genericCampaign.includes(slug.toLowerCase())) {
        lead.pagina = stripUrlQueryHash(
          absolutePaginaUrl(`/${slug.replace(/^\/+|\/+$/g, "")}/`, body),
        ).slice(0, 480);
      }
    }
  }

  const utmGeneric = (src, med) => {
    const s = String(src || "").toLowerCase();
    const m = String(med || "").toLowerCase();
    return !s || s === "direct" || m === "none";
  };

  if (utmGeneric(lead.utm_source, lead.utm_medium)) {
    const origem = String(body.origem || "").trim();
    const medFromUrl = String(body.utm_medium || "").toLowerCase();
    if (medFromUrl === "cta-artigo" || origem) {
      lead.utm_source = "blog";
      lead.utm_medium = medFromUrl === "cta-artigo" ? "cta-artigo" : "cta-artigo";
    } else if (body.utm_source_ft && String(body.utm_source_ft).toLowerCase() !== "direct") {
      lead.utm_source = String(body.utm_source_ft).trim();
      lead.utm_medium = String(body.utm_medium_ft || lead.utm_medium || "referral").trim();
    } else if (lead.utm_source_ft && String(lead.utm_source_ft).toLowerCase() !== "direct") {
      lead.utm_source = String(lead.utm_source_ft).trim();
      lead.utm_medium = String(lead.utm_medium_ft || lead.utm_medium || "referral").trim();
    } else {
      lead.utm_source = "blog";
      lead.utm_medium =
        lead.utm_medium && !utmGeneric(lead.utm_source, lead.utm_medium)
          ? lead.utm_medium
          : "organico";
    }
  }

  if (String(lead.utm_term || "").toLowerCase() === "form") {
    const term = String(body.utm_campaign || body.origem || "").trim();
    if (term) lead.utm_term = term.slice(0, 120);
  }

  const pagSlug = pathOnly(lead.pagina).replace(/^\/+|\/+$/g, "");
  const genericCampaign = ["form-blog", "form-consultoria-artigo", "form", "site", ""];
  if (pagSlug && !genericCampaign.includes(pagSlug.toLowerCase())) {
    const articleUrl = stripUrlQueryHash(absolutePaginaUrl(lead.pagina, body));
    lead.utm_campaign = (articleUrl || pagSlug).slice(0, 180);
    if (!lead.utm_term || lead.utm_term === "form" || lead.utm_term !== pagSlug) {
      lead.utm_term = pagSlug.slice(0, 120);
    }
  }

  const entrada = String(body.pagina_entrada_url || body.landing_page || "").trim();
  if (entrada && lead.mensagem && !String(lead.mensagem).includes("Entrada no blog:")) {
    lead.mensagem += `\nEntrada no blog: ${entrada}`;
  }
}

// Orgânico do site não traz utm_campaign na URL. O kit infere source/medium pelo
// referrer e guarda em cookie, mas o formulário lia só a URL. Resultado: a coluna
// UTM_CAMPAIGN do CRM ficava vazia (o referrer ia só para a nota).
const ORGANIC_REFERRER_UTM = [
  ["google.com.br", "google", "organic"],
  ["google.com", "google", "organic"],
  ["bing.com", "bing", "organic"],
  ["yahoo.com", "yahoo", "organic"],
  ["duckduckgo.com", "duckduckgo", "organic"],
  ["yandex.com", "yandex", "organic"],
  ["baidu.com", "baidu", "organic"],
  ["instagram.com", "instagram", "social"],
  ["youtube.com", "youtube", "social"],
  ["facebook.com", "facebook", "social"],
  ["fb.com", "facebook", "social"],
  ["twitter.com", "twitter", "social"],
  ["x.com", "twitter", "social"],
  ["linkedin.com", "linkedin", "social"],
  ["tiktok.com", "tiktok", "social"],
  ["pinterest.com", "pinterest", "social"],
  ["whatsapp.com", "whatsapp", "messaging"],
  ["wa.me", "whatsapp", "messaging"],
  ["t.me", "telegram", "messaging"],
  ["telegram.org", "telegram", "messaging"],
  ["reddit.com", "reddit", "social"],
  ["gemini.google.com", "gemini", "ai"],
  ["chat.openai.com", "chatgpt", "ai"],
  ["chatgpt.com", "chatgpt", "ai"],
  ["claude.ai", "claude", "ai"],
  ["poe.com", "poe", "ai"],
  ["wikipedia.org", "wikipedia", "referral"],
];
const GENERIC_UTM_CAMPAIGNS = new Set(["", "form", "site", "form-blog", "form-consultoria-artigo"]);

function referrerHost(ref) {
  try {
    return new URL(String(ref || "")).hostname.replace(/^www\./, "").toLowerCase();
  } catch (_) {
    return "";
  }
}

function isOwnSiteHost(host) {
  return (
    host === "templum.com.br" ||
    host.endsWith(".templum.com.br") ||
    host === "certificacaoiso.com.br" ||
    host.endsWith(".certificacaoiso.com.br")
  );
}

function utmFromReferrer(ref) {
  const host = referrerHost(ref);
  if (!host || isOwnSiteHost(host)) return null;
  const domains = [...ORGANIC_REFERRER_UTM].sort((a, b) => b[0].length - a[0].length);
  for (const [domain, source, medium] of domains) {
    if (host === domain || host.endsWith("." + domain)) {
      return { utm_source: source, utm_medium: medium };
    }
  }
  return { utm_source: host.slice(0, 80), utm_medium: "referral" };
}

function utmSourceMissing(src) {
  const s = String(src || "").trim().toLowerCase();
  return !s || s === "direct" || s === "(direct)";
}

function utmMediumMissing(med) {
  const m = String(med || "").trim().toLowerCase();
  return !m || m === "none";
}

function leadIsPaidClick(lead) {
  if (lead.gclid || lead.gbraid || lead.wbraid || lead.msclkid || lead.ttclid) return true;
  const m = String(lead.utm_medium || "").trim().toLowerCase();
  return ["cpc", "ppc", "paid", "paidsocial", "paid-social", "cpm", "display"].includes(m);
}

function originChannelLabel(src, med) {
  const s = String(src || "").trim().toLowerCase();
  const m = String(med || "").trim().toLowerCase();
  if (!s || s === "direct" || s === "(direct)") {
    return m && m !== "none" ? `direct-${m}` : "direct";
  }
  if (!m || m === "none") return s;
  return `${s}-${m}`;
}

function contentSlugForCampaign(pagina) {
  const path = pathOnly(pagina).replace(/^\/+|\/+$/g, "").toLowerCase();
  if (!path || path === "form") return "";
  return path.slice(0, 80);
}

/** Clique Google (gclid/gbraid/wbraid) com UTM direct/none: força google/cpc.
 *  Não inventa utm_campaign (campanha real só vem da URL ou da LP). */
function applyPaidClickUtm(lead) {
  if (!(lead.gclid || lead.gbraid || lead.wbraid)) return;
  const src = String(lead.utm_source || "").trim().toLowerCase();
  const med = String(lead.utm_medium || "").trim().toLowerCase();
  const srcVazio = utmSourceMissing(lead.utm_source);
  const medVazio = utmMediumMissing(lead.utm_medium);
  if (srcVazio || (src === "direct" && medVazio)) {
    lead.utm_source = "google";
    lead.utm_medium = "cpc";
  } else if (!srcVazio && medVazio && (src === "google" || src === "googleads")) {
    lead.utm_medium = "cpc";
  } else if (med === "cpc" || med === "ppc" || med === "paid") {
    // já pago; só corrige source genérico
    if (srcVazio || src === "direct") lead.utm_source = "google";
  }
}

/** Impede gravar título/nome/empresa no lugar da campanha (poluição Meta/Ads). */
function scrubLeadCampaignTitlePollution(lead, title) {
  const camp = String(lead.utm_campaign || "").trim();
  if (!camp) return;
  const tit = String(title || "").trim();
  const nome = String(lead.nome || "").trim();
  const empresa = String(lead.empresa || "").trim();
  if (
    (tit && camp === tit) ||
    (nome && camp === nome) ||
    (empresa && camp === empresa) ||
    (empresa && lead.norma && camp === `${empresa} - ${lead.norma}`)
  ) {
    lead.utm_campaign = "";
  }
}

function applyOrganicLeadAttribution(lead, body) {
  if (lead.evento === "blog-consultoria") return;
  if (leadIsPaidClick(lead)) return;

  if (utmSourceMissing(lead.utm_source)) {
    const inferred = utmFromReferrer(body.referrer || lead.referrer || "");
    if (inferred) {
      lead.utm_source = inferred.utm_source;
      lead.utm_medium = inferred.utm_medium;
    } else {
      lead.utm_source = "direct";
      if (utmMediumMissing(lead.utm_medium)) lead.utm_medium = "none";
    }
  } else if (utmMediumMissing(lead.utm_medium)) {
    const ref = body.referrer || lead.referrer || "";
    const inferred = utmFromReferrer(ref);
    if (inferred) {
      lead.utm_medium = inferred.utm_medium;
      const src = String(lead.utm_source || "").trim().toLowerCase();
      const host = referrerHost(ref);
      if (src === host || src === inferred.utm_source) lead.utm_source = inferred.utm_source;
    } else {
      lead.utm_medium = "referral";
    }
  }

  const camp = String(lead.utm_campaign || "").trim().toLowerCase();
  if (!GENERIC_UTM_CAMPAIGNS.has(camp)) return;

  const channel = originChannelLabel(lead.utm_source, lead.utm_medium);
  const page = contentSlugForCampaign(lead.pagina);
  lead.utm_campaign = (page ? `${channel}:${page}` : channel).slice(0, 120);

  if (utmSourceMissing(lead.utm_source_ft) && !utmSourceMissing(lead.utm_source)) {
    lead.utm_source_ft = lead.utm_source;
    lead.utm_medium_ft = lead.utm_medium;
  }
  if (!String(lead.utm_campaign_ft || "").trim()) lead.utm_campaign_ft = lead.utm_campaign;
}

// Etiqueta da norma a partir da URL de chegada. Soma, não substitui as outras.
function normaTagsFromPagina(pagina) {
  const s = String(pagina || "").toLowerCase();
  if (!s) return [];
  const tags = [];
  const add = (tag) => {
    if (tag && !tags.includes(tag)) tags.push(tag);
  };
  if (
    s.includes("iso-9001") ||
    s.includes("iso9001") ||
    s.includes("webinar-etica-cultura-qualidade") ||
    s.includes("tartaruga") ||
    s.includes("nao-conform")
  ) add("ISO 9001");
  if (s.includes("iso-14001") || s.includes("iso14001")) add("ISO 14001");
  if (s.includes("iso-27001") || s.includes("iso27001")) add("ISO 27001");
  if (s.includes("iso-45001") || s.includes("iso45001")) add("ISO 45001");
  if (s.includes("iso-42001") || s.includes("iso42001")) add("ISO 42001");
  if (s.includes("iso-37001") || s.includes("iso37001")) add("ISO 37001");
  if (s.includes("pbqp")) add("PBQP-H");
  if (s.includes("pqta")) add("PQTA");
  if (s.includes("fssc") || s.includes("22000")) add("FSSC 22000");
  if (s.includes("haccp")) add("HACCP");
  if (s.includes("sassmaq")) add("SASSMAQ");
  if (s.includes("lgpd")) add("LGPD");
  if (s.includes("esg")) add("ESG");
  if (s.includes("geric")) add("GERIC");
  if (s.includes("gestao-financeira")) add("gestão financeira");
  if (s.includes("gestao-ia-pratica")) add("Parceria LSC One");
  if (s.includes("mapeamento-sgi") || s.includes("/sgi")) add("SGI");
  // LP /auditoria/: na prática entra como ISO 9001 no INBOUND.
  if (s.includes("/auditoria") || s.includes("auditoria-interna")) add("ISO 9001");
  return tags;
}

/** Catálogo Orbit: ISO9001 / ISO27001 sem espaço (evita etiqueta duplicada). */
function canonicalOrbitNormaTag(tag) {
  const t = String(tag || "").trim();
  if (!t) return "";
  if (t === "ISO 9001" || /^iso\s*9001$/i.test(t)) return "ISO9001";
  if (t === "ISO 27001" || /^iso\s*27001$/i.test(t)) return "ISO27001";
  return t;
}

function normaTagsFromProduto(produto) {
  const s = String(produto || "").toLowerCase();
  if (!s) return [];
  const tags = [];
  if (/27001/.test(s)) tags.push("ISO 27001");
  else if (/9001/.test(s)) tags.push("ISO 9001");
  else if (/14001/.test(s)) tags.push("ISO 14001");
  else if (/45001/.test(s)) tags.push("ISO 45001");
  else if (/42001/.test(s)) tags.push("ISO 42001");
  else if (/37001/.test(s)) tags.push("ISO 37001");
  else if (/pbqp/.test(s)) tags.push("PBQP-H");
  else if (/sassmaq/.test(s)) tags.push("SASSMAQ");
  else if (/fssc|22000/.test(s)) tags.push("FSSC 22000");
  else if (/\blgpd\b/.test(s)) tags.push("LGPD");
  else if (/\besg\b/.test(s)) tags.push("ESG");
  return tags;
}

function withNormaTags(tags, pagina) {
  return [
    ...new Set(
      [...(tags || []).filter(Boolean), ...normaTagsFromPagina(pagina)]
        .map(canonicalOrbitNormaTag)
        .filter(Boolean),
    ),
  ];
}

/** Etiquetas de norma para o card WhatsApp (página + produto do ref/CRM). */
function inboundNormaTagsFromHints(pagina, produto) {
  return [
    ...normaTagsFromPagina(pagina),
    ...normaTagsFromProduto(produto),
  ]
    .map(canonicalOrbitNormaTag)
    .filter(Boolean);
}

/** Extrai código ref de texto do lead: (ref XXXXXX) ou Código de atendimento: XXXXXX. */
function extractWhatsappRefFromText(text) {
  // NFC: "Código" com ó composto vs o+combining às vezes quebra o [oó].
  const s = String(text || "").normalize("NFC");
  if (!s.trim()) return "";
  const m =
    s.match(/\(\s*ref\s+([ABCDEFGHJKMNPQRSTUVWXYZ23456789]{6})\s*\)/i) ||
    s.match(/C[oó]digo\s+de\s+atendimento\s*:\s*([ABCDEFGHJKMNPQRSTUVWXYZ23456789]{6})/i) ||
    s.match(/\bref\s*[:=]?\s*([ABCDEFGHJKMNPQRSTUVWXYZ23456789]{6})\b/i);
  if (!m) return "";
  const ref = String(m[1] || "").trim().toUpperCase();
  return WHATSAPP_REF_CODE.test(ref) ? ref : "";
}

function extractWhatsappRefFromWebhookBody(body) {
  if (!body || typeof body !== "object") return "";
  const direct = String(body.ref || body.cf_ref_whatsapp || "").trim().toUpperCase();
  if (WHATSAPP_REF_CODE.test(direct)) return direct;
  const chunks = [
    body.message,
    body.content,
    body.text,
    body.whatsapp_message,
    body.last_message,
    body.inbound_message,
    body.msg,
    body.data && body.data.message,
    body.data && body.data.content,
    body.payload && body.payload.message,
  ];
  for (const chunk of chunks) {
    const ref = extractWhatsappRefFromText(chunk);
    if (ref) return ref;
  }
  return "";
}

function comTagNaoVerificado(tags, lead) {
  const list = [...new Set((tags || []).filter(Boolean))];
  if (!lead || !lead.turnstile_nao_verificado || list.includes("nao_verificado")) return list;
  return list.concat("nao_verificado");
}

function mensagemPublica(lead) {
  return String((lead && lead.mensagem) || "").replace(/^\[nao_verificado:[a-z0-9_]{1,40}\]\n?/, "");
}

function orbitTag32(value) {
  return String(value || "").trim().slice(0, 32);
}

function iscaOrbitTags(lead) {
  const tags = ["isca"];
  if (lead.norma) tags.push(canonicalOrbitNormaTag(orbitTag32(lead.norma)));
  for (const t of normaTagsFromPagina(lead.pagina)) tags.push(canonicalOrbitNormaTag(t));
  if (lead.isca) tags.push(orbitTag32(lead.isca));
  if (lead.evento === "isca-resultado") tags.push("diagnostico");
  return comTagNaoVerificado([...new Set(tags.filter(Boolean))], lead);
}

// Confere Basic Auth (usuário é ignorado, só a senha importa) contra `expected`.
function checkBasicAuth(request, expected) {
  const header = request.headers.get("Authorization") || "";
  if (!header.startsWith("Basic ")) return false;
  try {
    const decoded = atob(header.slice(6));
    const pass = decoded.slice(decoded.indexOf(":") + 1);
    return pass === expected;
  } catch (_) {
    return false;
  }
}

async function sha256(value) {
  if (!value && value !== 0) return undefined;
  const norm = String(value).trim().toLowerCase();
  if (!norm) return undefined;
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(norm));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

// MD5 puro (sem Web Crypto) — necessário para o subscriber hash do Mailchimp.
function md5hex(str) {
  function rl(n, c) { return (n << c) | (n >>> (32 - c)); }
  function ad(a, b) { return (a + b) | 0; }
  function cm(q, a, b, x, s, t) { return ad(rl(ad(ad(a, q), ad(x, t)), s), b); }
  function ff(a, b, c, d, x, s, t) { return cm((b & c) | (~b & d), a, b, x, s, t); }
  function gg(a, b, c, d, x, s, t) { return cm((b & d) | (c & ~d), a, b, x, s, t); }
  function hh(a, b, c, d, x, s, t) { return cm(b ^ c ^ d, a, b, x, s, t); }
  function ii(a, b, c, d, x, s, t) { return cm(c ^ (b | ~d), a, b, x, s, t); }
  const bytes = new TextEncoder().encode(str);
  const len = bytes.length;
  const nblk = ((len + 8) >>> 6) + 1;
  const blks = new Uint32Array(nblk * 16);
  for (let i = 0; i < len; i++) blks[i >> 2] |= bytes[i] << ((i & 3) * 8);
  blks[len >> 2] |= 0x80 << ((len & 3) * 8);
  blks[nblk * 16 - 2] = len * 8;
  let a = 0x67452301, b = 0xefcdab89, c = 0x98badcfe, d = 0x10325476;
  for (let i = 0; i < nblk * 16; i += 16) {
    const m = blks.slice(i, i + 16);
    const [aa, bb, cc, dd] = [a, b, c, d];
    a=ff(a,b,c,d,m[0],7,-680876936);d=ff(d,a,b,c,m[1],12,-389564586);c=ff(c,d,a,b,m[2],17,606105819);b=ff(b,c,d,a,m[3],22,-1044525330);
    a=ff(a,b,c,d,m[4],7,-176418897);d=ff(d,a,b,c,m[5],12,1200080426);c=ff(c,d,a,b,m[6],17,-1473231341);b=ff(b,c,d,a,m[7],22,-45705983);
    a=ff(a,b,c,d,m[8],7,1770035416);d=ff(d,a,b,c,m[9],12,-1958414417);c=ff(c,d,a,b,m[10],17,-42063);b=ff(b,c,d,a,m[11],22,-1990404162);
    a=ff(a,b,c,d,m[12],7,1804603682);d=ff(d,a,b,c,m[13],12,-40341101);c=ff(c,d,a,b,m[14],17,-1502002290);b=ff(b,c,d,a,m[15],22,1236535329);
    a=gg(a,b,c,d,m[1],5,-165796510);d=gg(d,a,b,c,m[6],9,-1069501632);c=gg(c,d,a,b,m[11],14,643717713);b=gg(b,c,d,a,m[0],20,-373897302);
    a=gg(a,b,c,d,m[5],5,-701558691);d=gg(d,a,b,c,m[10],9,38016083);c=gg(c,d,a,b,m[15],14,-660478335);b=gg(b,c,d,a,m[4],20,-405537848);
    a=gg(a,b,c,d,m[9],5,568446438);d=gg(d,a,b,c,m[14],9,-1019803690);c=gg(c,d,a,b,m[3],14,-187363961);b=gg(b,c,d,a,m[8],20,1163531501);
    a=gg(a,b,c,d,m[13],5,-1444681467);d=gg(d,a,b,c,m[2],9,-51403784);c=gg(c,d,a,b,m[7],14,1735328473);b=gg(b,c,d,a,m[12],20,-1926607734);
    a=hh(a,b,c,d,m[5],4,-378558);d=hh(d,a,b,c,m[8],11,-2022574463);c=hh(c,d,a,b,m[11],16,1839030562);b=hh(b,c,d,a,m[14],23,-35309556);
    a=hh(a,b,c,d,m[1],4,-1530992060);d=hh(d,a,b,c,m[4],11,1272893353);c=hh(c,d,a,b,m[7],16,-155497632);b=hh(b,c,d,a,m[10],23,-1094730640);
    a=hh(a,b,c,d,m[13],4,681279174);d=hh(d,a,b,c,m[0],11,-358537222);c=hh(c,d,a,b,m[3],16,-722521979);b=hh(b,c,d,a,m[6],23,76029189);
    a=hh(a,b,c,d,m[9],4,-640364487);d=hh(d,a,b,c,m[12],11,-421815835);c=hh(c,d,a,b,m[15],16,530742520);b=hh(b,c,d,a,m[2],23,-995338651);
    a=ii(a,b,c,d,m[0],6,-198630844);d=ii(d,a,b,c,m[7],10,1126891415);c=ii(c,d,a,b,m[14],15,-1416354905);b=ii(b,c,d,a,m[5],21,-57434055);
    a=ii(a,b,c,d,m[12],6,1700485571);d=ii(d,a,b,c,m[3],10,-1894986606);c=ii(c,d,a,b,m[10],15,-1051523);b=ii(b,c,d,a,m[1],21,-2054922799);
    a=ii(a,b,c,d,m[8],6,1873313359);d=ii(d,a,b,c,m[15],10,-30611744);c=ii(c,d,a,b,m[6],15,-1560198380);b=ii(b,c,d,a,m[13],21,1309151649);
    a=ii(a,b,c,d,m[4],6,-145523070);d=ii(d,a,b,c,m[11],10,-1120210379);c=ii(c,d,a,b,m[2],15,718787259);b=ii(b,c,d,a,m[9],21,-343485551);
    a=ad(a,aa);b=ad(b,bb);c=ad(c,cc);d=ad(d,dd);
  }
  return [a,b,c,d].map(n => {
    const h = (n < 0 ? n + 0x100000000 : n).toString(16).padStart(8, "0");
    return h[6]+h[7]+h[4]+h[5]+h[2]+h[3]+h[0]+h[1];
  }).join("");
}

// Helper: limita o tempo de espera de cada task externa (ms).
// Garante que Promise.all retorna em no máximo `ms` mesmo se uma API travar.
function timed(promise, ms) {
  return Promise.race([
    promise,
    new Promise(function(resolve) { setTimeout(function() { resolve({ timeout: true }); }, ms); }),
  ]);
}

// =====================================================================
// LEAD: Supabase, Mailchimp, Templum OS (INBOUND). Pipedrive não recebe lead novo.
// =====================================================================

async function handleCrmLeadLookup(request, env) {
  let body = {};
  try { body = await request.json(); } catch (_) {}
  const email = normalizeEmail(body.email || "");
  if (!email || email.indexOf("@") === -1) return corsJson({ ok: false, error: "email" }, 400);
  const token = env.ORBIT_CRM_API_KEY;
  if (!token) return corsJson({ ok: true, found: false });
  try {
    const found = await crmFindLeadsForIsca(token, email, "");
    const lead = pickCrmLeadForIsca(found);
    if (!lead) return corsJson({ ok: true, found: false });
    return corsJson({
      ok: true,
      found: true,
      nome: lead.contact_name || "",
      empresa: lead.company_name || lead.title || "",
      telefone: lead.contact_phone || "",
    });
  } catch (_) {
    return corsJson({ ok: true, found: false });
  }
}

const TURNSTILE_FAIL_OPEN = new Set([
  "missing-input-secret",
  "invalid-input-secret",
  "internal-error",
]);

// Token válido, falha de rede, 5xx ou segredo mal configurado liberam o lead
// como verificado. Token ausente ou inválido volta ok:false para o handleLead
// decidir o fail-open (honeypot vazio e pelo menos 3 s desde o carregamento).
async function verifyTurnstile(token, request, env) {
  const secret = env.TURNSTILE_SECRET_KEY;
  if (!secret) {
    console.error("[lead:turnstile] TURNSTILE_SECRET_KEY ausente, envio liberado");
    return { ok: true, skipped: "not_configured" };
  }
  const value = String(token || "").trim();
  if (!value) return { ok: false, reason: "missing_token" };

  const ip = request.headers.get("cf-connecting-ip") || "";
  try {
    const r = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ secret, response: value, remoteip: ip }),
      signal: AbortSignal.timeout(2500),
    });
    if (r.status >= 500) {
      console.error("[lead:turnstile] siteverify", r.status);
      return { ok: true, skipped: "upstream_" + r.status };
    }
    const data = await r.json().catch(() => null);
    if (!data) {
      console.error("[lead:turnstile] resposta invalida");
      return { ok: true, skipped: "bad_response" };
    }
    if (data.success) return { ok: true };
    const codes = Array.isArray(data["error-codes"]) ? data["error-codes"] : [];
    if (codes.some((c) => TURNSTILE_FAIL_OPEN.has(c))) {
      console.error("[lead:turnstile] fail open", JSON.stringify(codes));
      return { ok: true, skipped: codes.join(",") };
    }
    return { ok: false, reason: "invalid_token" };
  } catch (e) {
    console.error("[lead:turnstile] siteverify indisponivel", e && e.message);
    return { ok: true, skipped: "unreachable" };
  }
}

// Funil do formulário. A service role grava só o que sanitizeFormEvento deixa passar.
async function handleFormEvento(request, env) {
  let raw = "";
  try { raw = await request.text(); } catch (_) { return corsJson({ ok: false }, 400); }
  if (!raw || raw.length > 4000) return corsJson({ ok: false }, 400);
  let body = null;
  try { body = JSON.parse(raw); } catch (_) { return corsJson({ ok: false }, 400); }
  const row = sanitizeFormEvento(body);
  if (!row) return corsJson({ ok: false }, 400);

  const sbUrl = env.SUPABASE_URL || "https://yfpdrckyuxltvznqfqgh.supabase.co";
  const sbKey = env.SUPABASE_SERVICE_KEY || env.SUPABASE_ANON_KEY;
  if (!sbKey) return corsJson({ ok: false }, 503);

  try {
    const r = await fetch(`${sbUrl}/rest/v1/site_form_eventos`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        apikey: sbKey,
        authorization: "Bearer " + sbKey,
        prefer: "return=minimal",
      },
      body: JSON.stringify(row),
    });
    if (r.ok || r.status === 409) return corsJson({ ok: true });
    const err = await r.text().catch(() => "");
    console.error("[form-evento]", r.status, err.slice(0, 180));
    return corsJson({ ok: false }, 502);
  } catch (e) {
    console.error("[form-evento] fetch", e && e.message);
    return corsJson({ ok: false }, 502);
  }
}

async function handleWhatsappRef(request, env) {
  let raw = "";
  try { raw = await request.text(); } catch (_) { return corsJson({ ok: false }, 400); }
  if (!raw || raw.length > 4000) return corsJson({ ok: false }, 400);
  let body = null;
  try { body = JSON.parse(raw); } catch (_) { return corsJson({ ok: false }, 400); }
  const row = sanitizeWhatsappRef(body);
  if (!row) return corsJson({ ok: false }, 400);

  const sbUrl = env.SUPABASE_URL || "https://yfpdrckyuxltvznqfqgh.supabase.co";
  const sbKey = env.SUPABASE_SERVICE_KEY || env.SUPABASE_ANON_KEY;
  if (!sbKey) return corsJson({ ok: false }, 503);

  try {
    const r = await fetch(`${sbUrl}/rest/v1/site_whatsapp_refs`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        apikey: sbKey,
        authorization: "Bearer " + sbKey,
        prefer: "return=minimal",
      },
      body: JSON.stringify(row),
    });
    // 409 = ref já gravado (retry da fila no browser); conta como sucesso.
    if (r.ok || r.status === 409) return corsJson({ ok: true });
    const err = await r.text().catch(() => "");
    console.error("[whatsapp-ref]", r.status, err.slice(0, 180));
    return corsJson({ ok: false }, 502);
  } catch (e) {
    console.error("[whatsapp-ref] fetch", e && e.message);
    return corsJson({ ok: false }, 502);
  }
}

const WHATSAPP_REF_CODE = /^[ABCDEFGHJKMNPQRSTUVWXYZ23456789]{6}$/;

function extractLeadIdFromWebhook(body, requestUrl) {
  const uuidRe = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  const candidates = [];
  // lead_id na query sobrevive ao whatsapp_inbound do Orbit quando o body
  // chega com {id} literal (objeto sem interpolação).
  if (requestUrl) {
    try {
      const q = new URL(requestUrl).searchParams;
      candidates.push(q.get("lead_id"), q.get("id"));
    } catch (_) {}
  }
  if (body && typeof body === "object") {
    candidates.push(
      body.lead_id,
      body.leadId,
      body.id,
      body.lead && body.lead.id,
      body.data && body.data.id,
      body.data && body.data.lead && body.data.lead.id,
      body.payload && body.payload.id,
      body.payload && body.payload.lead_id,
    );
  }
  for (const c of candidates) {
    const id = String(c || "").trim();
    if (uuidRe.test(id)) return id.toLowerCase();
  }
  return "";
}

function cfEmpty(value) {
  return !String(value == null ? "" : value).trim();
}

function normalizeWhatsappRefPagina(pagina) {
  const raw = String(pagina || "").trim();
  if (!raw) return "";
  if (/^https?:\/\//i.test(raw)) return raw.slice(0, 500);
  if (raw.startsWith("/")) return ("https://templum.com.br" + raw).slice(0, 500);
  return raw.slice(0, 500);
}

async function lookupWhatsappRefRow(env, ref) {
  const sbUrl = env.SUPABASE_URL || "https://yfpdrckyuxltvznqfqgh.supabase.co";
  const sbKey = env.SUPABASE_SERVICE_KEY || env.SUPABASE_ANON_KEY;
  if (!sbKey) return null;
  const url =
    `${sbUrl}/rest/v1/site_whatsapp_refs?ref=eq.${encodeURIComponent(ref)}` +
    `&select=ref,pagina,norma,utm_source,utm_medium,utm_campaign,utm_term,gclid,gbraid,wbraid&limit=1`;
  const r = await fetch(url, {
    headers: { apikey: sbKey, authorization: "Bearer " + sbKey },
  }).catch(() => null);
  if (!r || !r.ok) return null;
  const rows = await r.json().catch(() => null);
  if (!Array.isArray(rows) || !rows[0]) return null;
  return rows[0];
}

/**
 * Fallback seguro quando o webhook chega sem {message}: casa o lead a um único
 * clique Google em site_whatsapp_refs na janela do created_at (±180s / +30s).
 * Se houver 0 ou 2+ candidatos com clique real, não chuta.
 */
async function findUniqueRecentGoogleWhatsappRef(env, leadCreatedAt) {
  const createdMs = Date.parse(String(leadCreatedAt || ""));
  if (!Number.isFinite(createdMs)) return null;
  const sbUrl = env.SUPABASE_URL || "https://yfpdrckyuxltvznqfqgh.supabase.co";
  const sbKey = env.SUPABASE_SERVICE_KEY || env.SUPABASE_ANON_KEY;
  if (!sbKey) return null;
  const fromIso = new Date(createdMs - 180 * 1000).toISOString();
  const toIso = new Date(createdMs + 30 * 1000).toISOString();
  const url =
    `${sbUrl}/rest/v1/site_whatsapp_refs` +
    `?criado_em=gte.${encodeURIComponent(fromIso)}` +
    `&criado_em=lte.${encodeURIComponent(toIso)}` +
    `&select=ref,pagina,norma,utm_source,utm_medium,utm_campaign,utm_term,gclid,gbraid,wbraid,modo_teste,criado_em` +
    `&order=criado_em.asc&limit=20`;
  const r = await fetch(url, {
    headers: { apikey: sbKey, authorization: "Bearer " + sbKey },
  }).catch(() => null);
  if (!r || !r.ok) return null;
  const rows = await r.json().catch(() => null);
  if (!Array.isArray(rows) || !rows.length) return null;

  const candidates = [];
  for (const row of rows) {
    const ref = String(row.ref || "").trim().toUpperCase();
    if (!WHATSAPP_REF_CODE.test(ref)) continue;
    if (row.modo_teste) continue;
    if (!temCliqueAdsReal(row.gclid, row.gbraid, row.wbraid)) continue;
    candidates.push(row);
  }
  if (candidates.length !== 1) {
    if (candidates.length > 1) {
      console.error(
        "[whatsapp-ref-apply] time_window_ambiguous",
        candidates.map((c) => c.ref).join(","),
      );
    }
    return null;
  }

  const only = candidates[0];
  const ref = String(only.ref).trim().toUpperCase();
  // Já enviado ao Ads = provavelmente já casado com outro lead.
  const used = await fetch(
    `${sbUrl}/rest/v1/gads_eventos?wpp_ref=eq.${encodeURIComponent(ref)}&select=id&limit=1`,
    { headers: { apikey: sbKey, authorization: "Bearer " + sbKey } },
  ).catch(() => null);
  if (used && used.ok) {
    const usedRows = await used.json().catch(() => []);
    if (Array.isArray(usedRows) && usedRows.length) return null;
  }
  return ref;
}

function buildWhatsappRefPatch(prevCf, row) {
  const patch = {};
  // Sobrescreve placeholder (meta_lead_ads / direct) deixado pelo meta-natives
  // quando o boas-vindas rodou antes do ref WhatsApp.
  if (row.utm_source && isPlaceholderUtm(prevCf[ORBIT_FIELDS.utm_source])) {
    patch[ORBIT_FIELDS.utm_source] = String(row.utm_source);
  }
  if (row.utm_medium && isPlaceholderUtm(prevCf[ORBIT_FIELDS.utm_medium])) {
    patch[ORBIT_FIELDS.utm_medium] = String(row.utm_medium);
  }
  // facebook/paid_social inventado sem __meta também cede lugar ao ref real.
  if (
    row.utm_source &&
    String(prevCf[ORBIT_FIELDS.utm_source] || "").toLowerCase() === "facebook" &&
    isPlaceholderUtm(prevCf[ORBIT_FIELDS.utm_campaign])
  ) {
    patch[ORBIT_FIELDS.utm_source] = String(row.utm_source);
    if (row.utm_medium) patch[ORBIT_FIELDS.utm_medium] = String(row.utm_medium);
  }
  if (row.utm_campaign && isPlaceholderUtm(prevCf[ORBIT_FIELDS.utm_campaign])) {
    patch[ORBIT_FIELDS.utm_campaign] = String(row.utm_campaign);
  }
  if (row.utm_term && cfEmpty(prevCf[ORBIT_FIELDS.utm_term])) {
    patch[ORBIT_FIELDS.utm_term] = String(row.utm_term);
  }
  const pagina = normalizeWhatsappRefPagina(row.pagina);
  if (pagina && cfEmpty(prevCf[ORBIT_FIELDS.pagina])) {
    patch[ORBIT_FIELDS.pagina] = pagina;
  }
  if (row.gclid && cfEmpty(prevCf.cf_gclid)) patch.cf_gclid = String(row.gclid);
  if (row.gbraid && cfEmpty(prevCf.cf_gbraid)) patch.cf_gbraid = String(row.gbraid);
  if (row.wbraid && cfEmpty(prevCf.cf_wbraid)) patch.cf_wbraid = String(row.wbraid);
  const produto = orbitProdutoSelect(row.norma);
  if (produto && cfEmpty(prevCf[ORBIT_FIELDS.norma])) {
    patch[ORBIT_FIELDS.norma] = produto;
  }
  return patch;
}

/** Tag de horário da Norma: comercial (08:30–17:30 Brasília, seg-sex) ou fora. Usa created_at do card. */
function sdrHorarioTagFromInstant(isoOrDate) {
  const d = isoOrDate ? new Date(isoOrDate) : new Date();
  const when = Number.isNaN(d.getTime()) ? new Date() : d;
  return isBrasiliaHorarioComercial(when) ? "SDR_HORARIO_COMERCIAL" : "SDR_FORA_HORARIO";
}

function leadHasSdrHorarioTag(tags) {
  const names = (tags || []).map(tagName).filter(Boolean);
  return names.some(
    (n) => n === "SDR_HORARIO_COMERCIAL" || n === "SDR_FORA_HORARIO",
  );
}

function isBlackFridayLandingHint(pagina, campaign) {
  const p = String(pagina || "").toLowerCase();
  const c = String(campaign || "").toLowerCase();
  // LP /black-friday/, UTM black-friday-lp, campanhas Meta "CAMPANHA [LEAD] [LP] [BLACK FRIDAY]".
  return (
    /black-friday/.test(p) ||
    /black.?friday/.test(p) ||
    /black-friday/.test(c) ||
    /black.?friday/.test(c) ||
    /black.?november/.test(c) ||
    /\bbn26\b/.test(c)
  );
}

/** UTM inventada pelo meta-natives em lead sem __meta (ex.: WhatsApp do site). */
function isPlaceholderUtm(value) {
  const v = String(value || "").trim().toLowerCase();
  return (
    !v ||
    v === "none" ||
    v === "direct" ||
    v === "(direct)" ||
    v === "meta_lead_ads" ||
    v === "form" ||
    v === "site"
  );
}

/**
 * Ponte WhatsApp → CRM: (1) grava SDR_HORARIO_* se faltar; (2) resolve ref
 * (campo, webhook da msg ou notes) e copia UTM/página/produto; (3) etiqueta da
 * norma pela página/produto; (4) Black Friday → BLACKNOVEMBER se ainda no INBOUND.
 * Sem ref ainda grava a tag de horário (todo lead que a Norma atende).
 */
async function applyWhatsappRefToLead(env, leadId, opts) {
  const token = env.ORBIT_CRM_API_KEY;
  if (!token) return { ok: false, error: "not_configured" };
  const headers = { "content-type": "application/json", authorization: "Bearer " + token };

  const get = await fetch(`${ORBIT_BASE}/leads/${leadId}`, { headers }).catch(() => null);
  if (!get || !get.ok) return { ok: false, error: "lead_not_found" };
  const payload = await get.json().catch(() => ({}));
  const card = payload.data || payload.lead || payload;
  const prev = card.custom_fields && typeof card.custom_fields === "object" ? card.custom_fields : {};
  let ref = String(prev.cf_ref_whatsapp || "").trim().toUpperCase();
  let refSource = WHATSAPP_REF_CODE.test(ref) ? "cf_ref_whatsapp" : "";

  if (!WHATSAPP_REF_CODE.test(ref)) {
    const fromHint = extractWhatsappRefFromText(opts && opts.messageHint);
    const fromNotes = extractWhatsappRefFromText(card.notes);
    ref = fromHint || fromNotes || "";
    if (fromHint) refSource = "webhook_message";
    else if (fromNotes) refSource = "notes";
  }

  // Webhook sem mensagem: tenta o único clique Google na janela do created_at.
  if (!WHATSAPP_REF_CODE.test(ref)) {
    const fromWindow = await findUniqueRecentGoogleWhatsappRef(env, card.created_at);
    if (fromWindow) {
      ref = fromWindow;
      refSource = "time_window";
    }
  }

  const result = {
    ok: true,
    ref: WHATSAPP_REF_CODE.test(ref) ? ref : undefined,
    ref_source: refSource || undefined,
  };
  const body = {};
  let refRow = null;

  if (!leadHasSdrHorarioTag(card.tags)) {
    const tag = sdrHorarioTagFromInstant(card.created_at);
    body.tags = mergeLeadTags(card.tags, [tag]);
    result.sdr_tag = tag;
  } else {
    result.sdr_tag_skipped = "already_tagged";
  }

  if (WHATSAPP_REF_CODE.test(ref)) {
    if (cfEmpty(prev.cf_ref_whatsapp)) {
      body.custom_fields = { ...(body.custom_fields || prev), cf_ref_whatsapp: ref };
      result.ref_written = true;
    }
    refRow = await lookupWhatsappRefRow(env, ref);
    if (!refRow) {
      result.utm_skipped = "ref_not_found";
    } else {
      const baseCf = body.custom_fields || prev;
      const patch = buildWhatsappRefPatch(baseCf, refRow);
      if (Object.keys(patch).length) {
        body.custom_fields = { ...baseCf, ...patch };
        result.applied = Object.keys(patch);
      } else {
        result.utm_skipped = "already_filled";
      }
    }
  } else {
    result.utm_skipped = "no_ref";
    result.warning = "wa_ref_missing";
    result.needs_attention = true;
    const src = String(card.source || "");
    console.error(
      "[whatsapp-ref-apply] wa_ref_missing",
      "lead=" + leadId,
      "source=" + src,
      "created_at=" + String(card.created_at || ""),
    );
  }

  const cfAfter = body.custom_fields || prev;
  const paginaHint =
    (refRow && refRow.pagina) ||
    cfAfter[ORBIT_FIELDS.pagina] ||
    prev[ORBIT_FIELDS.pagina] ||
    "";
  const produtoHint =
    (refRow && refRow.norma) ||
    cfAfter[ORBIT_FIELDS.norma] ||
    prev[ORBIT_FIELDS.norma] ||
    "";
  const campaignHint =
    (refRow && refRow.utm_campaign) ||
    cfAfter[ORBIT_FIELDS.utm_campaign] ||
    prev[ORBIT_FIELDS.utm_campaign] ||
    "";
  const routeBf =
    card.pipeline_id === ORBIT_PIPELINE_ID &&
    isBlackFridayLandingHint(paginaHint, campaignHint);

  const normaTags = [...new Set(inboundNormaTagsFromHints(paginaHint, produtoHint))];
  if (normaTags.length) {
    body.tags = mergeLeadTags(body.tags || card.tags, normaTags);
    result.norma_tags = normaTags;
  }

  if (routeBf) {
    body.tags = mergeLeadTags(body.tags || card.tags, ["BLACKNOVEMBER"]);
    result.bn_tag = "BLACKNOVEMBER";
  }

  // LP Orbit / IG: UTMs já vêm no card, mas o link Drive só rodava no
  // meta-natives (boas-vindas). Sem boas-vindas o cf_link_da_imagem ficava vazio.
  // Este apply roda na criação (stamp/ref) — preenche Drive por utm_content.
  {
    const baseCf = body.custom_fields || prev;
    if (canReplaceLinkDaImagem(baseCf[ORBIT_FIELDS.link_da_imagem])) {
      const link = await resolveLinkDaImagem(env, {
        utmContent: baseCf[ORBIT_FIELDS.utm_content] || prev[ORBIT_FIELDS.utm_content],
        adId: metaAdIdFromLeadFields(baseCf, prev.__meta),
        prevUrl: prev[ORBIT_FIELDS.link_da_imagem],
      });
      if (link && link !== String(prev[ORBIT_FIELDS.link_da_imagem] || "").trim()) {
        body.custom_fields = { ...baseCf, [ORBIT_FIELDS.link_da_imagem]: link };
        result.link_da_imagem = true;
        result.applied = [...(result.applied || []), "cf_link_da_imagem"];
      }
    }
  }

  if (!body.tags && !body.custom_fields) {
    if (!routeBf) return { ...result, skipped: "nothing_to_apply" };
  } else {
    const res = await fetch(`${ORBIT_BASE}/leads/${leadId}`, {
      method: "PATCH",
      headers,
      body: JSON.stringify(body),
    }).catch(() => null);
    if (!res || !res.ok) {
      const err = res ? await res.text().catch(() => "") : "fetch_failed";
      return { ok: false, error: String(err).slice(0, 180), ref: result.ref };
    }
  }

  // Troca de funil: só stage_id do destino (pipeline_id no PATCH é ignorado).
  if (routeBf) {
    const move = await fetch(`${ORBIT_BASE}/leads/${leadId}`, {
      method: "PATCH",
      headers,
      body: JSON.stringify({ stage_id: BN_STAGE_ESPERA }),
    }).catch(() => null);
    if (!move || !move.ok) {
      const err = move ? await move.text().catch(() => "") : "fetch_failed";
      result.bn_move_error = String(err).slice(0, 180);
    } else {
      result.bn_moved = true;
      result.bn_stage_id = BN_STAGE_ESPERA;
    }
  }

  return result;
}

async function handleWhatsappRefApply(request, env, ctx) {
  const expected = String(env.WHATSAPP_REF_APPLY_SECRET || "").trim();
  const got = String(request.headers.get("X-Templum-Ref-Apply") || "").trim();
  if (!expected || got !== expected) return corsJson({ ok: false, error: "unauthorized" }, 401);

  let body = {};
  try { body = await request.json(); } catch (_) { body = {}; }
  const leadId = extractLeadIdFromWebhook(body, request.url);
  if (!leadId) return corsJson({ ok: false, error: "lead_id" }, 400);

  try {
    const refFromBody = extractWhatsappRefFromWebhookBody(body);
    const textBits = [
      body.message,
      body.content,
      body.text,
      body.whatsapp_message,
      body.last_message,
      body.inbound_message,
    ]
      .filter((v) => typeof v === "string" && v.trim() && !/^\{[a-z_]+\}$/i.test(v.trim()))
      .join("\n");
    const messageHint = refFromBody
      ? `Código de atendimento: ${refFromBody}\n${textBits}`
      : textBits;
    const result = await applyWhatsappRefToLead(env, leadId, { messageHint });
    if (!result.ok) return corsJson(result, 502);
    // Ads em paralelo ao Orbit 901c. Mesmos order_id → edge/Google deduplicam.
    // Não cria ação nova; não mexe em lance/campanha.
    const adsJob = fireWhatsappAdsAfterApply(env, leadId, result).catch((e) => {
      console.error("[whatsapp-ads-after-apply]", e && e.message);
      return { ok: false, erro: String(e && e.message || e).slice(0, 120) };
    });
    if (ctx && typeof ctx.waitUntil === "function") ctx.waitUntil(adsJob);
    else await adsJob;
    return corsJson(result);
  } catch (e) {
    console.error("[whatsapp-ref-apply]", e && e.message);
    return corsJson({ ok: false, error: "fetch_failed" }, 502);
  }
}

// ---------------------------------------------------------------------------
// WhatsApp → Ads (pós-apply): mesmos order_id do fluxo Orbit 901c.
// formulario Conta 2026 (ação 7637235753) = wpp-{ref}; espelho Tally conta antiga (ex. 6797144587 ISO 9001) na edge
// lead Conta antiga = {lead_id}:lead
// Só envia com gclid/gbraid/wbraid reais (sem teste).
// Heal: cron */30 + POST /api/whatsapp-ads-heal (mesmo secret do apply).
// ---------------------------------------------------------------------------
const GADS_EVENTO_URL =
  "https://yfpdrckyuxltvznqfqgh.supabase.co/functions/v1/templum-gads-evento";
const GADS_CLIQUE_TESTE = /teste|test/i;
const WA_HEAL_LOOKBACK_DAYS = 7;
const WA_HEAL_BATCH = 8;
const WA_HEAL_LEAD_WINDOW_MS = 10 * 60 * 1000;

function gadsSbBase(env) {
  return {
    url: env.SUPABASE_URL || "https://yfpdrckyuxltvznqfqgh.supabase.co",
    key: env.SUPABASE_SERVICE_KEY || env.SUPABASE_ANON_KEY || "",
  };
}

async function gadsConfigGet(env, chave) {
  const { url, key } = gadsSbBase(env);
  if (!key) return "";
  const r = await fetch(
    `${url}/rest/v1/gads_config?chave=eq.${encodeURIComponent(chave)}&select=valor&limit=1`,
    {
      headers: {
        apikey: key,
        authorization: "Bearer " + key,
        accept: "application/json",
      },
    },
  ).catch(() => null);
  if (!r || !r.ok) return "";
  const rows = await r.json().catch(() => []);
  return rows && rows[0] ? String(rows[0].valor || "") : "";
}

function temCliqueAdsReal(gclid, gbraid, wbraid) {
  const g = String(gclid || "").trim();
  const b = String(gbraid || "").trim();
  const w = String(wbraid || "").trim();
  if (!(g || b || w)) return false;
  if (GADS_CLIQUE_TESTE.test(g) || GADS_CLIQUE_TESTE.test(b) || GADS_CLIQUE_TESTE.test(w)) {
    return false;
  }
  return true;
}

async function callTemplumGadsEvento(env, payload) {
  const bridge = await gadsConfigGet(env, "bridge_key_eventos");
  if (!bridge) return { ok: false, erro: "bridge_key_ausente" };
  const r = await fetch(GADS_EVENTO_URL, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-bridge-key": bridge,
    },
    body: JSON.stringify(payload),
  }).catch(() => null);
  if (!r) return { ok: false, erro: "fetch_failed" };
  const j = await r.json().catch(() => ({}));
  return { http: r.status, ...j };
}

async function sendWhatsappAdsConversions(env, opts) {
  const leadId = String(opts.lead_id || "").trim();
  const ref = String(opts.wpp_ref || "").trim().toUpperCase();
  const gclid = String(opts.gclid || "").trim() || null;
  const gbraid = String(opts.gbraid || "").trim() || null;
  const wbraid = String(opts.wbraid || "").trim() || null;
  if (!leadId || !WHATSAPP_REF_CODE.test(ref)) {
    return { ok: false, skipped: "sem_lead_ou_ref" };
  }
  if (!temCliqueAdsReal(gclid, gbraid, wbraid)) {
    return { ok: false, skipped: "sem_clique" };
  }
  const base = {
    lead_id: leadId,
    telefone: opts.telefone || "",
    email: opts.email || "",
    gclid,
    gbraid,
    wbraid,
    wpp_ref: ref,
  };
  if (opts.momento) base.momento = opts.momento;
  const out = { ref, lead_id: leadId, origem: opts.origem || "worker" };
  out.lead = await callTemplumGadsEvento(env, { ...base, evento: "lead" });
  out.formulario = await callTemplumGadsEvento(env, {
    ...base,
    evento: "formulario",
    transaction_id: "wpp-" + ref,
  });
  out.ok = true;
  return out;
}

async function fireWhatsappAdsAfterApply(env, leadId, applyResult) {
  const ref = String((applyResult && applyResult.ref) || "").trim().toUpperCase();
  if (!WHATSAPP_REF_CODE.test(ref)) return { skipped: "no_ref" };

  const token = env.ORBIT_CRM_API_KEY;
  let card = null;
  if (token) {
    const get = await fetch(`${ORBIT_BASE}/leads/${leadId}`, {
      headers: { authorization: "Bearer " + token, accept: "application/json" },
    }).catch(() => null);
    if (get && get.ok) {
      const payload = await get.json().catch(() => ({}));
      card = payload.data || payload.lead || payload;
    }
  }
  const cf = (card && card.custom_fields) || {};
  const refRow = await lookupWhatsappRefRow(env, ref);
  const gclid = (refRow && refRow.gclid) || cf.cf_gclid || "";
  const gbraid = (refRow && refRow.gbraid) || cf.cf_gbraid || "";
  const wbraid = (refRow && refRow.wbraid) || cf.cf_wbraid || "";
  return sendWhatsappAdsConversions(env, {
    lead_id: leadId,
    wpp_ref: ref,
    gclid,
    gbraid,
    wbraid,
    telefone: (card && (card.contact_phone || card.phone)) || "",
    email: (card && (card.contact_email || card.email)) || "",
    origem: "apply",
  });
}

/**
 * Heal WA→Ads (só INBOUND):
 * 1) refs pagos sem linha gads com wpp_ref;
 * 2) casa lead INBOUND (cf_ref via busca Orbit, ou janela única em templum_inbound_leads);
 * 3) apply UTM + envia mesmos order_id (dedupe).
 * Não toca form, isca /presentes/, reunião/compareceu/proposta nem campanhas.
 */
async function gadsWppRefJaEnviado(env, ref) {
  const { url, key } = gadsSbBase(env);
  if (!key) return true;
  const r = await fetch(
    `${url}/rest/v1/gads_eventos?wpp_ref=eq.${encodeURIComponent(ref)}` +
      `&status=in.(enviado,duplicado)&select=id&limit=1`,
    { headers: { apikey: key, authorization: "Bearer " + key, accept: "application/json" } },
  ).catch(() => null);
  if (!r || !r.ok) return false;
  const rows = await r.json().catch(() => []);
  return Array.isArray(rows) && rows.length > 0;
}

async function listPaidWhatsappRefsForHeal(env, days) {
  const { url, key } = gadsSbBase(env);
  if (!key) return [];
  const since = new Date(Date.now() - days * 86400000).toISOString();
  const r = await fetch(
    `${url}/rest/v1/site_whatsapp_refs?criado_em=gte.${encodeURIComponent(since)}` +
      `&select=ref,criado_em,pagina,norma,utm_source,utm_medium,utm_campaign,utm_term,gclid,gbraid,wbraid,modo_teste` +
      `&order=criado_em.desc&limit=80`,
    { headers: { apikey: key, authorization: "Bearer " + key, accept: "application/json" } },
  ).catch(() => null);
  if (!r || !r.ok) return [];
  const rows = await r.json().catch(() => []);
  if (!Array.isArray(rows)) return [];
  return rows.filter((row) => {
    const ref = String(row.ref || "").trim().toUpperCase();
    if (!WHATSAPP_REF_CODE.test(ref)) return false;
    if (row.modo_teste) return false;
    return temCliqueAdsReal(row.gclid, row.gbraid, row.wbraid);
  });
}

async function findInboundLeadIdByWhatsappRef(env, ref) {
  const token = env.ORBIT_CRM_API_KEY;
  if (!token || !WHATSAPP_REF_CODE.test(ref)) return null;
  const r = await fetch(
    `${ORBIT_BASE}/leads/search?term=${encodeURIComponent(ref)}&limit=20`,
    {
      headers: { authorization: "Bearer " + token, accept: "application/json" },
    },
  ).catch(() => null);
  if (!r || !r.ok) return null;
  const payload = await r.json().catch(() => ({}));
  const list = payload.data || payload.leads || payload.results || payload;
  const rows = Array.isArray(list) ? list : [];
  for (const row of rows) {
    const id = String(row.id || row.lead_id || "").trim();
    if (!/^[0-9a-f-]{36}$/i.test(id)) continue;
    const full = await fetch(`${ORBIT_BASE}/leads/${id}`, {
      headers: { authorization: "Bearer " + token, accept: "application/json" },
    }).catch(() => null);
    if (!full || !full.ok) continue;
    const body = await full.json().catch(() => ({}));
    const card = body.data || body.lead || body;
    if (String(card.pipeline_id || "") !== ORBIT_PIPELINE_ID) continue;
    const cf = card.custom_fields || {};
    const cardRef = String(cf.cf_ref_whatsapp || "").trim().toUpperCase();
    if (cardRef === ref) return id;
    // Busca Orbit às vezes casa o código no título/atividade; só aceita se o campo
    // já tiver o ref ou se o match_label indicar Ref WhatsApp.
    if (String(row.match_label || "").toLowerCase().includes("ref")) return id;
  }
  return null;
}

async function findUniqueInboundWaLeadNearRef(env, refCriadoEm) {
  const { url, key } = gadsSbBase(env);
  if (!key) return null;
  const t0 = Date.parse(String(refCriadoEm || ""));
  if (!Number.isFinite(t0)) return null;
  const fromIso = new Date(t0 - WA_HEAL_LEAD_WINDOW_MS).toISOString();
  const toIso = new Date(t0 + 60 * 1000).toISOString();
  const r = await fetch(
    `${url}/rest/v1/templum_inbound_leads?created_at=gte.${encodeURIComponent(fromIso)}` +
      `&created_at=lte.${encodeURIComponent(toIso)}` +
      `&select=lead_id,source,created_at&order=created_at.asc&limit=20`,
    { headers: { apikey: key, authorization: "Bearer " + key, accept: "application/json" } },
  ).catch(() => null);
  if (!r || !r.ok) return null;
  const rows = await r.json().catch(() => []);
  if (!Array.isArray(rows) || !rows.length) return null;
  const wa = rows.filter((row) => {
    const src = String(row.source || "").toLowerCase();
    return /whatsapp|olivia|sdr/.test(src);
  });
  if (wa.length !== 1) return null;
  const id = String(wa[0].lead_id || "").trim();
  return /^[0-9a-f-]{36}$/i.test(id) ? id : null;
}

async function runWhatsappAdsHeal(env, opts) {
  const origem = (opts && opts.origem) || "manual";
  const modoCfg = String(await gadsConfigGet(env, "fase_a_wa_heal_modo") || "lista")
    .trim()
    .toLowerCase();
  const dryRun =
    (opts && opts.dry_run === true) ||
    modoCfg === "lista" ||
    modoCfg === "list" ||
    modoCfg === "dry";
  const out = {
    ok: true,
    origem,
    modo: dryRun ? "lista" : "enviar",
    candidatos: 0,
    sem_lead: 0,
    ja_enviado: 0,
    enviados: 0,
    falhas: 0,
    itens: [],
  };

  const refs = await listPaidWhatsappRefsForHeal(env, WA_HEAL_LOOKBACK_DAYS);
  for (const row of refs) {
    if (out.itens.length >= WA_HEAL_BATCH) break;
    const ref = String(row.ref || "").trim().toUpperCase();
    if (await gadsWppRefJaEnviado(env, ref)) {
      out.ja_enviado += 1;
      continue;
    }
    out.candidatos += 1;

    let leadId = await findInboundLeadIdByWhatsappRef(env, ref);
    let match = leadId ? "cf_ref_search" : "";
    if (!leadId) {
      leadId = await findUniqueInboundWaLeadNearRef(env, row.criado_em);
      if (leadId) match = "time_window_inbound";
    }
    if (!leadId) {
      out.sem_lead += 1;
      out.itens.push({ ref, status: "sem_lead_inbound", camp: String(row.utm_campaign || "").slice(0, 40) });
      continue;
    }

    const item = {
      ref,
      lead_id: leadId,
      match,
      camp: String(row.utm_campaign || "").slice(0, 40),
    };
    if (dryRun) {
      item.status = "lista_ok";
      out.itens.push(item);
      continue;
    }

    try {
      const apply = await applyWhatsappRefToLead(env, leadId, {
        messageHint: `Código de atendimento: ${ref}`,
      });
      item.apply_ok = !!(apply && apply.ok);
      item.ref_source = apply && apply.ref_source;
      const ads = await fireWhatsappAdsAfterApply(env, leadId, {
        ...(apply || {}),
        ref: (apply && apply.ref) || ref,
      });
      item.ads_skipped = ads && ads.skipped;
      if (ads && ads.skipped) {
        item.status = String(ads.skipped);
        out.falhas += 1;
      } else if (await gadsWppRefJaEnviado(env, ref)) {
        item.status = "enviado";
        out.enviados += 1;
      } else {
        item.status = "falha_ads";
        item.ads_form = ads && ads.formulario;
        item.ads_lead = ads && ads.lead;
        out.falhas += 1;
      }
    } catch (e) {
      item.status = "erro";
      item.erro = String(e && e.message || e).slice(0, 120);
      out.falhas += 1;
    }
    out.itens.push(item);
  }

  console.error(
    "[whatsapp-ads-heal]",
    "origem=" + origem,
    "modo=" + out.modo,
    "cand=" + out.candidatos,
    "env=" + out.enviados,
    "sem_lead=" + out.sem_lead,
  );
  return out;
}

async function handleWhatsappAdsHeal(request, env) {
  const expected = String(env.WHATSAPP_REF_APPLY_SECRET || "").trim();
  const got = String(request.headers.get("X-Templum-Ref-Apply") || "").trim();
  if (!expected || got !== expected) return corsJson({ ok: false, error: "unauthorized" }, 401);

  let body = {};
  try {
    body = await request.json();
  } catch (_) {
    body = {};
  }
  const dryRun = body.dry_run === true || body.modo === "lista";
  try {
    const result = await runWhatsappAdsHeal(env, {
      origem: "manual",
      dry_run: dryRun,
    });
    return corsJson(result);
  } catch (e) {
    console.error("[whatsapp-ads-heal]", e && e.message);
    return corsJson({ ok: false, error: "fetch_failed" }, 502);
  }
}

function metaCfGet(cf, keys) {
  for (const key of keys) {
    const v = cf && cf[key];
    if (!cfEmpty(v)) return String(v).trim();
  }
  return "";
}

/**
 * Lead Ads Meta: Full name / Phone number / empresa → nativos;
 * UTM a partir de __meta; telefone no formato 55DD9XXXXXXXX.
 */
async function applyMetaNativesToLead(env, leadId) {
  const token = env.ORBIT_CRM_API_KEY;
  if (!token) return { ok: false, error: "not_configured" };
  const headers = {
    "content-type": "application/json",
    authorization: "Bearer " + token,
    accept: "application/json",
  };

  const get = await fetch(`${ORBIT_BASE}/leads/${leadId}`, { headers }).catch(() => null);
  if (!get || !get.ok) return { ok: false, error: "lead_not_found" };
  const payload = await get.json().catch(() => ({}));
  const card = payload.data || payload.lead || payload;
  const prev = card.custom_fields && typeof card.custom_fields === "object" ? card.custom_fields : {};
  const meta = prev.__meta && typeof prev.__meta === "object" ? prev.__meta : {};
  const isMetaLeadForm = !!(
    meta.campaign_name ||
    meta.form_id ||
    meta.leadgen_id ||
    meta.ad_id
  );

  const fullName = metaCfGet(prev, ["Full name", "full_name", "full name"]);
  const phoneRaw = metaCfGet(prev, ["Phone number", "phone_number", "phone number", "phone"]);
  const company = metaCfGet(prev, [
    "Qual nome da sua empresa?",
    "company_name",
    "Company name",
    "empresa",
  ]);
  const emailCustom = metaCfGet(prev, ["email", "Email", "Work email", "e-mail"]);

  const body = {};
  const applied = [];

  if (fullName && cfEmpty(card.contact_name)) {
    body.contact_name = fullName.slice(0, 200);
    applied.push("contact_name");
  }
  if (phoneRaw && phoneDigits(card.contact_phone || "").length < 10) {
    body.contact_phone = formatPhoneBrOrbit(phoneRaw);
    applied.push("contact_phone");
  }
  if (company && cfEmpty(card.company_name)) {
    body.company_name = company.slice(0, 200);
    applied.push("company_name");
  }
  if (emailCustom && cfEmpty(card.contact_email)) {
    body.contact_email = emailCustom.slice(0, 200);
    applied.push("contact_email");
  }

  const cfPatch = {};
  // Criativo clicável: Drive por utm_content; senão Graph/Ads Manager por ad_id.
  // Só grava se vazio, Ads Manager ou link Drive (atualiza mapa). Não mexe em UTM.
  if (canReplaceLinkDaImagem(prev[ORBIT_FIELDS.link_da_imagem])) {
    const link = await resolveLinkDaImagem(env, {
      utmContent: prev[ORBIT_FIELDS.utm_content],
      adId: metaAdIdFromLeadFields(prev, meta),
      prevUrl: prev[ORBIT_FIELDS.link_da_imagem],
    });
    if (link && link !== String(prev[ORBIT_FIELDS.link_da_imagem] || "").trim()) {
      cfPatch[ORBIT_FIELDS.link_da_imagem] = link;
      applied.push("cf_link_da_imagem");
    }
  }
  // UTM só em Lead Ads real (__meta). Sem isso o boas-vindas poluía WhatsApp do site
  // com facebook/meta_lead_ads e bloqueava o ref da LP Black Friday.
  const metaCampaign = String(meta.campaign_name || meta.form_name || "").trim();
  if (isMetaLeadForm) {
    if (cfEmpty(prev[ORBIT_FIELDS.utm_source])) {
      cfPatch[ORBIT_FIELDS.utm_source] = "facebook";
      applied.push("cf_utm_source");
    }
    if (cfEmpty(prev[ORBIT_FIELDS.utm_medium])) {
      cfPatch[ORBIT_FIELDS.utm_medium] = "paid_social";
      applied.push("cf_utm_medium");
    }
    if (cfEmpty(prev[ORBIT_FIELDS.utm_campaign]) || isPlaceholderUtm(prev[ORBIT_FIELDS.utm_campaign])) {
      // Nunca usar card.title / nome da pessoa.
      const campaign = metaCampaign || "meta_lead_ads";
      cfPatch[ORBIT_FIELDS.utm_campaign] = campaign.slice(0, 500);
      applied.push("cf_utm_campaign");
    }
  }
  if (cfEmpty(prev[ORBIT_FIELDS.norma])) {
    const formHint = String(meta.form_name || card.title || "").toLowerCase();
    if (formHint.indexOf("9001") !== -1) {
      cfPatch[ORBIT_FIELDS.norma] = "ISO 9001";
      applied.push("cf_produto");
    }
  }
  if (Object.keys(cfPatch).length) {
    body.custom_fields = { ...prev, ...cfPatch };
  }

  const campaignAfter =
    (body.custom_fields && body.custom_fields[ORBIT_FIELDS.utm_campaign]) ||
    prev[ORBIT_FIELDS.utm_campaign] ||
    metaCampaign ||
    "";
  const routeBf =
    isMetaLeadForm &&
    card.pipeline_id === ORBIT_PIPELINE_ID &&
    isBlackFridayLandingHint("", campaignAfter);

  if (routeBf) {
    body.tags = mergeLeadTags(body.tags || card.tags, ["BLACKNOVEMBER"]);
    applied.push("tag_BLACKNOVEMBER");
  }

  if (!applied.length && !routeBf) {
    return { ok: true, skipped: isMetaLeadForm ? "nothing_to_apply" : "not_meta_lead_form", lead_id: leadId };
  }

  if (applied.length || body.tags || body.custom_fields) {
    const res = await fetch(`${ORBIT_BASE}/leads/${leadId}`, {
      method: "PATCH",
      headers,
      body: JSON.stringify(body),
    }).catch(() => null);
    if (!res || !res.ok) {
      const err = res ? await res.text().catch(() => "") : "fetch_failed";
      return { ok: false, error: String(err).slice(0, 180), applied };
    }
  }

  const result = {
    ok: true,
    lead_id: leadId,
    applied,
    contact_phone: body.contact_phone || undefined,
    is_meta_lead_form: isMetaLeadForm,
  };

  if (routeBf) {
    const move = await fetch(`${ORBIT_BASE}/leads/${leadId}`, {
      method: "PATCH",
      headers,
      body: JSON.stringify({ stage_id: BN_STAGE_ESPERA }),
    }).catch(() => null);
    if (!move || !move.ok) {
      const err = move ? await move.text().catch(() => "") : "fetch_failed";
      result.bn_move_error = String(err).slice(0, 180);
    } else {
      result.bn_moved = true;
      result.bn_stage_id = BN_STAGE_ESPERA;
      result.bn_tag = "BLACKNOVEMBER";
    }
  }

  return result;
}

async function handleMetaNativesApply(request, env) {
  const expected = String(env.WHATSAPP_REF_APPLY_SECRET || "").trim();
  const got = String(request.headers.get("X-Templum-Ref-Apply") || "").trim();
  if (!expected || got !== expected) return corsJson({ ok: false, error: "unauthorized" }, 401);

  let body = {};
  try { body = await request.json(); } catch (_) { body = {}; }
  // Mesma defesa do whatsapp-ref-apply: lead_id na query sobrevive se o body vier literal.
  const leadId = extractLeadIdFromWebhook(body, request.url);
  if (!leadId) return corsJson({ ok: false, error: "lead_id" }, 400);

  try {
    const result = await applyMetaNativesToLead(env, leadId);
    if (!result.ok) return corsJson(result, 502);
    return corsJson(result);
  } catch (e) {
    console.error("[meta-natives-apply]", e && e.message);
    return corsJson({ ok: false, error: "fetch_failed" }, 502);
  }
}

function sanitizarTurnstileStatus(value) {
  const raw = String(value || "").trim().toLowerCase();
  if (/^[a-z0-9_]{1,40}$/.test(raw) && raw !== "ok") return raw;
  return "ausente";
}

function turnstileFalhaTecnica(status) {
  return status === "timeout" || status === "script" || status === "rede" || status === "ausente"
    || status === "falhou"
    || status === "erro_110200" || status === "erro_200100";
}

function turnstileRecusa(status) {
  if (turnstileFalhaTecnica(status)) return false;
  return !!status && status !== "ok";
}

function marcarLeadNaoVerificado(lead, status) {
  lead.turnstile_status = status;
  lead.turnstile_nao_verificado = true;
  const marca = "[nao_verificado:" + status + "]";
  if (String(lead.mensagem || "").indexOf(marca) !== 0) {
    lead.mensagem = marca + (lead.mensagem ? "\n" + lead.mensagem : "");
  }
}

async function leadDentroDoLimite(request) {
  const ip = request.headers.get("cf-connecting-ip") || "";
  if (!ip) return true;
  const cache = globalThis.caches && caches.default;
  if (!cache) return true;
  const req = new Request("https://templum.com.br/api/lead-rate/" + encodeURIComponent(ip));
  try {
    const hit = await cache.match(req);
    const count = hit ? Number(await hit.text()) || 0 : 0;
    // 20/h por IP: Ads em NAT compartilhado estourava 5/h e o form ainda
    // redirecionava (ok falso). Testes internos também batiam no teto.
    if (count >= 20) return false;
    await cache.put(req, new Response(String(count + 1), {
      headers: { "cache-control": "public, max-age=3600" },
    }));
    return true;
  } catch (e) {
    console.error("[lead:rate]", e && e.message);
    return true;
  }
}

/**
 * Fingerprint de scanner (qa-arx-*) e domínios RFC de documentação.
 * Lead real não usa isso. Não altera Turnstile.
 */
export function emailLeadBloqueado(email) {
  const e = String(email || "").trim().toLowerCase();
  const at = e.lastIndexOf("@");
  if (at < 1) return false;
  const local = e.slice(0, at);
  const domain = e.slice(at + 1);
  if (local.startsWith("qa-arx-")) return true;
  if (
    domain === "example.com" ||
    domain === "example.org" ||
    domain === "example.net" ||
    domain.startsWith("example.com") ||
    domain.startsWith("example.org") ||
    domain.startsWith("example.net")
  ) {
    return true;
  }
  // Payloads colados no e-mail (SQLi / cmdi).
  if (/['"`;\\]|pg_sleep|\|\||\$\(/.test(e)) return true;
  return false;
}

/** Payloads clássicos de probe. Nomes/empresas reais não batem nisso. */
const LEAD_PROBE_RE = /(?:'\s*or\s*'|'\s*=\s*'|\{\{[\s\S]*\}\}|pg_sleep|\$\(\s*sleep|;\s*sleep\b|\|\||union\s+select|<\s*script\b)/i;

/**
 * Varre campos livres do POST. Só rejeita assinatura óbvia de scanner.
 */
export function leadCamposComProbe(body) {
  const parts = [
    body && body.nome,
    body && body.empresa,
    body && body.company_name,
    body && body.company,
    body && body.telefone,
    body && body.mensagem,
    body && body.pagina,
    body && body.cargo,
    body && body.utm_source,
    body && body.utm_medium,
    body && body.utm_campaign,
    body && body.utm_term,
    body && body.utm_content,
  ];
  const blob = parts.map((v) => String(v || "")).join("\n");
  return LEAD_PROBE_RE.test(blob);
}

export async function handleLead(request, env, ctx) {
  let body = {};
  try { body = await request.json(); } catch (_) { return corsJson({ ok: false, error: "invalid_json" }, 400); }

  if (!(await leadDentroDoLimite(request))) {
    return corsJson({ ok: false, error: "rate_limit" }, 429);
  }
  if (String(body.website || "").trim()) {
    return corsJson({ ok: false, error: "honeypot" }, 400);
  }

  const turnstile = await verifyTurnstile(body.turnstile_token, request, env);
  let naoVerificado = false;
  let turnstileStatus = "ok";
  if (!turnstile.ok) {
    if (String(env.TURNSTILE_ESTRITO || "") === "1") {
      return corsJson({ ok: false, error: "turnstile" }, 400);
    }
    turnstileStatus = sanitizarTurnstileStatus(body.turnstile_status);
    if (turnstileRecusa(turnstileStatus)) {
      return corsJson({ ok: false, error: "turnstile" }, 400);
    }
    const idade = Number(body.form_age_ms);
    if (!Number.isFinite(idade) || idade < 3000) {
      return corsJson({ ok: false, error: "too_fast" }, 400);
    }
    naoVerificado = true;
  }

  const email = (body.email || "").trim().toLowerCase();
  if (!email || !email.includes("@")) return corsJson({ ok: false, error: "invalid_email" }, 422);
  // Scanner/lixo (ex.: qa-arx-*@example.com + SQLi/SSTI nos campos).
  // Lead real não é impactado: padrões abaixo não aparecem em formulário legítimo.
  if (emailLeadBloqueado(email) || leadCamposComProbe(body)) {
    return corsJson({ ok: false, error: "invalid_email" }, 422);
  }

  const iscaSlug = iscaSlugFrom(body);
  const lead = {
    nome: body.nome || "",
    email,
    telefone: body.telefone || "",
    empresa: body.empresa || "",
    norma: body.norma || "",
    cargo: body.cargo || "",
    urgencia: body.urgencia || "",
    funcionarios: body.funcionarios || "",
    faturamento: body.faturamento || "",
    segmento: body.segmento || "",
    mensagem: body.mensagem || "",
    // "Maior desafio da empresa hoje" — select das LPs (ex.: /planejamento-estrategico-2027).
    // Separado de `mensagem` (texto livre) para virar campo próprio no Supabase e no CRM.
    desafio: body.desafio || "",
    desafio_codigo: ["ALINHAR", "MEDIR", "ENGAJAR", "VALOR_GESTAO", "CERTIFICACAO", "OUTRO"].includes(String(body.desafio_codigo || "").trim())
      ? String(body.desafio_codigo).trim()
      : "",
    status_pagamento: body.status_pagamento || "",
    evento: body.evento || "lead",
    pagina: body.pagina || "",
    isca: iscaSlug,
    session_id: body.session_id || "",
    utm_source: body.utm_source || "",
    utm_medium: body.utm_medium || "",
    utm_campaign: body.utm_campaign || "",
    utm_term: body.utm_term || "",
    utm_content: body.utm_content || "",
    utm_id: body.utm_id || "",
    ad_id: body.ad_id || body.adid || "",
    gclid: body.gclid || "",
    fbclid: body.fbclid || "",
    gbraid: body.gbraid || "",
    wbraid: body.wbraid || "",
    gad_source: body.gad_source || "",
    gad_campaignid: body.gad_campaignid || "",
    msclkid: body.msclkid || "",
    ttclid: body.ttclid || "",
    utm_source_ft: body.utm_source_ft || "",
    utm_medium_ft: body.utm_medium_ft || "",
    utm_campaign_ft: body.utm_campaign_ft || "",
    utm_term_ft: body.utm_term_ft || "",
    utm_content_ft: body.utm_content_ft || "",
    fbp: body.fbp || "",
    fbc: body.fbc || "",
    landing: body.landing || "",
    // Meta: id compartilhado com o Lead do navegador (dedup) e content_name
    // igual ao do pixel — sem ele, custom conversion filtrada por content_name
    // não casava com os eventos server-side.
    meta_event_id: body.meta_event_id || "",
    meta_content_name: body.meta_content_name || "",
    // Mesmo id do Lead da Meta e do transaction_id do Google Ads.
    lead_event_id: String(body.lead_event_id || body.meta_event_id || "").slice(0, 80),
  };
  Object.assign(lead, camposH1(body));
  const origemClique = ["url", "guardado", "cookie_google"].includes(String(body.origem_clique || ""))
    ? String(body.origem_clique)
    : "";
  lead.origem_clique = origemClique;
  const cliqueTeste = [lead.gclid, lead.gbraid, lead.wbraid].some((v) => /teste|test/i.test(String(v || "")));
  lead.modo_teste = body.modo_teste === true || body.modo_teste === "true" || cliqueTeste;
  if (lead.desafio_codigo && String(lead.mensagem || "").indexOf(lead.desafio_codigo) === -1) {
    lead.mensagem = (lead.mensagem ? lead.mensagem + " " : "") + "Código do desafio: " + lead.desafio_codigo + ".";
  }

  if (lead.evento === "nova-era-certificacao-iso" || lead.evento === REPLAY_NE_EVENT) {
    const d = brMobileDigits(lead.telefone);
    if (!isBrWhatsappMobile(d)) {
      return corsJson({ ok: false, error: "invalid_phone" }, 422);
    }
    lead.telefone = formatBrWhatsappMask(d);
  }

  applyMqlLpAttribution(lead);
  applySegmentLpUtmDefaults(lead, body);
  applyLeadPaginaTracking(lead, body, request);
  applyBlogLeadAttribution(lead, body);
  // Tira UTM herdada de outra página antes de preencher a campanha desta LP.
  applyConsultoriaLpCampaign(lead, body);
  applyAdsLandingUtm(lead, body);
  applyPaidClickUtm(lead);
  applyOrganicLeadAttribution(lead, body);
  if (naoVerificado) marcarLeadNaoVerificado(lead, turnstileStatus);

  const isIsca =
    lead.evento === "isca" ||
    lead.evento === "isca-resultado" ||
    /^\/presentes\//.test(lead.pagina);
  if (isIsca && !lead.norma) lead.norma = iscaNormaFromSlug(lead.isca || lead.pagina);
  if (isIsca && !lead.evento.startsWith("isca")) lead.evento = "isca";

  // Inscrição em evento NÃO vai ao INBOUND (em agosto/2026 as 59 da
  // LP PE2027 inflaram perda). Webinar 9001 e isca digital vão ao funil MQL (nutrição).
  const isInscricaoEvento =
    lead.evento.startsWith("webinar") ||
    lead.evento.startsWith("webserie") ||
    lead.evento === "planejamento-estrategico-2027" ||
    lead.evento === REPLAY_NE_EVENT ||
    MQL_CAMPAIGN_SLUG_SET.has(lead.evento) ||
    isIsca;

  // Estratégia: salva no Supabase primeiro (aguarda, max 3s) e responde ao browser.
  // Mailchimp + Templum OS (INBOUND) + Meta CAPI rodam em background via ctx.waitUntil.
  const supabase = await timed(saveToSupabase(lead, env), 3000);

  const isResultado = lead.evento === "isca-resultado";
  const isReplay = lead.evento === REPLAY_NE_EVENT;
  const testeH1 = leadEhTesteH1(lead);
  const bgTasks = [];
  const contatoDiag = String(body.contato || "").trim().toLowerCase();
  const diagEscolha = lead.evento === DIAG_9001_CAMPANHA && (contatoDiag === "sim" || contatoDiag === "nao");
  const diagCadastro = lead.evento === DIAG_9001_CAMPANHA && !diagEscolha;

  // O sim/não atualiza o mesmo card. Nutrição e ManyChat não repetem.
  // Lead da Meta no diagnóstico campanha: só no "sim" qualificado (mesmo ICP do INBOUND).
  const diagMetaLead =
    diagEscolha &&
    contatoDiag === "sim" &&
    !lead.turnstile_nao_verificado &&
    diagQualificaInbound(lead);
  if (!testeH1 && !isResultado && !isReplay && !diagEscolha) {
    bgTasks.push(["mailchimp", saveToMailchimp(lead, env)]);
    if (!lead.turnstile_nao_verificado && !diagCadastro) bgTasks.push(["meta", sendMetaLead(lead, env, request)]);
    bgTasks.push(["manychat", saveToManyChat(lead, env)]);
  }
  const isCursoAluno =
    lead.evento === "curso-entendimento-iso-9001-2026" ||
    String(lead.evento || "").startsWith("curso-");

  if (testeH1) {
    console.log("[lead:h1-teste]", lead.experimento_id || "", lead.lp_id || "", lead.variante_h1 || "");
  } else if (isReplay) {
    bgTasks.push(["replay", saveReplayCadastro(lead, env)]);
  } else if (isCursoAluno) {
    bgTasks.push(["orbit", saveToOrbit(lead, env, {
      pipeline_id: ORBIT_ATIVACAO_PIPELINE_ID,
      stage_id: ORBIT_ATIVACAO_STAGE_IGNICAO,
    })]);
  } else if (diagEscolha) {
    // Sim + fat ≥ R$ 100 mil + >10 colaboradores → INBOUND. Demais ficam no MQL.
    bgTasks.push(["diag-contato", routeDiagnosticoContato(lead, env, contatoDiag === "sim")]);
    if (diagMetaLead) {
      bgTasks.push(["meta", sendMetaLead(lead, env, request)]);
    }
  } else if (diagCadastro) {
    // Card criado antes da resposta HTTP, para o sim achar o mesmo lead.
  } else if (isFaturamentoMql(lead)) {
    // Até R$ 100 mil nestas LPs não entra no INBOUND. Vai ao funil MQL.
    bgTasks.push(["mql", saveToMqlPorFaturamento(lead, env)]);
  } else if (!isInscricaoEvento) {
    // CRM comercial: funil INBOUND. Aguarda até 8s (como o diagnóstico MQL):
    // só waitUntil deixava falha do Orbit invisível e card sumia (LPs /ab*).
    const orbitP = saveToOrbit(lead, env);
    bgTasks.push(["orbit", orbitP]);
  } else if (lead.evento.startsWith("webinar")) {
    bgTasks.push(["mql", saveToMqlWebinar(lead, env)]);
  } else if (ORBIT_MQL_INSCRICAO[lead.evento]) {
    bgTasks.push(["mql", saveToMqlInscricao(lead, env)]);
  } else if (isIsca) {
    bgTasks.push(["mql", saveToMqlIsca(lead, env)]);
  }

  // Loga falhas (ok:false ou exceção) de cada tarefa em background — sem isso,
  // erros ficam completamente invisíveis (ctx.waitUntil não expõe o resultado).
  if (diagCadastro) {
    const criar = saveToMqlInscricao(lead, env);
    ctx.waitUntil(criar.then((r) => {
      if (r && r.ok === false) console.error("[lead:diag-mql]", JSON.stringify(r));
    }).catch((e) => console.error("[lead:diag-mql] exception", e && e.message)));
    const crm = await timed(criar, 8000);
    if (crm && crm.ok === false) console.error("[lead:diag-mql]", JSON.stringify(crm));
  }

  let orbitResult = null;
  const orbitTask = bgTasks.find((t) => t[0] === "orbit");
  if (orbitTask) {
    orbitResult = await timed(orbitTask[1], 8000);
    if (orbitResult && orbitResult.timeout) {
      console.error("[lead:orbit] timeout; waitUntil segue tentando");
      orbitResult = { ok: false, error: "timeout" };
    } else if (orbitResult && orbitResult.ok === false) {
      console.error("[lead:orbit]", JSON.stringify(orbitResult));
    }
  }
  const mqlTask = bgTasks.find((t) => t[0] === "mql");
  if (mqlTask) {
    const mqlResult = await timed(mqlTask[1], 8000);
    if (mqlResult && mqlResult.timeout) {
      console.error("[lead:mql] timeout; waitUntil segue tentando");
    } else if (mqlResult && mqlResult.ok === false) {
      console.error("[lead:mql]", JSON.stringify(mqlResult));
    }
  }

  ctx.waitUntil(Promise.all(bgTasks.map(([name, task]) =>
    task
      .then((r) => { if (r && r.ok === false) console.error(`[lead:${name}]`, JSON.stringify(r)); })
      .catch((e) => console.error(`[lead:${name}] exception`, e && e.message))
  )));

  // A resposta segue ok:true mesmo se o Supabase falhar — o lead ainda foi para
  // Mailchimp/ManyChat/Meta (e CRM, quando não é evento), então não faz sentido
  // mostrar erro para o visitante. Mas GRITA no log: foi exatamente esse
  // ok:true silencioso que deixou a falha de 01/09 passar 7 dias sem ninguém ver.
  if (supabase && supabase.ok === false) {
    console.error("[lead:supabase] INSERT FALHOU", JSON.stringify(supabase));
  }

  return corsJson({
    ok: true,
    supabase,
    orbit: orbitResult
      ? { ok: orbitResult.ok === true, lead_id: orbitResult.lead_id || null, error: orbitResult.error || orbitResult.reason || null }
      : undefined,
    turnstile: lead.turnstile_nao_verificado ? "nao_verificado" : "ok",
    // LP do diagnóstico campanha: fbq Lead só quando o CAPI também dispara (ICP → INBOUND).
    fire_meta_lead: diagMetaLead === true ? true : undefined,
  });
}

// ---- 1) Supabase -------------------------------------------------------
async function saveToSupabase(lead, env) {
  const sbUrl = env.SUPABASE_URL || "https://yfpdrckyuxltvznqfqgh.supabase.co";
  // SERVICE_KEY, não ANON_KEY: o insert acontece só aqui dentro do Worker, e em
  // 01/09 o papel `anon` perdeu o GRANT INSERT em site_leads (a policy de RLS
  // "insert livre" continuou lá, mas policy não substitui grant). Resultado: de
  // 01/09 a 08/09 todo POST /api/lead falhou com 42501 e nenhum lead foi gravado.
  const sbKey = env.SUPABASE_SERVICE_KEY || env.SUPABASE_ANON_KEY;
  if (!sbKey) return { ok: false, reason: "not_configured" };

  try {
    // status_pagamento só é enviado quando o form o preenche (produtos pagos) — assim
    // um site_leads sem a coluna ainda (migração não rodada) não quebra os outros leads.
    const payload = {
      nome: lead.nome, email: lead.email, telefone: lead.telefone,
      empresa: lead.empresa, norma: lead.norma, cargo: lead.cargo,
      funcionarios: lead.funcionarios, urgencia: lead.urgencia,
      faturamento: lead.faturamento,
      mensagem: lead.mensagem, desafio: lead.desafio,
      evento: lead.evento, pagina: lead.pagina,
      utm_source: lead.utm_source, utm_medium: lead.utm_medium,
      utm_campaign: lead.utm_campaign, utm_content: lead.utm_content,
      utm_source_ft: lead.utm_source_ft, utm_medium_ft: lead.utm_medium_ft,
      utm_campaign_ft: lead.utm_campaign_ft,
      gclid: lead.gclid, fbclid: lead.fbclid,
      gbraid: lead.gbraid, wbraid: lead.wbraid,
    };
    if (lead.lead_event_id) payload.lead_event_id = lead.lead_event_id;
    if (lead.origem_clique) payload.origem_clique = lead.origem_clique;
    if (lead.modo_teste) payload.modo_teste = true;
    if (lead.status_pagamento) payload.status_pagamento = lead.status_pagamento;
    if (lead.experimento_id) {
      payload.experimento_id = lead.experimento_id;
      payload.lp_id = lead.lp_id || "";
      if (lead.variante_h1) payload.variante_h1 = lead.variante_h1;
      if (lead.angulo) payload.angulo = lead.angulo;
      if (lead.variante_exposta) payload.variante_exposta = lead.variante_exposta;
      if (lead.angulo_exposto) payload.angulo_exposto = lead.angulo_exposto;
      if (lead.modo_teste) payload.modo_teste = true;
      if (lead.visitante_id) payload.visitante_id = lead.visitante_id;
      if (lead.sessao_id) payload.sessao_id = lead.sessao_id;
      if (lead.persistencia) payload.persistencia = lead.persistencia;
      if (lead.estado) payload.estado = lead.estado;
    }

    const r = await fetch(`${sbUrl}/rest/v1/site_leads`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "apikey": sbKey,
        "authorization": "Bearer " + sbKey,
        "prefer": "return=minimal",
      },
      body: JSON.stringify(payload),
    });
    if (r.ok) {
      // Cancela o corpo para a resposta do formulário não esperar a conexão fechar.
      try { if (r.body) await r.body.cancel(); } catch (_) {}
      return { ok: true };
    }
    const e = await r.text().catch(() => "");
    return { ok: false, error: e.slice(0, 120) };
  } catch (e) {
    return { ok: false, error: "fetch_failed" };
  }
}

// ---- 2) Mailchimp -------------------------------------------------------
async function saveToMailchimp(lead, env) {
  if (!env.MAILCHIMP_API_KEY || !env.MAILCHIMP_LIST_ID) return { ok: false, reason: "not_configured" };
  const dc = env.MAILCHIMP_API_KEY.split("-")[1];
  if (!dc) return { ok: false, reason: "invalid_key" };

  const auth = "Basic " + btoa("anystring:" + env.MAILCHIMP_API_KEY);
  const mcBase = `https://${dc}.api.mailchimp.com/3.0/lists/${env.MAILCHIMP_LIST_ID}`;
  const hash = md5hex(lead.email);
  const mcTags = [
    env.MAILCHIMP_TAG || "site-templum",
    ...(lead.evento && lead.evento !== "lead" ? [lead.evento] : []),
  ];
  // Agregado da série da ISO 9001: até aqui só existia a tag da data
  // (webinar-gestao-treinamentos-0909 etc.), sem nada que juntasse a série
  // inteira — o mesmo problema que o webserie_ISO9001 resolve no ManyChat.
  // O Mailchimp casa tag por NOME: se o segmento "Webserie" já existir na
  // audiência, o lead entra nele; se não, é criado no primeiro lead.
  if (lead.evento.startsWith("webinar") || lead.evento.startsWith("webserie")) {
    mcTags.push("Webserie");
  }
  mcTags.push(...nutricaoTagsForMqlCampaign(lead.evento, "mailchimp"));

  try {
    const r = await fetch(`${mcBase}/members`, {
      method: "POST",
      headers: { "content-type": "application/json", authorization: auth },
      body: JSON.stringify({
        email_address: lead.email,
        status: "subscribed",
        merge_fields: {
          FNAME: lead.nome, PHONE: lead.telefone, COMPANY: lead.empresa,
          NORMA: lead.norma, CARGO: lead.cargo, URGENCIA: lead.urgencia,
          FUNCIONARI: lead.funcionarios, MENSAGEM: mensagemPublica(lead) || lead.desafio,
          ORIGEM: lead.pagina || lead.evento || "site",
          LT_SOURCE: lead.utm_source,    LT_MEDIUM: lead.utm_medium,
          LT_CAMP: lead.utm_campaign,    LT_CONTENT: lead.utm_content,
          LT_TERM: lead.utm_term,
          FT_SOURCE: lead.utm_source_ft, FT_MEDIUM: lead.utm_medium_ft,
          FT_CAMP: lead.utm_campaign_ft, FT_CONTENT: lead.utm_content_ft,
          FT_TERM: lead.utm_term_ft,
        },
        tags: mcTags,
      }),
    });
    if (r.ok) return { ok: true };

    const e = await r.json().catch(() => ({}));
    if (e && e.title === "Member Exists") {
      // Contato já existe → atualiza dados + adiciona tag (dispara automações).
      await Promise.all([
        fetch(`${mcBase}/members/${hash}`, {
          method: "PUT",
          headers: { "content-type": "application/json", authorization: auth },
          body: JSON.stringify({
            email_address: lead.email, status_if_new: "subscribed",
            merge_fields: {
              FNAME: lead.nome, PHONE: lead.telefone, COMPANY: lead.empresa,
              NORMA: lead.norma, CARGO: lead.cargo, URGENCIA: lead.urgencia,
              FUNCIONARI: lead.funcionarios, MENSAGEM: mensagemPublica(lead) || lead.desafio,
              ORIGEM: lead.pagina || lead.evento || "site",
              LT_SOURCE: lead.utm_source,    LT_MEDIUM: lead.utm_medium,
              LT_CAMP: lead.utm_campaign,    LT_CONTENT: lead.utm_content,
              LT_TERM: lead.utm_term,
              FT_SOURCE: lead.utm_source_ft, FT_MEDIUM: lead.utm_medium_ft,
              FT_CAMP: lead.utm_campaign_ft, FT_CONTENT: lead.utm_content_ft,
              FT_TERM: lead.utm_term_ft,
            },
          }),
        }).catch(() => null),
        fetch(`${mcBase}/members/${hash}/tags`, {
          method: "POST",
          headers: { "content-type": "application/json", authorization: auth },
          body: JSON.stringify({ tags: mcTags.map(name => ({ name, status: "active" })) }),
        }).catch(() => null),
      ]);
      return { ok: true, existing: true };
    }
    return { ok: false, error: e.title || "mailchimp_error" };
  } catch (e) {
    return { ok: false, error: "fetch_failed" };
  }
}

// ---- 3) Pipedrive -------------------------------------------------------
// /api/lead não chama mais isto. Lead comercial vai ao Templum OS (INBOUND).
// A função fica só como histórico; a tela interna /leads ainda consulta o Pipedrive
// por GET /api/pipedrive e POST /api/pipedrive-batch (leitura, não cria negócio).
// Pipeline antigo: INBOUND (id=1) → Stage NOVO LEAD (id=218)
const PD_BASE = "https://api.pipedrive.com/v1";
const PD_PIPELINE = 1;
const PD_STAGE = 218;
// Chaves dos campos customizados (obtidas via /v1/dealFields)
const PD_FIELDS = {
  utm_source:      "92f5fbfb2cfdcbe4d46a72b5acf06ca15f29ac14",
  utm_medium:      "15bdeb9558dc89ed77d92cbfa0d04a4ee26d4d1f",
  utm_campaign:    "6b578f95362c28ee95473982525671ff43435b38",
  utm_term:        "5c22fd65ac5f7dbfbef6c07347fde9154bcdc385",
  utm_content:     "921482eae8dae5a8b2c830100038a17801df8b45",
  utm_source_ft:   "06754c74401e609e506d01d3a928f8d3025ad43e",
  utm_medium_ft:   "a335961b5cded844362e09480b5ca68048e33404",
  utm_campaign_ft: "6bc82d18de3ae4574c4f8b8185a1dfa7e43cd5d0",
  utm_term_ft:     "3ba67d7950d346b4b6dd0d4bbb8974a007a53aee",
  utm_content_ft:  "ba178b2651759509012cfad3beac506f51d12a27",
  norma:           "88b449e175d73d74792f6f1b54f7724c5d4ae2c9",
  cargo:           "def95ff43857bf5b0306029dde8531907148a09e",
  urgencia:        "16c22c632d4aed9dfce0949287ac750729765ab1",
  funcionarios:    "fbf8ddfc6cdea3ac8571999d49d507fd40575c74",
  necessidade:     "1ad267ed98d0ae5286cb5f0189186ecb5d41f865",
  pagina:          "79a54756633069b9f0a508f6869780c6c2b52be2",
  gclid:           "9aeff85ea6f6fe1bedbe6e67cfd5eb612a7257ab",
  fbclid:          "143f49947826ce1d1b3e995baa842e96de518e74",
  fbp:             "87df328012b737dcd7cb6c95c3e5284f23e20748",
  fbc:             "63a82ccf1e419bdf8aef5680c70e074104dafb0e",
  gad_source:      "16cadd6acb21432129c344bfc2b4f34dbd7deec9",
  gad_campaignid:  "9a4fcacaff9851ca9ccf83980210b1644a0d1e04",
  session_id:      "43091e3081136004843998d26c80abe6a7cb78b0",
};
// Campos customizados da Organização (obtidas via /v1/organizationFields) — escopo separado do deal.
const PD_ORG_FIELDS = {
  faturamento: "d05e9330fb1c1e577799c536f41d800627fbc917",
};

async function saveToPipedrive(lead, env) {
  const token = env.PIPEDRIVE_API_TOKEN;
  if (!token) return { ok: false, reason: "not_configured" };

  try {
    // 1) Organização (empresa)
    let org_id = null;
    if (lead.empresa) {
      const orgBody = { name: lead.empresa };
      for (const [field, key] of Object.entries(PD_ORG_FIELDS)) {
        const val = lead[field];
        if (val) orgBody[key] = val;
      }

      let r = await fetch(`${PD_BASE}/organizations?api_token=${token}`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(orgBody),
      }).catch(() => null);

      // Fallback: se falhou (ex.: key de campo customizado inválida), tenta de
      // novo só com o nome — não perder a organização por causa de 1 campo.
      if (!r || !r.ok) {
        r = await fetch(`${PD_BASE}/organizations?api_token=${token}`, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ name: lead.empresa }),
        }).catch(() => null);
      }

      if (r && r.ok) {
        const d = await r.json().catch(() => ({}));
        org_id = d.data?.id || null;
      }
    }

    // 2) Pessoa
    const personBody = {
      name: lead.nome || lead.email,
      email: [{ value: lead.email, primary: true, label: "work" }],
    };
    if (lead.telefone) personBody.phone = [{ value: lead.telefone, primary: true, label: "work" }];
    if (org_id) personBody.org_id = org_id;

    const rp = await fetch(`${PD_BASE}/persons?api_token=${token}`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(personBody),
    }).catch(() => null);

    let person_id = null;
    if (rp && rp.ok) {
      const d = await rp.json().catch(() => ({}));
      person_id = d.data?.id || null;
    }

    // 3) Deal
    const title = [lead.empresa || lead.nome || lead.email, lead.norma].filter(Boolean).join(" - ");
    const dealBody = { title, pipeline_id: PD_PIPELINE, stage_id: PD_STAGE };
    if (person_id) dealBody.person_id = person_id;
    if (org_id) dealBody.org_id = org_id;

    // Campos customizados — só preenche se tiver valor
    for (const [field, key] of Object.entries(PD_FIELDS)) {
      const val = lead[field] || (field === "necessidade" ? (lead.mensagem || lead.desafio) : "");
      if (val) dealBody[key] = val;
    }

    let rd = await fetch(`${PD_BASE}/deals?api_token=${token}`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(dealBody),
    }).catch(() => null);

    if (rd && rd.ok) {
      const d = await rd.json().catch(() => ({}));
      return { ok: true, deal_id: d.data?.id };
    }

    // Fallback: se falhou (ex.: key de campo customizado inválida), tenta de
    // novo só com os campos essenciais — não perder o deal por causa de 1 campo.
    const basicBody = { title, pipeline_id: PD_PIPELINE, stage_id: PD_STAGE };
    if (person_id) basicBody.person_id = person_id;
    if (org_id) basicBody.org_id = org_id;
    rd = await fetch(`${PD_BASE}/deals?api_token=${token}`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(basicBody),
    }).catch(() => null);

    if (rd && rd.ok) {
      const d = await rd.json().catch(() => ({}));
      return { ok: true, deal_id: d.data?.id, fields_dropped: true };
    }
    const e = rd ? await rd.text().catch(() => "") : "fetch_failed";
    return { ok: false, error: String(e).slice(0, 140) };

  } catch (e) {
    return { ok: false, error: "fetch_failed" };
  }
}

// ---- 3b) CRM Orbit ---------------------------------------------------------
// Pipeline INBOUND ("Importado do Pipedrive") → Stage NOVO LEAD
const ORBIT_BASE = "https://cvanwvoddchatcdstwry.supabase.co/functions/v1/crm-api-v1/v1";
const FLUXOS_WEBHOOK_INBOUND_BASE =
  "https://cvanwvoddchatcdstwry.supabase.co/functions/v1/fluxos-webhook-inbound";
const ORBIT_PIPELINE_ID = "346d6495-1a81-4776-b3d4-bf86d0edf3b4";
const BN_PIPELINE_ID = "a0a55cc5-0e35-4405-a7f3-526210849de9";
const BN_STAGE_ESPERA = "4ad58c4e-9c1d-42e4-8230-e71a879b020e";
const BN_STAGE_GANHO = "22ca3031-b1f7-4757-adfb-f5797b0aec3c";
const BN_STAGE_PERDIDO = "497ac549-d8cb-4e0f-94ed-3c23c2791e44";
const BN_TAG_INTERESSE = "BN26_LP_INTERESSE";
const BN_NOTA_MARCA = "Interesse na LP Black November";
const BN_TAG_PROPOSTA = "BN26_PEDIU_PROPOSTA";
const BN_NOTA_PROPOSTA = "Pediu proposta na LP Black Friday";
const BN_CERT_CONSULTA = ["Outro certificado"];
const BN_CERTIFICADOS = ["ISO 9001", "ISO 27001", "ISO 14001", "ISO 45001", "ISO 37001", "ISO 42001", "SASSMAQ", "FSSC 22000", "SGI", "PBQP-H"].concat(BN_CERT_CONSULTA);
const ORBIT_STAGE_ID = "8d480f12-283d-4d2b-b839-2934b73adf4a";
const DIAG_9001_CAMPANHA = "diagnostico-iso-9001-campanha";
const ORBIT_ATIVACAO_PIPELINE_ID = "39587fe2-8d8a-4c54-b505-fb67d9f04b10";
const ORBIT_ATIVACAO_STAGE_IGNICAO = "1fec2ce2-2a71-47ce-8717-ea9746e98ecd";
const ORBIT_TAG_PARCERIA_LSC = "Parceria LSC One";
const ORBIT_MQL_PIPELINE_ID = "519a684f-c522-4aeb-b14d-371986de41c6";
const ORBIT_MQL_STAGE_NOVO = "034f7c0f-6668-4d08-a053-061bb1ae050e";
const ORBIT_LIVES_PIPELINE_ID = "9638c34e-def9-40b6-bb6a-b80210960f70";
const ORBIT_LIVES_STAGE_NOVO_INSCRITO = "fa3c2273-29c8-4df4-bdb1-2f6a993c059f";
const ORBIT_TESTE_IGOR_PIPELINE_ID = "81be2a19-2253-486a-8771-3ec19e499487";
const ORBIT_TESTE_IGOR_STAGE_NOVO = "20a40448-b874-4f60-b5f6-00e400e08687";
const LP_ISO9001_V2_PATH = "/consultoria/iso-9001-lp-v2/";
/** Cadastro comercial: Worker grava SDR_HORARIO_COMERCIAL ou SDR_FORA_HORARIO; o fluxo INBOUND dispara o WhatsApp da Norma. */
const SITE_SDR_BW_EXTRA = new Set([
  "/contato/",
  "/iso-9001-campinas/",
  "/iso-9001-advocacia/",
  "/iso-9001-advocacia-v2/",
  "/diagnostico-de-gestao/",
  "/gestao-empresarial-lp/",
  "/lp/templum-os/",
  "/lp/financiamento-caixa/",
  "/lp/iso-9001-mobile/",
  "/consultoria/sassmaq-4-0/",
  "/ferramentas/diagnostico-pbqp-h/",
  "/ferramentas/diagnostico-iso-9001/",
]);
const REPLAY_NE_EVENT = "nova-era-certificacao-iso-replay";
const REPLAY_NE_TAG = "L2010_REPLAY_CADASTRO";
const REPLAY_NE_MATERIAL = "/assets/nova-era-iso/material-de-apoio-nova-era.html";
const ORBIT_MQL_STAGE_INCONSCIENTE = "68179273-9dc5-4daa-acca-b52e24f262ca";
const ORBIT_MQL_STAGE_CONSCIENTE_PROBLEMA = "122cd261-a6b9-42be-a498-655e4c6346c1";
const ORBIT_MQL_STAGE_DESCARTADO = "00f86530-e014-4a6f-8888-a075f733a295";
const WEBINAR_MQL_TAG_SERIE = "webinar 9001:2026";
const WEBINAR_MQL_SOURCE = "Webinar ISO 9001";

function mqlCampaignBySlug(slug) {
  return mqlCampaignsConfig.campaigns.find((c) => c.slug === slug);
}

/** LPs de segmento (evento "lead"): last-touch da página quando a URL não trouxe UTMs. */
const SEGMENT_LP_UTM_DEFAULTS = {
  "/iso-9001-advocacia-v2/": {
    utm_source: "site",
    utm_medium: "lp",
    utm_campaign: "iso-9001-advocacia-v2",
  },
};

function normLpPath(p) {
  const s = String(p || "").trim();
  if (!s) return "";
  return s.endsWith("/") ? s : s + "/";
}

/** LP de consultoria (-lp, -lp-v2, -lp-v3): UTMs e clique só entram se vieram nesta URL. A página fica em lead.pagina. */
function applyConsultoriaLpCampaign(lead, body) {
  if (String(lead.evento || "") !== "lead") return;
  const path = normLpPath(pathOnly(lead.pagina)).toLowerCase();
  if (!/^\/consultoria\/[^/]+-lp(-v\d+)?\/$/.test(path)) return;
  const origem = String((body && body.origem_clique) || "");
  const cliqueGuardado = origem === "guardado" || origem === "cookie_google";
  if (cliqueGuardado) return;
  const fromUrl = body && body.utm_from_url === true;
  const clickFromUrl = body && body.click_from_url === true;
  for (const k of ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"]) {
    const v = fromUrl ? String(body[k] || "").trim() : "";
    lead[k] = v.slice(0, 180);
  }
  if (!clickFromUrl) {
    for (const k of ["gclid", "gbraid", "wbraid", "fbclid", "gad_source", "gad_campaignid", "msclkid", "ttclid"]) {
      lead[k] = "";
    }
  }
}

/** /consultoria/iso-27001/ e /consultoria/pbqp-h/: clique do Google sem UTM nesta URL não herda campanha de e-mail. */
function applyAdsLandingUtm(lead, body) {
  if (String(lead.evento || "") !== "lead") return;
  const path = normLpPath(pathOnly(lead.pagina)).toLowerCase();
  const campaign = path === "/consultoria/iso-27001/" ? "iso-27001" : path === "/consultoria/pbqp-h/" ? "pbqp-h" : "";
  if (!campaign) return;
  if (body && body.utm_from_url === true) return;
  if (!(lead.gclid || lead.gbraid || lead.wbraid)) return;
  lead.utm_source = "google";
  lead.utm_medium = "cpc";
  lead.utm_campaign = campaign;
  lead.utm_term = "";
  lead.utm_content = "";
}

function applySegmentLpUtmDefaults(lead, body) {
  const d = SEGMENT_LP_UTM_DEFAULTS[normLpPath(lead.pagina)];
  if (!d || body?.utm_from_url === true) return lead;
  for (const k of ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"]) {
    if (d[k] != null && String(d[k]).trim() !== "") lead[k] = String(d[k]).trim();
  }
  return lead;
}

/** Na conversão na LP da campanha: preenche só o que veio vazio. Nunca sobrescreve UTM da URL (Meta/Mailchimp). */
function applyMqlLpAttribution(lead) {
  const c = mqlCampaignBySlug(lead.evento);
  if (!c?.lpPath || !c.utmDefaults) return lead;
  const norm = (p) => {
    const s = String(p || "").trim();
    if (!s) return "";
    return s.endsWith("/") ? s : s + "/";
  };
  if (norm(lead.pagina) !== norm(c.lpPath)) return lead;
  const d = c.utmDefaults;
  for (const k of ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"]) {
    const cur = String(lead[k] || "").trim();
    if (cur) continue;
    if (d[k] != null && String(d[k]).trim() !== "") lead[k] = String(d[k]).trim();
  }
  return lead;
}

function nutricaoTagsForMqlCampaign(slug, channel) {
  const c = mqlCampaignBySlug(slug);
  if (!c) return [];
  const key = channel === "mailchimp" ? "mailchimpTags" : "manychatTags";
  if (Array.isArray(c[key]) && c[key].length) return c[key];
  return c.crmTags || [];
}

function buildOrbitMqlInscricao(campaigns) {
  const map = {};
  for (const c of campaigns) {
    const dest = c.crmDest === "lives"
      ? { pipelineId: ORBIT_LIVES_PIPELINE_ID, stageId: ORBIT_LIVES_STAGE_NOVO_INSCRITO }
      : { pipelineId: c.crmPipelineId || ORBIT_MQL_PIPELINE_ID, stageId: c.crmStageId || ORBIT_MQL_STAGE_NOVO };
    map[c.slug] = {
      tags: c.crmTags,
      source: c.crmSource,
      titleStyle: c.titleStyle || "empresa_suffix",
      dedupOpenMql: c.mqlDedupOpenLead !== false,
      pipelineId: dest.pipelineId,
      stageId: dest.stageId,
    };
    if (c.titleSuffix) map[c.slug].titleSuffix = c.titleSuffix;
    if (c.notes) map[c.slug].notes = c.notes;
    if (c.customFields) map[c.slug].customFields = true;
    if (c.zoomWebinarId) {
      map[c.slug].zoomWebinarId = String(c.zoomWebinarId).trim();
      map[c.slug].zoomErrorTag = String(c.zoomErrorTag || ZOOM_ERROR_TAG).trim() || ZOOM_ERROR_TAG;
    }
    const fx = c.fluxos;
    if (fx?.e0InboundPathKey) {
      map[c.slug].e0InboundPathKey = String(fx.e0InboundPathKey).trim();
      if (fx.e0SentTag) map[c.slug].e0SentTag = String(fx.e0SentTag).trim();
    }
    if (fx?.sdrInboundPathKey) {
      map[c.slug].sdrInboundPathKey = String(fx.sdrInboundPathKey).trim();
      if (fx.sdrSentTag) map[c.slug].sdrSentTag = String(fx.sdrSentTag).trim();
    }
  }
  return map;
}

/** Webinar + tag de erro da campanha. MQ26 mantém 85466149265 / MQ26_ZOOM_ERRO sem zoomWebinarId no JSON. */
function resolveZoomLiveCampaign(evento) {
  const slug = String(evento || "").trim();
  if (!slug) return null;
  const cfg = ORBIT_MQL_INSCRICAO[slug];
  if (cfg && cfg.zoomWebinarId) {
    return {
      webinarId: cfg.zoomWebinarId,
      errorTag: cfg.zoomErrorTag || ZOOM_ERROR_TAG,
      isMq26: slug === ZOOM_MQ_EVENT,
    };
  }
  if (slug === ZOOM_MQ_EVENT) {
    return {
      webinarId: ZOOM_WEBINAR_ID,
      errorTag: ZOOM_ERROR_TAG,
      isMq26: true,
    };
  }
  return null;
}

const ORBIT_MQL_INSCRICAO = buildOrbitMqlInscricao(mqlCampaignsConfig.campaigns);
const MQL_CAMPAIGN_SLUG_SET = new Set(mqlCampaignsConfig.campaigns.map((c) => c.slug));
// Etiquetas do CRM por evento da LP (o POST /v1/leads grava `tags` direto no lead,
// então a etiqueta pode ser aplicada no momento da criação — sem chamada extra).
// Vazio por ora: o único evento mapeado aqui era o PE2027, que passou a ser
// tratado como inscrição de evento e não chega mais ao CRM (ver isInscricaoEvento).
const ORBIT_EVENTO_TAGS = {
  "curso-entendimento-iso-9001-2026": ["iso-9001-2026-curso"],
  "curso-entendimento-iso-9001-2026-lista-espera": [
    "lista de espera",
    "iso-9001-2026-curso",
  ],
};
// Campos personalizados do CRM (field_key obtido em CRM → Campos Personalizados)
const ORBIT_FIELDS = {
  norma:        "cf_produto",
  // Label ativo no CRM: "Seu cargo" (cf_seu_cargo). cf_cargo_do_contato era chave fantasma.
  cargo:        "cf_seu_cargo",
  funcionarios: "cf_n_de_funcionarios",
  desafio:      "cf_maior_desafio",
  pagina:       "cf_p_gina_de_convers_o",
  utm_source:   "cf_utm_source",
  utm_medium:   "cf_utm_medium",
  utm_campaign: "cf_utm_campaign",
  utm_term:     "cf_utm_term",
  utm_content:  "cf_utm_content",
  utm_id:       "cf_utm_id",
  link_da_imagem: "cf_link_da_imagem",
  diag_resultado_html: "cf_diag_resultado_html",
};

/** Meta ad id: só dígitos longos (evita slug/nome de criativo em utm_id). */
function metaAdIdCandidate(value) {
  const id = String(value == null ? "" : value).trim();
  if (!/^\d{10,20}$/.test(id)) return "";
  return id;
}

function metaAdIdFromLeadFields(cf, meta) {
  const fromMeta = metaAdIdCandidate(meta && meta.ad_id);
  if (fromMeta) return fromMeta;
  const bag = cf && typeof cf === "object" ? cf : {};
  return (
    metaAdIdCandidate(bag[ORBIT_FIELDS.utm_id]) ||
    metaAdIdCandidate(bag.cf_utm_id) ||
    metaAdIdCandidate(bag.ad_id) ||
    metaAdIdCandidate(bag.cf_ad_id) ||
    ""
  );
}

function adsManagerAdUrl(adId) {
  const id = metaAdIdCandidate(adId);
  if (!id) return "";
  return `https://www.facebook.com/adsmanager/manage/ads?selected_ad_ids=${encodeURIComponent(id)}`;
}

function isAdsManagerLink(url) {
  return /facebook\.com\/adsmanager|adsmanager\.facebook\.com/i.test(String(url || ""));
}

function isDriveCriativoLink(url) {
  return /drive\.google\.com\/(?:file\/d\/|open\?id=)/i.test(String(url || ""));
}

/** Normaliza utm_content para casar com o nome do arquivo no Drive (sem extensão). */
function normalizeUtmContentKey(raw) {
  let s = String(raw == null ? "" : raw).trim();
  if (!s) return "";
  s = s.replace(/\.(mp4|mov|webm|m4v|jpg|jpeg|png|webp|gif)$/i, "");
  return s.replace(/\s+/g, " ").trim();
}

/** Link do criativo no Google Drive (config/criativos-drive.json), por utm_content. */
function driveLinkFromUtmContent(utmContent) {
  const key = normalizeUtmContentKey(utmContent);
  if (!key) return "";
  const map =
    (criativosDriveConfig &&
      criativosDriveConfig.by_utm_content &&
      typeof criativosDriveConfig.by_utm_content === "object" &&
      criativosDriveConfig.by_utm_content) ||
    {};
  const direct = map[key];
  if (direct) return String(direct).trim();
  const lower = key.toLowerCase();
  for (const [name, url] of Object.entries(map)) {
    if (String(name).trim().toLowerCase() === lower) return String(url || "").trim();
  }
  return "";
}

/** Pode trocar o link atual por Drive / Graph / Ads Manager. */
function canReplaceLinkDaImagem(prevUrl) {
  const prev = String(prevUrl || "").trim();
  if (!prev) return true;
  if (isAdsManagerLink(prev)) return true;
  if (isDriveCriativoLink(prev)) return true;
  return false;
}

function creativeImageFromGraphPayload(payload) {
  const creative = payload && payload.creative && typeof payload.creative === "object"
    ? payload.creative
    : payload && typeof payload === "object"
      ? payload
      : {};
  const story = creative.object_story_spec && typeof creative.object_story_spec === "object"
    ? creative.object_story_spec
    : {};
  const linkData = story.link_data && typeof story.link_data === "object" ? story.link_data : {};
  const videoData = story.video_data && typeof story.video_data === "object" ? story.video_data : {};
  const candidates = [
    creative.image_url,
    creative.thumbnail_url,
    linkData.picture,
    linkData.image_url,
    videoData.image_url,
  ];
  for (const c of candidates) {
    const url = String(c || "").trim();
    if (/^https?:\/\//i.test(url)) return url.slice(0, 2000);
  }
  return "";
}

/** Tenta imagem do criativo via Graph (tokens CAPI). Sem permissão → string vazia. */
async function resolveCreativeImageUrl(env, adId) {
  const id = metaAdIdCandidate(adId);
  if (!id) return "";
  const tokens = [env && env.META_CAPI_TOKEN, env && env.META_CAPI_TOKEN_2]
    .map((t) => String(t || "").trim())
    .filter(Boolean);
  for (const token of tokens) {
    const url =
      `https://graph.facebook.com/${META_API_VERSION}/${encodeURIComponent(id)}` +
      `?fields=creative{image_url,thumbnail_url,object_story_spec}` +
      `&access_token=${encodeURIComponent(token)}`;
    const r = await fetch(url).catch(() => null);
    if (!r || !r.ok) continue;
    const payload = await r.json().catch(() => null);
    const img = creativeImageFromGraphPayload(payload);
    if (img) return img;
  }
  return "";
}

/**
 * URL clicável do criativo.
 * Ordem: Drive (utm_content) → imagem Graph (ad_id) → Ads Manager.
 * Só substitui vazio, Ads Manager ou link Drive antigo.
 */
async function resolveLinkDaImagem(env, opts) {
  const options = opts && typeof opts === "object" ? opts : { adId: opts };
  const prev = String(options.prevUrl || "").trim();
  if (prev && !canReplaceLinkDaImagem(prev)) return "";

  const drive = driveLinkFromUtmContent(options.utmContent);
  if (drive) return drive === prev ? "" : drive;

  const id = metaAdIdCandidate(options.adId);
  if (!id) return "";
  const image = await resolveCreativeImageUrl(env, id);
  if (image) return image === prev ? "" : image;
  if (prev) return "";
  return adsManagerAdUrl(id);
}

function linkDaImagemFromLeadSync(lead) {
  const drive = driveLinkFromUtmContent(lead && lead.utm_content);
  if (drive) return drive;
  const id =
    metaAdIdCandidate(lead && lead.utm_id) ||
    metaAdIdCandidate(lead && lead.ad_id);
  return adsManagerAdUrl(id);
}

function escapeHtmlOrbit(value) {
  return String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** HTML do resultado do diagnóstico para o e-mail dia 0 (sem travessão). */
function diagResultadoEmailHtml(mensagem) {
  const lines = String(mensagem || "")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .filter((line) => line !== "Diagnóstico ISO 9001, campanha.");
  if (!lines.length) return "";
  return lines.map((line, index) => {
    const colon = line.indexOf(":");
    if (colon > 0 && colon < 48) {
      const label = escapeHtmlOrbit(line.slice(0, colon + 1));
      const rest = escapeHtmlOrbit(line.slice(colon + 1).trim());
      const isHighlight = index < 2;
      return (
        '<div style="margin:0 0 ' + (isHighlight ? "12" : "8") + "px;font-size:" +
        (index === 0 ? "16" : "14") +
        'px;line-height:22px;color:#222831">' +
        "<strong" + (isHighlight ? ' style="color:#222831"' : "") + ">" + label + "</strong> " +
        rest +
        "</div>"
      );
    }
    return (
      '<div style="margin:0 0 8px;font-size:14px;line-height:22px;color:#222831">' +
      escapeHtmlOrbit(line) +
      "</div>"
    );
  }).join("");
}

/** Telefone no formato que o INBOUND já aceita bem: (11) 91234-5678 */


/** Telefone no formato que o INBOUND já aceita bem: (11) 91234-5678 */
function formatPhoneBrOrbit(raw) {
  let d = String(raw || "").replace(/\D/g, "");
  if (d.indexOf("55") === 0 && d.length >= 12) d = d.slice(2);
  d = d.slice(0, 11);
  if (d.length < 10) return String(raw || "").trim();
  // Mesmo formato que o inbound da Norma (olivia_sdr_whatsapp).
  // Máscara "(DD) 9XXXX-XXXX" não casa com "55DD9XXXXXXXX" no Orbit e duplica o card.
  return "55" + d;
}

// SELECT de Produto (cf_produto) no CRM. Valor fora da lista faz o Orbit recusar o campo.
const ORBIT_PRODUTO_OPCOES = new Set([
  "ISO 9001",
  "ISO 9+14",
  "ISO 9+45",
  "ISO 14+45",
  "SGI",
  "ISO 27001",
  "ISO 27001 + ISO 27701",
  "FSSC",
  "HACCP",
  "SASSMAQ",
  "PBQP-H",
  "Auditoria Interna",
  "Outros Serviços",
  "DPO as Service",
  "Diagnóstico",
  "Visita Presencial",
  "Mini Orbit",
  "ESG",
  "Treinamento In Company",
  "ISO 14001",
  "ISO 27701",
  "ISO 37001",
  "ISO 45001",
  "LGPD",
  "PQTA",
  "ISO 9001, ISO 27701",
  "ISO 27001, ISO 9001, ISO 27701",
  "ISO 9001, ISO 45001, ISO 14001",
  "ISO 27001, ISO 27701",
  "PBQP-H, Mini Orbit",
]);

const ORBIT_PRODUTO_ALIASES = {
  "iso-9001": "ISO 9001",
  "iso 9001": "ISO 9001",
  "iso-14001": "ISO 14001",
  "iso 14001": "ISO 14001",
  "iso-27001": "ISO 27001",
  "iso 27001": "ISO 27001",
  "iso-27701": "ISO 27701",
  "iso 27701": "ISO 27701",
  "iso-37001": "ISO 37001",
  "iso 37001": "ISO 37001",
  "iso-45001": "ISO 45001",
  "iso 45001": "ISO 45001",
  "iso-42001": "Outros Serviços",
  "iso 42001": "Outros Serviços",
  "iso-22000": "FSSC",
  "iso 22000": "FSSC",
  "fssc 22000": "FSSC",
  "fssc-22000": "FSSC",
  "fssc22000": "FSSC",
  "sassmaq 4.0": "SASSMAQ",
  "sassmaq 4": "SASSMAQ",
  "sassmaq-4-0": "SASSMAQ",
  "diagnóstico de gestão": "Diagnóstico",
  "diagnostico de gestao": "Diagnóstico",
  "templum os": "Outros Serviços",
  "geric": "Outros Serviços",
  "gestão empresarial": "Outros Serviços",
  "gestao empresarial": "Outros Serviços",
  "financiamento caixa": "Outros Serviços",
  "iso 9001 + iso 14001": "ISO 9+14",
  "iso 9001+iso 14001": "ISO 9+14",
  "auditoria": "Auditoria Interna",
  "treinamento": "Treinamento In Company",
};

function orbitProdutoSelect(raw) {
  const s = String(raw || "").replace(/\s+/g, " ").trim();
  if (!s) return "";
  if (ORBIT_PRODUTO_OPCOES.has(s)) return s;
  const alias = ORBIT_PRODUTO_ALIASES[s.toLowerCase()];
  if (alias && ORBIT_PRODUTO_OPCOES.has(alias)) return alias;
  return "";
}

function orbitCustomFieldsFromLead(lead) {
  const custom_fields = {};
  for (const [field, key] of Object.entries(ORBIT_FIELDS)) {
    if (field === "link_da_imagem") continue;
    let val = lead[field];
    if (!val) continue;
    if (field === "norma") val = orbitProdutoSelect(val);
    if (field === "utm_id") val = metaAdIdCandidate(val) || String(val).trim().slice(0, 80);
    if (val) custom_fields[key] = val;
  }
  // ad_id da URL (sem utm_id) também vira cf_utm_id quando couber.
  if (!custom_fields[ORBIT_FIELDS.utm_id]) {
    const fromAd = metaAdIdCandidate(lead && lead.ad_id);
    if (fromAd) custom_fields[ORBIT_FIELDS.utm_id] = fromAd;
  }
  // Link clicável do criativo (Ads Manager). meta-natives pode trocar por imagem.
  if (!custom_fields[ORBIT_FIELDS.link_da_imagem]) {
    const link = linkDaImagemFromLeadSync(lead);
    if (link) custom_fields[ORBIT_FIELDS.link_da_imagem] = link;
  }
  return custom_fields;
}

async function saveToOrbit(lead, env, dest) {
  const token = env.ORBIT_CRM_API_KEY;
  if (!token) return { ok: false, reason: "not_configured" };

  const title = [lead.empresa || lead.nome || lead.email, lead.norma].filter(Boolean).join(" - ");
  scrubLeadCampaignTitlePollution(lead, title);

  const custom_fields = orbitCustomFieldsFromLead(lead);

  const body = {
    title,
    pipeline_id: (dest && dest.pipeline_id) || ORBIT_PIPELINE_ID,
    stage_id: (dest && dest.stage_id) || ORBIT_STAGE_ID,
    contact_name: lead.nome || lead.email,
    contact_email: lead.email,
    source: "site",
  };
  if (lead.telefone) body.contact_phone = formatPhoneBrOrbit(lead.telefone);
  if (lead.empresa) body.company_name = lead.empresa;
  const notes = [
    lead.mensagem,
    lead.desafio,
    lead.cargo ? "Cargo: " + String(lead.cargo).trim() : "",
    lead.faturamento ? "Faturamento mensal: " + String(lead.faturamento).trim() : "",
    lead.urgencia ? "Urgência: " + lead.urgencia : "",
    lead.pagina_submit && lead.pagina_submit !== lead.pagina
      ? "Formulário enviado em: " + lead.pagina_submit
      : "",
    lead.referrer ? "Referrer: " + lead.referrer : "",
    lead.turnstile_nao_verificado ? "Turnstile: nao_verificado (" + lead.turnstile_status + ")." : "",
  ].filter(Boolean).join("\n");
  const h1nota = notaH1(lead);
  const notasFinais = [notes, h1nota].filter(Boolean).join("\n");
  if (notasFinais) body.notes = notasFinais;
  if (Object.keys(custom_fields).length) body.custom_fields = custom_fields;

  // Etiqueta canônica: ISO9001 / ISO27001 (sem espaço). withNormaTags já normaliza.
  let orbitTags = comTagNaoVerificado(
    withNormaTags(ORBIT_EVENTO_TAGS[lead.evento] || [], lead.pagina),
    lead,
  );
  const siteSdrTag = siteSdrBwTag(lead);
  if (siteSdrTag && !orbitTags.includes(siteSdrTag)) orbitTags = orbitTags.concat(siteSdrTag);
  if (orbitTags.length) body.tags = orbitTags;

  const headers = { "content-type": "application/json", authorization: "Bearer " + token };

  async function postLead(payload) {
    const r = await fetch(`${ORBIT_BASE}/leads`, {
      method: "POST", headers, body: JSON.stringify(payload),
    }).catch(() => null);
    if (r && r.ok) {
      const d = await r.json().catch(() => ({}));
      return { ok: true, lead_id: d.data?.id || d.id || null, response: r };
    }
    return { ok: false, response: r };
  }

  try {
    let attempt = await postLead(body);
    if (attempt.ok) return { ok: true, lead_id: attempt.lead_id };

    // Fallback 1: cf_produto é o único campo que costuma ser recusado — é um SELECT
    // do CRM, e a LP pode mandar um valor que ainda não foi criado na lista de opções
    // (caso de "Templum OS" em 24/08/2026). Antes de desistir de TODOS os campos
    // personalizados, tenta de novo sem cf_produto e com todo o resto, para que UTM,
    // cargo e faixa de funcionários sobrevivam. Sem esta etapa, uma opção faltando na
    // lista do CRM cegava o rastreio da campanha inteira.
    if (body.custom_fields && body.custom_fields[ORBIT_FIELDS.norma]) {
      const cf = { ...body.custom_fields };
      delete cf[ORBIT_FIELDS.norma];
      if (Object.keys(cf).length) {
        attempt = await postLead({ ...body, custom_fields: cf });
        if (attempt.ok) return { ok: true, lead_id: attempt.lead_id, produto_dropped: true };
      }
    }

    // Fallback 2: outro custom field inválido — reenvia só rastreio (página + UTM).
    const basicBody = { ...body };
    const trackingKeys = [
      ORBIT_FIELDS.pagina,
      ORBIT_FIELDS.utm_source,
      ORBIT_FIELDS.utm_medium,
      ORBIT_FIELDS.utm_campaign,
      ORBIT_FIELDS.utm_term,
      ORBIT_FIELDS.utm_content,
      ORBIT_FIELDS.utm_id,
      ORBIT_FIELDS.link_da_imagem,
    ];
    const trackingCf = {};
    if (body.custom_fields) {
      for (const k of trackingKeys) {
        if (body.custom_fields[k]) trackingCf[k] = body.custom_fields[k];
      }
    }
    if (Object.keys(trackingCf).length) basicBody.custom_fields = trackingCf;
    else delete basicBody.custom_fields;
    attempt = await postLead(basicBody);
    if (attempt.ok) return { ok: true, lead_id: attempt.lead_id, fields_dropped: true };

    // Fallback 3: sem custom fields (igual orbitPostLead / MQL).
    const noCf = { ...body };
    delete noCf.custom_fields;
    attempt = await postLead(noCf);
    if (attempt.ok) return { ok: true, lead_id: attempt.lead_id, all_fields_dropped: true };

    // Fallback 4: card mínimo (sem tags). Tag inválida não pode barrar o INBOUND.
    const bare = {
      title: body.title,
      pipeline_id: body.pipeline_id,
      stage_id: body.stage_id,
      contact_name: body.contact_name,
      contact_email: body.contact_email,
      source: "site",
    };
    if (body.contact_phone) bare.contact_phone = body.contact_phone;
    if (body.company_name) bare.company_name = body.company_name;
    if (body.notes) bare.notes = body.notes;
    attempt = await postLead(bare);
    if (attempt.ok) return { ok: true, lead_id: attempt.lead_id, tags_dropped: true };

    const e = attempt.response ? await attempt.response.text().catch(() => "") : "fetch_failed";
    return { ok: false, error: String(e).slice(0, 140) };
  } catch (e) {
    return { ok: false, error: "fetch_failed" };
  }
}

function webinarMqlTags(evento) {
  const tags = [WEBINAR_MQL_TAG_SERIE];
  const ev = String(evento || "").trim();
  if (ev && ev.length <= 32 && ev !== WEBINAR_MQL_TAG_SERIE) tags.push(ev);
  return tags;
}

function webinarMqlNote(lead) {
  const evento = String(lead.evento || "");
  const pagina = String(lead.pagina || "");
  const utm = [lead.utm_source, lead.utm_medium, lead.utm_campaign].filter(Boolean).join(" / ");
  return [
    "Webinar ISO 9001: " + evento,
    pagina ? "Página: " + pagina : "",
    utm ? "UTM: " + utm : "",
    lead.turnstile_nao_verificado ? "Turnstile: nao_verificado (" + lead.turnstile_status + ")." : "",
  ].filter(Boolean).join("\n");
}

function webinarMqlCustomFields(lead) {
  const cf = {};
  if (lead.pagina) cf[ORBIT_FIELDS.pagina] = String(lead.pagina);
  if (lead.cargo) cf[ORBIT_FIELDS.cargo] = String(lead.cargo);
  if (lead.utm_source) cf[ORBIT_FIELDS.utm_source] = String(lead.utm_source);
  if (lead.utm_medium) cf[ORBIT_FIELDS.utm_medium] = String(lead.utm_medium);
  if (lead.utm_campaign) cf[ORBIT_FIELDS.utm_campaign] = String(lead.utm_campaign);
  if (lead.utm_term) cf[ORBIT_FIELDS.utm_term] = String(lead.utm_term);
  if (lead.utm_content) cf[ORBIT_FIELDS.utm_content] = String(lead.utm_content);
  const utmId = metaAdIdCandidate(lead.utm_id) || metaAdIdCandidate(lead.ad_id);
  if (utmId) cf[ORBIT_FIELDS.utm_id] = utmId;
  const link = linkDaImagemFromLeadSync(lead);
  if (link) cf[ORBIT_FIELDS.link_da_imagem] = link;
  return cf;
}

function mergeWebinarNotes(prev, incoming) {
  const p = String(prev || "").trim();
  const n = String(incoming || "").trim();
  if (!n) return p;
  if (!p) return n;
  if (p.indexOf(n) !== -1) return p;
  return p + "\n\n" + n;
}

async function persistWebinarMqlSync(env, row) {
  const sbUrl = env.SUPABASE_URL || "https://yfpdrckyuxltvznqfqgh.supabase.co";
  const sbKey = env.SUPABASE_SERVICE_KEY;
  if (!sbKey || !row.email) return;
  try {
    await fetch(`${sbUrl}/rest/v1/webinar_mql_sync`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        authorization: "Bearer " + sbKey,
        apikey: sbKey,
        Prefer: "resolution=merge-duplicates",
      },
      body: JSON.stringify({
        email: String(row.email).trim().toLowerCase(),
        orbit_lead_id: row.orbit_lead_id || null,
        action: row.action,
        pipeline_id: ORBIT_MQL_PIPELINE_ID,
        events: row.events || [],
        detail: row.detail || null,
        synced_at: new Date().toISOString(),
      }),
    });
  } catch (_) {
    /* auditoria; não bloqueia CRM */
  }
}

// Webinar ISO 9001 → funil MQL (não INBOUND). Regras em site/docs/campanhas-mql.md
async function saveToMqlWebinar(lead, env) {
  if (!String(lead.evento || "").startsWith("webinar")) {
    return { ok: true, skipped: true, reason: "not_webinar" };
  }
  const token = env.ORBIT_CRM_API_KEY;
  if (!token) return { ok: false, reason: "not_configured" };

  const email = String(lead.email || "").trim().toLowerCase();
  if (!email || email.indexOf("@") === -1) return { ok: false, error: "invalid_email" };

  const tags = comTagNaoVerificado(withNormaTags(webinarMqlTags(lead.evento), lead.pagina), lead);
  const note = webinarMqlNote(lead);
  const cf = webinarMqlCustomFields(lead);
  const headers = {
    "content-type": "application/json",
    authorization: "Bearer " + token,
    accept: "application/json",
  };

  try {
    const found = await crmFindLeadsForIsca(token, email, lead.telefone);
    const existingMql = pickOpenMqlLead(found);

    if (existingMql) {
      const patch = {
        tags: mergeLeadTags(existingMql.tags, tags),
        notes: mergeWebinarNotes(existingMql.notes || existingMql.note, note),
      };
      if (Object.keys(cf).length) patch.custom_fields = cf;
      const res = await fetch(`${ORBIT_BASE}/leads/${existingMql.id}`, {
        method: "PATCH",
        headers,
        body: JSON.stringify(patch),
      });
      if (!res.ok) {
        const e = await res.text().catch(() => "");
        return { ok: false, error: String(e).slice(0, 140), lead_id: existingMql.id };
      }
      await persistWebinarMqlSync(env, {
        email,
        orbit_lead_id: existingMql.id,
        action: "tagged_mql",
        events: [String(lead.evento || "")],
        detail: "open_mql",
      });
      return { ok: true, action: "tagged_mql", orbit_lead_id: existingMql.id, pipeline_id: ORBIT_MQL_PIPELINE_ID };
    }

    const body = {
      title: String(lead.nome || lead.empresa || email),
      pipeline_id: ORBIT_MQL_PIPELINE_ID,
      stage_id: ORBIT_MQL_STAGE_NOVO,
      contact_name: String(lead.nome || email),
      contact_email: email,
      source: WEBINAR_MQL_SOURCE,
      tags,
      notes: note,
    };
    if (lead.telefone) body.contact_phone = lead.telefone;
    if (lead.empresa) body.company_name = lead.empresa;
    if (Object.keys(cf).length) body.custom_fields = cf;

    const r = await orbitPostLead(headers, body);
    if (!r || !r.ok) {
      const e = r ? await r.text().catch(() => "") : "fetch_failed";
      return { ok: false, error: String(e).slice(0, 140) };
    }
    const d = await r.json().catch(() => ({}));
    const orbit_lead_id = (d.data && d.data.id) || d.id || null;
    await persistWebinarMqlSync(env, {
      email,
      orbit_lead_id,
      action: "created",
      events: [String(lead.evento || "")],
    });
    return { ok: true, action: "created", orbit_lead_id, pipeline_id: ORBIT_MQL_PIPELINE_ID };
  } catch (e) {
    return { ok: false, error: "fetch_failed" };
  }
}

function phoneDigits(raw) {
  return String(raw || "").replace(/\D/g, "").replace(/^55/, "").slice(-11);
}

function isOpenCrmLead(lead) {
  if (!lead || !lead.id) return false;
  if (lead.stage_id === ORBIT_MQL_STAGE_DESCARTADO) return false;
  const st = String(lead.status || lead.deal_status || "").toLowerCase();
  if (st === "lost" || st === "descartado") return false;
  return true;
}

function pickCrmLeadForIsca(leads) {
  const open = (leads || []).filter(isOpenCrmLead);
  const mql = open.filter((l) => l.pipeline_id === ORBIT_MQL_PIPELINE_ID);
  return mql[0] || open[0] || null;
}

/** Só card aberto no funil MQL (Intervalo / LSC One não reutilizam outros funis). */
function pickOpenMqlLead(leads) {
  return pickOpenLeadInPipeline(leads, ORBIT_MQL_PIPELINE_ID);
}

function pickOpenLeadInPipeline(leads, pipelineId) {
  return (leads || []).filter(isOpenCrmLead).find((l) => l.pipeline_id === pipelineId) || null;
}

async function crmSearchLeadsByTerm(token, term) {
  if (!term) return [];
  const r = await fetch(
    `${ORBIT_BASE}/leads/search?term=${encodeURIComponent(term)}&limit=50`,
    { headers: { authorization: "Bearer " + token, accept: "application/json" } },
  );
  if (!r.ok) return [];
  const j = await r.json().catch(() => ({}));
  return j.data || j.leads || [];
}

async function crmFindLeadsForIsca(token, email, telefone) {
  const byEmail = email ? await crmSearchLeadsByEmail(token, email) : [];
  if (byEmail.length) return byEmail;
  const digits = phoneDigits(telefone);
  if (digits.length < 10) return [];
  const rows = await crmSearchLeadsByTerm(token, digits);
  return rows.filter((l) => phoneDigits(l.contact_phone) === digits || phoneDigits(l.phone) === digits);
}

async function orbitPostLead(headers, body) {
  let r = await fetch(`${ORBIT_BASE}/leads`, {
    method: "POST", headers, body: JSON.stringify(body),
  }).catch(() => null);
  if (r && r.ok) return r;
  if (body.custom_fields && body.custom_fields[ORBIT_FIELDS.norma]) {
    const cf = { ...body.custom_fields };
    delete cf[ORBIT_FIELDS.norma];
    if (Object.keys(cf).length) {
      r = await fetch(`${ORBIT_BASE}/leads`, {
        method: "POST", headers, body: JSON.stringify({ ...body, custom_fields: cf }),
      }).catch(() => null);
      if (r && r.ok) return r;
    }
  }
  const basicBody = { ...body };
  delete basicBody.custom_fields;
  return fetch(`${ORBIT_BASE}/leads`, {
    method: "POST", headers, body: JSON.stringify(basicBody),
  }).catch(() => null);
}

// Corte único: até R$ 100 mil (inclusive) vai ao MQL. A primeira faixa que
// passa de R$ 100 mil vai ao INBOUND. As duas listas cobrem o seletor da
// advocacia e o seletor da LP de consultoria.
const FATURAMENTO_SPLIT_LPS = {
  "/iso-9001-advocacia-v2/": {
    tag: "advocacia-ate-100mil",
    source: "LP Advocacia",
    note: "LP ISO 9001 advocacia.",
  },
  "/consultoria/pbqp-h-lp-v2/": {
    tag: "pbqph-ate-100mil",
    source: "LP PBQP-H",
    note: "LP PBQP-H.",
  },
  "/consultoria/iso-27001-lp-v2/": {
    tag: "iso27001-ate-100mil",
    source: "LP ISO 27001",
    note: "LP ISO 27001.",
  },
};
const FATURAMENTO_INBOUND = new Set([
  "De R$ 100 mil a R$ 500 mil",
  "De R$ 500 mil a R$ 1 milhão",
  "De R$ 1 milhão a R$ 5 milhões",
  "Acima de R$ 5 milhões",
  "R$ 100 mil a R$ 300 mil",
  "R$ 300 mil a R$ 500 mil",
  "R$ 500 mil a R$ 1 milhão",
  "Acima de R$ 1 milhão",
]);

function faturamentoSplitCfg(lead) {
  const path = normLpPath(pathOnly(lead && lead.pagina)).toLowerCase();
  return FATURAMENTO_SPLIT_LPS[path] || null;
}

function lpPathFromLead(lead) {
  const candidates = [lead && lead.pagina, lead && lead.pagina_submit].filter(Boolean);
  for (const raw of candidates) {
    const path = normLpPath(pathOnly(raw)).toLowerCase();
    if (path) return path;
  }
  return "";
}

function isSiteSdrBwLead(lead) {
  const path = lpPathFromLead(lead);
  if (!path) return false;
  if (path === LP_ISO9001_V2_PATH) return true;
  if (SITE_SDR_BW_EXTRA.has(path)) return true;
  if (path === "/diagnostico-iso-9001-campanha/") return true;
  if (/^\/consultoria\/[^/]+-lp(-v\d+)?\/$/.test(path)) return true;
  if (/^\/consultoria\/[a-z0-9-]+\/$/.test(path)) return true;
  // LPs resgatadas de campanha Ads (Framer → /ab, /ab-sn, /certificado)
  if (/^\/ab(-sn)?\//.test(path)) return true;
  if (/^\/certificado\//.test(path)) return true;
  // /form/ + Ads: pagina costuma ser montada a partir do utm_campaign
  // (ex.: /RODRIGO-LEADS-DEFESA-DA-MARCA-…/), fora do allowlist de path.
  const submit = normLpPath(pathOnly(lead && lead.pagina_submit)).toLowerCase();
  const src = String((lead && lead.utm_source) || "").toLowerCase();
  const med = String((lead && lead.utm_medium) || "").toLowerCase();
  if (
    (submit === "/form/" || submit === "/form") &&
    (src === "google" || src === "bing") &&
    (med === "cpc" || med === "ppc" || med === "paid" || med === "paidsearch")
  ) {
    return true;
  }
  return false;
}

/** Segunda a sexta, 08:30–17:30 inclusive (Brasília). Alinhado à Norma Comercial. */
function isBrasiliaHorarioComercial(date = new Date()) {
  const fmt = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Sao_Paulo",
    weekday: "short",
    hour: "numeric",
    minute: "numeric",
    hour12: false,
  });
  const parts = Object.fromEntries(fmt.formatToParts(date).map((p) => [p.type, p.value]));
  const dow = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }[parts.weekday];
  if (dow === 0 || dow === 6) return false;
  const minutes = Number(parts.hour) * 60 + Number(parts.minute);
  return minutes >= 8 * 60 + 30 && minutes <= 17 * 60 + 30;
}

/** Etiqueta de boas-vindas SDR do site: horário comercial (08:30–17:30, Brasília) ou fora. */
function siteSdrBwTag(lead) {
  if (!isSiteSdrBwLead(lead)) return null;
  return isBrasiliaHorarioComercial() ? "SDR_HORARIO_COMERCIAL" : "SDR_FORA_HORARIO";
}

function isFaturamentoInbound(lead) {
  if (!faturamentoSplitCfg(lead)) return false;
  return FATURAMENTO_INBOUND.has(String(lead.faturamento || "").trim());
}

function isFaturamentoMql(lead) {
  return Boolean(faturamentoSplitCfg(lead)) && !isFaturamentoInbound(lead);
}

function faturamentoMqlTags(lead) {
  const cfg = faturamentoSplitCfg(lead);
  return comTagNaoVerificado(withNormaTags([cfg && cfg.tag], lead.pagina), lead);
}

function faturamentoMqlNote(lead) {
  const cfg = faturamentoSplitCfg(lead);
  const faixa = String(lead.faturamento || "").trim();
  const lines = [cfg ? cfg.note : "LP com corte de faturamento."];
  lines.push(faixa ? "Faturamento mensal: " + faixa + "." : "Faturamento mensal não informado.");
  if (lead.pagina) lines.push(String(lead.pagina));
  if (lead.turnstile_nao_verificado) lines.push("Turnstile: nao_verificado (" + lead.turnstile_status + ").");
  return lines.join("\n");
}

function faturamentoMqlCustomFields(lead) {
  return orbitCustomFieldsFromLead(lead);
}

// Faixa até R$ 100 mil → funil MQL (não INBOUND). Dedup só no MQL.
async function saveToMqlPorFaturamento(lead, env) {
  if (!isFaturamentoMql(lead)) return { ok: true, skipped: true, reason: "not_faturamento_mql" };
  const cfg = faturamentoSplitCfg(lead);
  const token = env.ORBIT_CRM_API_KEY;
  if (!token) return { ok: false, reason: "not_configured" };

  const email = String(lead.email || "").trim().toLowerCase();
  if (!email || email.indexOf("@") === -1) return { ok: false, error: "invalid_email" };

  const tags = faturamentoMqlTags(lead);
  const note = faturamentoMqlNote(lead);
  const custom_fields = faturamentoMqlCustomFields(lead);
  const headers = {
    "content-type": "application/json",
    authorization: "Bearer " + token,
    accept: "application/json",
  };

  try {
    const found = await crmFindLeadsForIsca(token, email, lead.telefone);
    const existingMql = pickOpenMqlLead(found);

    if (existingMql) {
      const patch = { tags: mergeLeadTags(existingMql.tags, tags) };
      const prev = String(existingMql.notes || existingMql.note || "").trim();
      patch.notes = prev && prev.indexOf(note) === -1 ? prev + "\n\n" + note : prev || note;
      if (Object.keys(custom_fields).length) patch.custom_fields = custom_fields;
      const res = await fetch(`${ORBIT_BASE}/leads/${existingMql.id}`, {
        method: "PATCH",
        headers,
        body: JSON.stringify(patch),
      });
      if (!res.ok) {
        const e = await res.text().catch(() => "");
        return { ok: false, error: String(e).slice(0, 140), lead_id: existingMql.id };
      }
      return { ok: true, action: "tagged_mql", lead_id: existingMql.id, pipeline_id: ORBIT_MQL_PIPELINE_ID };
    }

    const body = {
      title: String(lead.empresa || lead.nome || email),
      pipeline_id: ORBIT_MQL_PIPELINE_ID,
      stage_id: ORBIT_MQL_STAGE_NOVO,
      contact_name: String(lead.nome || email),
      contact_email: email,
      source: cfg.source,
      tags,
      notes: note,
    };
    if (lead.telefone) body.contact_phone = lead.telefone;
    if (lead.empresa) body.company_name = lead.empresa;
    if (Object.keys(custom_fields).length) body.custom_fields = custom_fields;

    const r = await orbitPostLead(headers, body);
    if (!r || !r.ok) {
      const e = r ? await r.text().catch(() => "") : "fetch_failed";
      return { ok: false, error: String(e).slice(0, 140) };
    }
    const d = await r.json().catch(() => ({}));
    return {
      ok: true,
      action: "created",
      lead_id: (d.data && d.data.id) || d.id || null,
      pipeline_id: ORBIT_MQL_PIPELINE_ID,
    };
  } catch (e) {
    return { ok: false, error: "fetch_failed" };
  }
}

// Isca digital → funil MQL (não INBOUND). Dedup só no MQL; outros funis abertos não recebem tag.
async function saveToMqlIsca(lead, env) {
  const token = env.ORBIT_CRM_API_KEY;
  if (!token) return { ok: false, reason: "not_configured" };

  const tags = iscaOrbitTags(lead);
  const note = lead.mensagem || "";
  const isResultado = lead.evento === "isca-resultado";
  const headers = { "content-type": "application/json", authorization: "Bearer " + token, accept: "application/json" };

  try {
    const found = await crmFindLeadsForIsca(token, lead.email, lead.telefone);
    const existingMql = pickOpenMqlLead(found);

    if (existingMql) {
      const patch = { tags: mergeLeadTags(existingMql.tags, tags) };
      if (note) {
        const prev = String(existingMql.notes || existingMql.note || "").trim();
        patch.notes = prev && prev.indexOf(note) === -1 ? prev + "\n\n" + note : (prev || note);
      }
      const canAdvance =
        isResultado &&
        (existingMql.stage_id === ORBIT_MQL_STAGE_NOVO ||
          existingMql.stage_id === ORBIT_MQL_STAGE_INCONSCIENTE);
      if (canAdvance) patch.stage_id = ORBIT_MQL_STAGE_CONSCIENTE_PROBLEMA;

      const res = await fetch(`${ORBIT_BASE}/leads/${existingMql.id}`, {
        method: "PATCH", headers, body: JSON.stringify(patch),
      });
      if (!res.ok) {
        const e = await res.text().catch(() => "");
        return { ok: false, error: e.slice(0, 140), lead_id: existingMql.id };
      }
      return { ok: true, lead_id: existingMql.id, updated: true, advanced: !!canAdvance };
    }

    const title = [lead.empresa || lead.nome || lead.email, lead.norma || "Isca"].filter(Boolean).join(" - ");
    const custom_fields = orbitCustomFieldsFromLead(lead);
    const body = {
      title,
      pipeline_id: ORBIT_MQL_PIPELINE_ID,
      stage_id: isResultado ? ORBIT_MQL_STAGE_CONSCIENTE_PROBLEMA : ORBIT_MQL_STAGE_NOVO,
      contact_name: lead.nome || lead.email,
      contact_email: lead.email,
      source: "Isca digital",
      tags,
    };
    if (lead.telefone) body.contact_phone = lead.telefone;
    if (lead.empresa) body.company_name = lead.empresa;
    if (note) body.notes = note;
    if (Object.keys(custom_fields).length) body.custom_fields = custom_fields;

    const r = await orbitPostLead(headers, body);
    if (r && r.ok) {
      const d = await r.json().catch(() => ({}));
      return { ok: true, lead_id: d.data?.id, created: true };
    }
    const e = r ? await r.text().catch(() => "") : "fetch_failed";
    return { ok: false, error: String(e).slice(0, 140) };
  } catch (e) {
    return { ok: false, error: "fetch_failed" };
  }
}

function mqlInscricaoTitle(lead, cfg) {
  if (cfg.titleStyle === "contact") return (lead.nome || lead.email || "").trim();
  const suffix = cfg.titleSuffix || "Inscrição";
  return [lead.empresa || lead.nome || lead.email, suffix].filter(Boolean).join(" - ");
}

function mqlInscricaoCustomFields(lead) {
  const cf = orbitCustomFieldsFromLead(lead);
  if (lead.evento === DIAG_9001_CAMPANHA && lead.mensagem) {
    const html = diagResultadoEmailHtml(lead.mensagem);
    if (html) cf[ORBIT_FIELDS.diag_resultado_html] = html;
  }
  return cf;
}

/** Origem do card: prioriza canal real (ig / mailchimp). Fallback = crmSource da campanha. */
function resolveMqlLeadSource(lead, cfg) {
  const src = String(lead.utm_source || "").trim().toLowerCase();
  if (src === "ig" || src === "instagram") return "ig";
  if (src === "facebook" || src === "fb" || src === "meta") return "ig";
  if (src === "mailchimp" || src === "email") return "mailchimp";
  return String(cfg && cfg.source ? cfg.source : "site").trim() || "site";
}

function buildMqlInscricaoPatch(lead, cfg, existingMql, tags) {
  const patch = { tags: mergeLeadTags(existingMql.tags, tags) };
  patch.title = mqlInscricaoTitle(lead, cfg);
  if (lead.nome) patch.contact_name = lead.nome;
  if (lead.telefone) patch.contact_phone = lead.telefone;
  if (lead.empresa) patch.company_name = lead.empresa;
  patch.source = resolveMqlLeadSource(lead, cfg);
  if (cfg.notes) {
    const prev = String(existingMql.notes || existingMql.note || "").trim();
    patch.notes =
      prev && prev.indexOf(cfg.notes) === -1 ? prev + "\n\n" + cfg.notes : prev || cfg.notes;
  }
  if (lead.desafio_codigo) {
    const linha = "Código do desafio: " + lead.desafio_codigo;
    const prev = String(patch.notes || existingMql.notes || existingMql.note || "").trim();
    if (prev.indexOf(linha) === -1) patch.notes = prev ? prev + "\n" + linha : linha;
  }
  if (cfg.customFields) {
    const cf = mqlInscricaoCustomFields(lead);
    if (Object.keys(cf).length) patch.custom_fields = cf;
  }
  if (lead.evento === DIAG_9001_CAMPANHA && lead.mensagem) {
    const prev = String(patch.notes || existingMql.notes || existingMql.note || "").trim();
    patch.notes = appendUniqueNote(prev, lead.mensagem);
  }
  return patch;
}

function appendUniqueNote(prev, extra) {
  const line = String(extra || "").trim();
  const base = String(prev || "").trim();
  if (!line) return base;
  if (!base) return line;
  if (base.indexOf(line) !== -1) return base;
  return base + "\n\n" + line;
}

function leadHasCrmTag(lead, tag) {
  const want = String(tag || "").trim().toLowerCase();
  if (!want) return false;
  return (lead?.tags || []).some((t) => String(t).trim().toLowerCase() === want);
}

function mqlE0WebhookSecret(pathKey, env) {
  const raw = env.MQL_E0_WEBHOOK_SECRETS;
  if (raw) {
    try {
      const map = typeof raw === "string" ? JSON.parse(raw) : raw;
      if (map && map[pathKey]) return String(map[pathKey]);
    } catch (_) {
      /* fallback below */
    }
  }
  const gfPaths = new Set([
    "intervalo-tecnico-gestao-financeira-e0",
    "wh_1a3cf478c5404112",
    "wh_d916fe011ef64d41",
  ]);
  if (gfPaths.has(pathKey) && env.INTERVALO_E0_FLUXOS_SECRET) {
    return env.INTERVALO_E0_FLUXOS_SECRET;
  }
  const nePaths = new Set(["nova-era-certificacao-iso-e0"]);
  if (nePaths.has(pathKey) && env.NOVA_ERA_E0_FLUXOS_SECRET) {
    return env.NOVA_ERA_E0_FLUXOS_SECRET;
  }
  return "";
}

async function triggerMqlCampaignSdrWebhook(cfg, leadRecord, leadId, env) {
  const pathKey = cfg && cfg.sdrInboundPathKey;
  if (!pathKey || !leadId) return { ok: false, reason: "not_configured" };
  if (cfg.sdrSentTag && leadRecord && leadHasCrmTag(leadRecord, cfg.sdrSentTag)) {
    return { ok: false, reason: "sdr_already_sent" };
  }
  const secret = env.INTERVALO_SDR_FLUXOS_SECRET || "";
  if (!secret) return { ok: false, reason: "not_configured" };
  const url = `${FLUXOS_WEBHOOK_INBOUND_BASE}/${encodeURIComponent(pathKey)}`;
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "X-Fluxos-Secret": secret,
      },
      body: JSON.stringify({ lead_id: leadId }),
    });
    const e = await res.text().catch(() => "");
    let parsed = null;
    try { parsed = JSON.parse(e); } catch (_) { parsed = null; }
    if (!res.ok || (parsed && parsed.success === false)) {
      return { ok: false, status: res.status, error: String(e).slice(0, 200) };
    }
    return { ok: true };
  } catch (_) {
    return { ok: false, error: "fetch_failed" };
  }
}

async function triggerMqlCampaignE0Webhook(pathKey, leadId, env, dest) {
  const secret = mqlE0WebhookSecret(pathKey, env);
  if (!secret || !leadId || !pathKey) return { ok: false, reason: "not_configured" };
  const url = `${FLUXOS_WEBHOOK_INBOUND_BASE}/${encodeURIComponent(pathKey)}`;
  const payload = { lead_id: leadId };
  if (dest?.pipelineId) payload.pipeline_id = dest.pipelineId;
  if (dest?.stageId) payload.stage_id = dest.stageId;
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "X-Fluxos-Secret": secret,
      },
      body: JSON.stringify(payload),
    });
    const e = await res.text().catch(() => "");
    let parsed = null;
    try { parsed = JSON.parse(e); } catch (_) { parsed = null; }
    if (!res.ok || (parsed && parsed.success === false)) {
      return { ok: false, status: res.status, error: String(e).slice(0, 200) };
    }
    return { ok: true };
  } catch (_) {
    return { ok: false, error: "fetch_failed" };
  }
}

async function keepZoomFieldsOnPatch(headers, leadId, patch) {
  const get = await fetch(`${ORBIT_BASE}/leads/${leadId}`, { headers }).catch(() => null);
  if (!get || !get.ok) return patch;
  const payload = await get.json().catch(() => ({}));
  const card = payload.data || payload.lead || payload;
  const prev = card.custom_fields && typeof card.custom_fields === "object" ? card.custom_fields : {};
  const keep = {};
  if (prev[ZOOM_SHORT_FIELD]) keep[ZOOM_SHORT_FIELD] = prev[ZOOM_SHORT_FIELD];
  if (prev[ZOOM_JOIN_FIELD]) keep[ZOOM_JOIN_FIELD] = prev[ZOOM_JOIN_FIELD];
  if (!Object.keys(keep).length) return patch;
  return { ...patch, custom_fields: { ...keep, ...(patch.custom_fields || {}) } };
}

// 30/11/2026 23:59 em Brasília (último encontro das segundas). Depois disso, sem inscrição nova.
const ZOOM_MQ_REGISTER_UNTIL_MS = Date.parse("2026-12-01T02:59:59.000Z");

function zoomSignupEmail(email) {
  const value = String(email || "").trim().toLowerCase();
  const at = value.indexOf("@");
  if (at < 1) return "";
  if (!value.slice(at + 1).includes(".")) return "";
  return value;
}

function appendCrmTag(tags, tag) {
  const names = (tags || []).map(tagName).filter(Boolean);
  if (names.some((item) => item.toLowerCase() === String(tag).toLowerCase())) {
    return { tags: names, added: false };
  }
  if (names.length >= 20) return { tags: names, added: false, full: true };
  return { tags: [...names, tag], added: true };
}

// Lives com zoomWebinarId (e MQ26 por padrão): inscreve no webinar e grava o link curto.
// Falha aqui não desfaz o card; aplica zoomErrorTag da campanha.
async function attachZoomLiveRegistrant(env, headers, leadId, lead) {
  if (!leadId) return { ok: false, reason: "no_lead" };
  const zoomCfg = resolveZoomLiveCampaign(lead && lead.evento);
  if (!zoomCfg) return { ok: true, skipped: "no_zoom_campaign" };
  if (zoomCfg.isMq26 && Date.now() >= ZOOM_MQ_REGISTER_UNTIL_MS) {
    return { ok: false, reason: "after_event" };
  }
  const email = zoomSignupEmail(lead && lead.email);
  if (!email) return { ok: false, reason: "invalid_email" };
  if (!env.ZOOM_ACCOUNT_ID || !env.ZOOM_CLIENT_ID || !env.ZOOM_CLIENT_SECRET) {
    return { ok: false, reason: "not_configured" };
  }
  const webinarId = zoomCfg.isMq26
    ? (env.ZOOM_WEBINAR_ID || zoomCfg.webinarId)
    : zoomCfg.webinarId;
  const errorTag = zoomCfg.errorTag || ZOOM_ERROR_TAG;
  let card = null;
  try {
    const get = await fetch(`${ORBIT_BASE}/leads/${leadId}`, { headers });
    if (!get.ok) return { ok: false, reason: "lead_not_found" };
    const payload = await get.json().catch(() => ({}));
    card = payload.data || payload.lead || payload;
    const prev = card.custom_fields && typeof card.custom_fields === "object" ? card.custom_fields : {};
    if (prev[ZOOM_JOIN_FIELD]) {
      const fields = zoomLinkFields(leadId, prev[ZOOM_JOIN_FIELD]);
      if (prev[ZOOM_SHORT_FIELD] === fields[ZOOM_SHORT_FIELD]) return { ok: true, skipped: "already_linked" };
      const res = await fetch(`${ORBIT_BASE}/leads/${leadId}`, {
        method: "PATCH",
        headers,
        body: JSON.stringify({ custom_fields: { ...prev, ...fields } }),
      });
      if (!res.ok) return { ok: false, reason: "crm_patch" };
      return { ok: true, skipped: "rewritten" };
    }

    const token = await zoomAccessToken({
      accountId: env.ZOOM_ACCOUNT_ID,
      clientId: env.ZOOM_CLIENT_ID,
      clientSecret: env.ZOOM_CLIENT_SECRET,
    });
    const name = splitZoomName((lead && lead.nome) || card.contact_name || email);
    const joinUrl = await addWebinarRegistrant({
      token,
      webinarId,
      email,
      firstName: name.first_name,
      lastName: name.last_name,
    });
    const res = await fetch(`${ORBIT_BASE}/leads/${leadId}`, {
      method: "PATCH",
      headers,
      body: JSON.stringify({ custom_fields: { ...prev, ...zoomLinkFields(leadId, joinUrl) } }),
    });
    if (!res.ok) return { ok: false, reason: "crm_patch" };
    return { ok: true, webinarId };
  } catch (err) {
    const code = err && err.body && err.body.code;
    const message = err && err.body && err.body.message;
    console.error("[lead:zoom]", JSON.stringify({
      lead_id: leadId,
      evento: lead && lead.evento || null,
      webinar_id: webinarId,
      status: err && err.status || 0,
      code: code || null,
      message: message || null,
    }));
    if (card) {
      const tagged = appendCrmTag(card.tags, errorTag);
      if (tagged.added) {
        await fetch(`${ORBIT_BASE}/leads/${leadId}`, {
          method: "PATCH",
          headers,
          body: JSON.stringify({ tags: tagged.tags }),
        }).catch(() => null);
      }
    }
    return { ok: false, reason: "zoom", code: code || null, message: message || null };
  }
}

// Inscrição de LP/campanha (ORBIT_MQL_INSCRICAO) → funil da campanha (padrão: MQL / Novo Lead).
// Nova Era (crmDest: lives) grava em LIVES / Novo inscrito. E0: ver fluxos.e0InboundPathKey.
async function saveToMqlInscricao(lead, env) {
  const cfg = ORBIT_MQL_INSCRICAO[lead.evento];
  if (!cfg) return { ok: false, reason: "unknown_event" };

  const token = env.ORBIT_CRM_API_KEY;
  if (!token) return { ok: false, reason: "not_configured" };

  const tags = comTagNaoVerificado(withNormaTags(cfg.tags, lead.pagina), lead);
  const headers = { "content-type": "application/json", authorization: "Bearer " + token, accept: "application/json" };
  const destPipelineId = cfg.pipelineId || ORBIT_MQL_PIPELINE_ID;
  const destStageId = cfg.stageId || ORBIT_MQL_STAGE_NOVO;

  try {
    if (cfg.dedupOpenMql) {
      const found = await crmFindLeadsForIsca(token, lead.email, lead.telefone);
      const existingDest = pickOpenLeadInPipeline(found, destPipelineId);
      if (existingDest) {
        let patch = buildMqlInscricaoPatch(lead, cfg, existingDest, tags);
        if (destPipelineId === ORBIT_LIVES_PIPELINE_ID) {
          patch = await keepZoomFieldsOnPatch(headers, existingDest.id, patch);
        }
        const res = await fetch(`${ORBIT_BASE}/leads/${existingDest.id}`, {
          method: "PATCH", headers, body: JSON.stringify(patch),
        });
        if (!res.ok) {
          const e = await res.text().catch(() => "");
          return { ok: false, error: e.slice(0, 140), lead_id: existingDest.id };
        }
        let fluxo_e0;
        if (cfg.e0InboundPathKey) {
          if (cfg.e0SentTag && leadHasCrmTag(existingDest, cfg.e0SentTag)) {
            fluxo_e0 = { ok: false, reason: "e0_already_sent" };
          } else {
            fluxo_e0 = await triggerMqlCampaignE0Webhook(cfg.e0InboundPathKey, existingDest.id, env, {
              pipelineId: destPipelineId,
              stageId: destStageId,
            });
            if (fluxo_e0 && fluxo_e0.ok === false) {
              console.error("[lead:mql:e0]", JSON.stringify({ lead_id: existingDest.id, fluxo_e0 }));
            }
          }
        }
        let fluxo_sdr;
        if (cfg.sdrInboundPathKey) {
          fluxo_sdr = await triggerMqlCampaignSdrWebhook(cfg, existingDest, existingDest.id, env);
          if (fluxo_sdr && fluxo_sdr.ok === false && fluxo_sdr.reason !== "sdr_already_sent") {
            console.error("[lead:mql:sdr]", JSON.stringify({ lead_id: existingDest.id, fluxo_sdr }));
          }
        }
        let zoom;
        if (destPipelineId === ORBIT_LIVES_PIPELINE_ID) {
          zoom = await attachZoomLiveRegistrant(env, headers, existingDest.id, lead);
        }
        return { ok: true, lead_id: existingDest.id, updated: true, fluxo_e0, fluxo_sdr, zoom };
      }
    }

    const body = {
      title: mqlInscricaoTitle(lead, cfg),
      pipeline_id: destPipelineId,
      stage_id: destStageId,
      contact_name: lead.nome || lead.email,
      contact_email: lead.email,
      source: resolveMqlLeadSource(lead, cfg),
      tags,
    };
    if (cfg.notes) body.notes = cfg.notes;
    if (lead.desafio_codigo) {
      const linha = "Código do desafio: " + lead.desafio_codigo;
      body.notes = body.notes ? body.notes + "\n" + linha : linha;
    }
    if (lead.evento === DIAG_9001_CAMPANHA && lead.mensagem) {
      body.notes = appendUniqueNote(body.notes, lead.mensagem);
    }
    if (lead.telefone) body.contact_phone = lead.telefone;
    if (lead.empresa) body.company_name = lead.empresa;
    if (cfg.customFields) {
      const custom_fields = mqlInscricaoCustomFields(lead);
      if (Object.keys(custom_fields).length) body.custom_fields = custom_fields;
    }

    const r = await orbitPostLead(headers, body);
    if (r && r.ok) {
      const d = await r.json().catch(() => ({}));
      const created = d.data || d.lead || d;
      const leadId = created?.id || d.id || null;
      let fluxo_e0;
      if (!leadId) {
        console.error("[lead:mql] crm sem id", JSON.stringify(Object.keys(d || {})));
      } else if (cfg.e0InboundPathKey) {
        fluxo_e0 = await triggerMqlCampaignE0Webhook(cfg.e0InboundPathKey, leadId, env, {
          pipelineId: destPipelineId,
          stageId: destStageId,
        });
        if (fluxo_e0 && fluxo_e0.ok === false) {
          console.error("[lead:mql:e0]", JSON.stringify({ lead_id: leadId, fluxo_e0 }));
        }
      }
      let fluxo_sdr;
      if (cfg.sdrInboundPathKey && leadId) {
        fluxo_sdr = await triggerMqlCampaignSdrWebhook(cfg, null, leadId, env);
        if (fluxo_sdr && fluxo_sdr.ok === false && fluxo_sdr.reason !== "sdr_already_sent") {
          console.error("[lead:mql:sdr]", JSON.stringify({ lead_id: leadId, fluxo_sdr }));
        }
      }
      let zoom;
      if (leadId && destPipelineId === ORBIT_LIVES_PIPELINE_ID) {
        zoom = await attachZoomLiveRegistrant(env, headers, leadId, lead);
      }
      return { ok: true, lead_id: leadId, created: true, fluxo_e0, fluxo_sdr, zoom };
    }
    const e = r ? await r.text().catch(() => "") : "fetch_failed";
    return { ok: false, error: String(e).slice(0, 140) };
  } catch (e) {
    return { ok: false, error: "fetch_failed" };
  }
}

function diagContatoTags(extra, pagina) {
  return withNormaTags([extra], pagina);
}

function sleepMs(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function crmReadLead(headers, id) {
  const one = await fetch(`${ORBIT_BASE}/leads/${id}`, { headers }).catch(() => null);
  if (!one || !one.ok) return null;
  const d = await one.json().catch(() => ({}));
  return d.data || d.lead || d;
}

function diagQualificacaoNota(lead) {
  return [
    lead.funcionarios ? "Funcionários: " + String(lead.funcionarios).trim() : "",
    lead.cargo ? "Cargo: " + String(lead.cargo).trim() : "",
    lead.faturamento ? "Faturamento mensal: " + String(lead.faturamento).trim() : "",
    lead.segmento ? "Segmento: " + String(lead.segmento).trim() : "",
    lead.urgencia ? "Urgência: " + String(lead.urgencia).trim() : "",
  ].filter(Boolean).join("\n");
}

function diagQualificacaoFields(lead) {
  const cf = {};
  if (lead.cargo) cf[ORBIT_FIELDS.cargo] = String(lead.cargo).trim();
  if (lead.funcionarios) cf[ORBIT_FIELDS.funcionarios] = String(lead.funcionarios).trim();
  // Faturamento mensal não tem field_key ativo no CRM; fica nas notes.
  return cf;
}

function diagFaturamentoInbound(lead) {
  return FATURAMENTO_INBOUND.has(String(lead && lead.faturamento || "").trim());
}

/** Faixas do formulário do diagnóstico campanha com mais de 10 colaboradores. */
const DIAG_FUNCIONARIOS_INBOUND = new Set([
  "11 a 50",
  "51 a 100",
  "101 a 250",
  "251 a 500",
  "Mais de 500",
]);

function diagFuncionariosInbound(lead) {
  return DIAG_FUNCIONARIOS_INBOUND.has(String(lead && lead.funcionarios || "").trim());
}

/** Sim + fat ≥ R$ 100 mil + >10 colaboradores → INBOUND (alinhado à seção 7 da Norma). */
function diagQualificaInbound(lead) {
  return diagFaturamentoInbound(lead) && diagFuncionariosInbound(lead);
}

function withExclusiveSdrHorarioTag(tags, lead) {
  const cleaned = (tags || [])
    .map(tagName)
    .filter((t) => t && t !== "SDR_HORARIO_COMERCIAL" && t !== "SDR_FORA_HORARIO");
  const sdr = siteSdrBwTag(lead);
  if (sdr) cleaned.push(sdr);
  return [...new Set(cleaned)];
}

/** Troca MQL → INBOUND. Confirma no GET; tenta stage_id e depois pipeline+stage. */
async function crmMoveLeadToInbound(headers, leadId) {
  const attempts = [
    { stage_id: ORBIT_STAGE_ID },
    { pipeline_id: ORBIT_PIPELINE_ID, stage_id: ORBIT_STAGE_ID },
  ];
  let lastErr = "";
  for (const body of attempts) {
    const move = await fetch(`${ORBIT_BASE}/leads/${leadId}`, {
      method: "PATCH",
      headers,
      body: JSON.stringify(body),
    }).catch(() => null);
    if (!move || !move.ok) {
      lastErr = move ? await move.text().catch(() => "") : "fetch_failed";
      continue;
    }
    const full = await crmReadLead(headers, leadId);
    if (full && full.pipeline_id === ORBIT_PIPELINE_ID) {
      return { ok: true, moved: true, pipeline_id: ORBIT_PIPELINE_ID, stage_id: full.stage_id || ORBIT_STAGE_ID };
    }
    lastErr = "stage_patch_ok_but_pipeline_unchanged";
  }
  return { ok: false, moved: false, error: String(lastErr).slice(0, 180) };
}

// Diagnóstico de campanha: o cadastro nasce no MQL.
// Sim grava pediu-contato (em qualquer faixa). Não: diag-sem-contato.
// Sim + fat ≥ R$ 100 mil + >10 colaboradores → INBOUND (+ SDR_HORARIO_*).
// Demais Sim e o Não permanecem no MQL.
async function routeDiagnosticoContato(lead, env, querContato) {
  const token = env.ORBIT_CRM_API_KEY;
  if (!token) return { ok: false, reason: "not_configured" };
  const headers = { "content-type": "application/json", authorization: "Bearer " + token, accept: "application/json" };
  const moverInbound = Boolean(querContato) && diagQualificaInbound(lead);
  const note = String(lead.mensagem || "").trim() || (querContato
    ? "Pediu contato para resolver o gargalo do diagnóstico."
    : "Viu o diagnóstico e não pediu contato.");
  const tag = querContato ? "pediu-contato" : "diag-sem-contato";

  try {
    let inbound = null;
    let mql = null;
    for (let i = 0; i < 4; i++) {
      const found = await crmFindLeadsForIsca(token, lead.email, lead.telefone);
      inbound = pickOpenLeadInPipeline(found, ORBIT_PIPELINE_ID);
      mql = pickOpenMqlLead(found);
      if (mql || inbound) break;
      if (i < 3) await sleepMs(800);
    }

    if (!querContato && !mql && inbound) {
      return { ok: true, lead_id: inbound.id, skipped: "already_inbound" };
    }

    const card = querContato ? (mql || inbound) : mql;
    if (card) {
      const full = await crmReadLead(headers, card.id) || card;
      let notes = appendUniqueNote(full.notes || full.note, note);
      const patch = {};
      let nextTags = mergeLeadTags(full.tags, diagContatoTags(tag, lead.pagina));
      if (moverInbound) nextTags = withExclusiveSdrHorarioTag(nextTags, lead);
      if (tag || moverInbound) patch.tags = nextTags;
      if (querContato) {
        notes = appendUniqueNote(notes, diagQualificacaoNota(lead));
        if (!moverInbound) {
          notes = appendUniqueNote(
            notes,
            "Não qualificou para INBOUND (faturamento até R$ 100 mil ou até 10 colaboradores). Permanece no MQL.",
          );
        } else {
          notes = appendUniqueNote(
            notes,
            "Qualificado no diagnóstico (≥ R$ 100 mil e >10 colaboradores). Movido ao INBOUND.",
          );
        }
        const extra = diagQualificacaoFields(lead);
        if (Object.keys(extra).length) {
          const prev = full.custom_fields && typeof full.custom_fields === "object" ? full.custom_fields : {};
          patch.custom_fields = { ...prev, ...extra };
        }
      }
      patch.notes = notes;
      const movePipeline = moverInbound && full.pipeline_id !== ORBIT_PIPELINE_ID;
      let res = await fetch(`${ORBIT_BASE}/leads/${card.id}`, {
        method: "PATCH", headers, body: JSON.stringify(patch),
      });
      if (!res.ok && patch.custom_fields) {
        const retry = { ...patch };
        delete retry.custom_fields;
        res = await fetch(`${ORBIT_BASE}/leads/${card.id}`, {
          method: "PATCH", headers, body: JSON.stringify(retry),
        });
      }
      if (!res.ok) {
        const e = await res.text().catch(() => "");
        return { ok: false, error: e.slice(0, 180), lead_id: card.id };
      }
      if (movePipeline) {
        const moved = await crmMoveLeadToInbound(headers, card.id);
        if (!moved.ok) {
          return { ok: false, error: moved.error || "move_failed", lead_id: card.id, moved: false };
        }
        return { ok: true, lead_id: card.id, moved: true };
      }
      return { ok: true, lead_id: card.id, moved: false, already_inbound: full.pipeline_id === ORBIT_PIPELINE_ID };
    }

    if (moverInbound) {
      const outbound = { ...lead };
      if (String(lead.mensagem || "").includes("Urgência:")) outbound.urgencia = "";
      return saveToOrbit(outbound, env);
    }
    return saveToMqlInscricao(lead, env);
  } catch (e) {
    return { ok: false, error: "fetch_failed" };
  }
}

// Replay da Nova Era: etiqueta o card aberto do LIVES e não muda a fase.
// Card novo entra em Novo inscrito só com L2010_REPLAY_CADASTRO, sem a etiqueta
// "nova era da iso", para não disparar o A0 nem o e-mail da live.
function tagsKeepingReplay(existing) {
  const tags = mergeLeadTags(existing, [REPLAY_NE_TAG]);
  if (tags.includes(REPLAY_NE_TAG)) return tags;
  const rest = tags.filter((t) => t !== REPLAY_NE_TAG);
  if (rest.length >= 20) rest.pop();
  return [REPLAY_NE_TAG, ...rest].slice(0, 20);
}

async function saveReplayCadastro(lead, env) {
  const token = env.ORBIT_CRM_API_KEY;
  if (!token) return { ok: false, reason: "not_configured" };

  const headers = { "content-type": "application/json", authorization: "Bearer " + token, accept: "application/json" };
  try {
    const found = await crmFindLeadsForIsca(token, lead.email, lead.telefone);
    const existing = pickOpenLeadInPipeline(found, ORBIT_LIVES_PIPELINE_ID);
    if (existing) {
      const res = await fetch(`${ORBIT_BASE}/leads/${existing.id}`, {
        method: "PATCH",
        headers,
        body: JSON.stringify({ tags: tagsKeepingReplay(existing.tags) }),
      });
      if (!res.ok) {
        const e = await res.text().catch(() => "");
        return { ok: false, error: e.slice(0, 140), lead_id: existing.id };
      }
      return { ok: true, lead_id: existing.id, updated: true };
    }

    const body = {
      title: (lead.nome || lead.email || "").trim(),
      pipeline_id: ORBIT_LIVES_PIPELINE_ID,
      stage_id: ORBIT_LIVES_STAGE_NOVO_INSCRITO,
      contact_name: lead.nome || lead.email,
      contact_email: lead.email,
      source: "Replay Nova Era",
      tags: [REPLAY_NE_TAG],
    };
    if (lead.telefone) body.contact_phone = lead.telefone;
    if (lead.empresa) body.company_name = lead.empresa;
    const r = await orbitPostLead(headers, body);
    if (r && r.ok) {
      const d = await r.json().catch(() => ({}));
      const created = d.data || d.lead || d;
      return { ok: true, lead_id: created?.id || d.id || null, created: true };
    }
    const e = r ? await r.text().catch(() => "") : "fetch_failed";
    return { ok: false, error: String(e).slice(0, 140) };
  } catch (_) {
    return { ok: false, error: "fetch_failed" };
  }
}

async function handleWebinarMqlBackfill(request, env) {
  const url = new URL(request.url);
  const token = url.searchParams.get("token") || "";
  const expected = env.LEADS_PASSWORD || "Templum@3321";
  if (token !== expected) return json({ ok: false, error: "unauthorized" }, 401);

  const sbUrl = env.SUPABASE_URL || "https://yfpdrckyuxltvznqfqgh.supabase.co";
  const sbKey = env.SUPABASE_SERVICE_KEY;
  if (!sbKey) return json({ ok: false, error: "not_configured" }, 500);

  const limit = Math.max(1, Math.min(parseInt(url.searchParams.get("limit") || "25", 10) || 25, 80));
  try {
    const r = await fetch(`${sbUrl}/functions/v1/upsert-webinar-mql`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        authorization: "Bearer " + sbKey,
        apikey: sbKey,
      },
      body: JSON.stringify({ mode: "backfill", limit }),
    });
    const d = await r.json().catch(() => ({}));
    return json(d, r.ok ? 200 : 500);
  } catch (e) {
    return json({ ok: false, error: "fetch_failed" }, 500);
  }
}

// ---- 4) ManyChat ---------------------------------------------------------
// Cria/atualiza o subscriber do WhatsApp no ManyChat e aplica etiquetas por
// produto (norma) e por série de webinar. Reaproveita os custom fields que já
// existem na conta (Settings → Custom Fields) em vez de criar campos novos.
const MC_BASE = "https://api.manychat.com";

// Mapa norma → etiqueta de produto (etiquetas já criadas no ManyChat).
const MC_NORMA_TAGS = {
  "ISO 9001": "lp9001",
  "ISO 14001": "lp14001",
  "ISO 27001": "lp27001",
  "ISO 45001": "lp45001",
  "ISO 37001": "lp37001",
  "PBQP-H": "lppbqph",
  "FSSC 22000": "lpfssc22000",
  "HACCP": "lphaccp",
  "ESG": "lpesg",
  "SGI": "lpsgi",
  "SASSMAQ": "lpsassmaq",
  "LGPD": "lplgpd",
};

const BR_DDD = new Set(["11","12","13","14","15","16","17","18","19","21","22","24","27","28","31","32","33","34","35","37","38","41","42","43","44","45","46","47","48","49","51","53","54","55","61","62","63","64","65","66","67","68","69","71","73","74","75","77","79","81","82","83","84","85","86","87","88","89","91","92","93","94","95","96","97","98","99"]);

function brMobileDigits(raw) {
  let d = String(raw || "").replace(/\D/g, "");
  if (d.startsWith("55") && d.length >= 12) d = d.slice(2);
  if (d.length > 11) d = d.slice(0, 11);
  return d;
}

function isBrWhatsappMobile(d) {
  return d.length === 11 && d.charAt(2) === "9" && BR_DDD.has(d.slice(0, 2));
}

function formatBrWhatsappMask(d) {
  return "(" + d.slice(0, 2) + ") " + d.slice(2, 7) + "-" + d.slice(7);
}

// Converte telefone BR em qualquer formato p/ E.164 (+55...) — exigido pelo whatsapp_phone.
function toE164BR(raw) {
  const d = brMobileDigits(raw);
  if (!d) return "";
  return "+55" + d;
}

function manyChatTagsFor(lead) {
  const tags = [];
  if (lead.evento.startsWith("webinar") || lead.evento.startsWith("webserie")) tags.push("webserie_ISO9001");
  // Workshop de Planejamento Estratégico 2027: até aqui esse público entrava no
  // ManyChat sem etiqueta nenhuma (não é webinar nem webserie, e a LP não manda
  // norma), então não havia como disparar lembrete do evento por lá.
  if (lead.evento === "planejamento-estrategico-2027") tags.push("PE2027");
  tags.push(...nutricaoTagsForMqlCampaign(lead.evento, "manychat"));
  if (lead.evento === "isca" || lead.evento === "isca-resultado") tags.push("isca");
  const produto = MC_NORMA_TAGS[lead.norma];
  if (produto) tags.push(produto);
  return tags;
}

function manyChatFieldsFor(lead) {
  return [
    ["cargo", lead.cargo],
    ["Empresa", lead.empresa],
    ["n_funcionarios", lead.funcionarios],
    ["faturamento_mensal", lead.faturamento],
    ["necessidade", mensagemPublica(lead) || lead.desafio],
    ["produto", lead.norma],
    ["Urgência", lead.urgencia],
    ["url_cadastro", lead.pagina],
    ["utm_source", lead.utm_source],
    ["utm_campaign", lead.utm_campaign],
    ["utm_term", lead.utm_term],
    ["CF_email", lead.email],
  ].filter(([, value]) => value);
}

async function findManyChatSubscriberByPhone(phone, headers) {
  const r = await fetch(`${MC_BASE}/fb/subscriber/findBySystemField?phone=${encodeURIComponent(phone)}`, { headers }).catch(() => null);
  if (!r || !r.ok) return null;
  const d = await r.json().catch(() => ({}));
  return d.data && !Array.isArray(d.data) && d.data.id ? d.data.id : null;
}

async function saveToManyChat(lead, env) {
  const token = env.MANYCHAT_API_KEY;
  if (!token) return { ok: false, reason: "not_configured" };

  const phone = toE164BR(lead.telefone);
  if (!phone) return { ok: false, reason: "no_phone" };

  const headers = { "content-type": "application/json", authorization: "Bearer " + token };

  try {
    let subscriberId = await findManyChatSubscriberByPhone(phone, headers);

    if (!subscriberId) {
      const rc = await fetch(`${MC_BASE}/fb/subscriber/createSubscriber`, {
        method: "POST",
        headers,
        body: JSON.stringify({
          whatsapp_phone: phone,
          first_name: lead.nome || lead.email,
          consent_phrase: "Lead aceitou receber mensagens no WhatsApp da Templum ao preencher formulário em templum.com.br",
        }),
      }).catch(() => null);

      if (rc && rc.ok) {
        const d = await rc.json().catch(() => ({}));
        subscriberId = d.data?.id || null;
      } else {
        // Já existe (corrida entre requests, ou telefone já cadastrado por outro canal) → busca de novo.
        subscriberId = await findManyChatSubscriberByPhone(phone, headers);
      }
    }

    if (!subscriberId) return { ok: false, error: "no_subscriber_id" };

    const fields = manyChatFieldsFor(lead);
    const tags = manyChatTagsFor(lead);

    await Promise.all([
      ...fields.map(([field_name, field_value]) =>
        fetch(`${MC_BASE}/fb/subscriber/setCustomFieldByName`, {
          method: "POST",
          headers,
          body: JSON.stringify({ subscriber_id: subscriberId, field_name, field_value }),
        }).catch(() => null)
      ),
      ...tags.map((tag_name) =>
        fetch(`${MC_BASE}/fb/subscriber/addTagByName`, {
          method: "POST",
          headers,
          body: JSON.stringify({ subscriber_id: subscriberId, tag_name }),
        }).catch(() => null)
      ),
    ]);

    return { ok: true, subscriber_id: subscriberId };
  } catch (e) {
    return { ok: false, error: "fetch_failed" };
  }
}

// ---- 5) Meta CAPI — evento Lead server-side --------------------------------
async function sendMetaLead(lead, env, request) {
  const accounts = [
    { pixel: env.META_PIXEL_ID, token: env.META_CAPI_TOKEN, test: env.META_TEST_EVENT_CODE },
    { pixel: env.META_PIXEL_ID_2, token: env.META_CAPI_TOKEN_2, test: env.META_TEST_EVENT_CODE_2 },
  ].filter((a) => a.pixel && a.token);
  if (!accounts.length) return;

  const phoneDigits = lead.telefone ? String(lead.telefone).replace(/\D/g, "") : "";
  const nameParts = lead.nome.trim().split(" ");
  const user_data = {};
  const em = await sha256(lead.email);
  const ph = phoneDigits ? await sha256(phoneDigits) : undefined;
  const fn = await sha256(nameParts[0] || "");
  const ln = nameParts.length > 1 ? await sha256(nameParts.slice(1).join(" ")) : undefined;
  if (em) user_data.em = [em];
  if (ph) user_data.ph = [ph];
  if (fn) user_data.fn = [fn];
  if (ln) user_data.ln = [ln];
  if (lead.fbp) user_data.fbp = lead.fbp;
  if (lead.fbc) user_data.fbc = lead.fbc;
  user_data.client_ip_address = request.headers.get("cf-connecting-ip") || "";
  user_data.client_user_agent = request.headers.get("user-agent") || "";

  // content_name idêntico ao do pixel do navegador (último segmento da rota,
  // sem sufixo "-lp") — é por esse parâmetro que o gestor de tráfego filtra
  // conversão personalizada por LP.
  const slug = (lead.meta_content_name || "").trim() ||
    (lead.pagina || "").split("/").filter(Boolean).pop()?.replace(/-lp$/, "") || "home";

  const event = {
    event_name: "Lead",
    event_time: Math.floor(Date.now() / 1000),
    // Mesmo id do fbq eventID (meta_event_id) → Meta deduplica navegador + CAPI.
    event_id: lead.meta_event_id || `lead-${lead.email}-${Date.now()}`,
    action_source: "website",
    event_source_url: lead.pagina ? `https://templum.com.br${lead.pagina}` : "https://templum.com.br",
    user_data,
    custom_data: {
      content_name: slug,
      norma: lead.norma || "",
      evento: lead.evento || "",
    },
  };

  const events = [event];

  // Espelho server-side do trackCustom do navegador. O event_id leva o sufixo
  // "-q" — mesmo id que a LP usa no fbq — para o Meta deduplicar os dois.
  if (slug === LP_QUALIFICADO && FATURAMENTO_QUALIFICADO.includes(lead.faturamento)) {
    events.push({
      ...event,
      event_name: EVENTO_QUALIFICADO,
      event_id: `${lead.meta_event_id || `lead-${lead.email}-${Date.now()}`}-q`,
      custom_data: {
        content_name: "Diagnóstico de Gestão",
        faturamento: lead.faturamento,
        funcionarios: lead.funcionarios || "",
        cargo: lead.cargo || "",
      },
    });
  }

  await Promise.all(accounts.map(async (a) => {
    const body = { data: events };
    if (a.test) body.test_event_code = a.test;
    await fetch(
      `https://graph.facebook.com/${META_API_VERSION}/${a.pixel}/events?access_token=${encodeURIComponent(a.token)}`,
      { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) }
    );
  }));
}

// ---------------------- Meta Conversions API ----------------------
async function handleTrack(request, env) {
  let p = {};
  try { p = await request.json(); } catch (_) { return json({ ok: false, error: "invalid_json" }, 400); }

  // Suporta até 2 contas Meta (rodando em paralelo).
  const accounts = [
    { pixel: env.META_PIXEL_ID, token: env.META_CAPI_TOKEN, test: env.META_TEST_EVENT_CODE },
    { pixel: env.META_PIXEL_ID_2, token: env.META_CAPI_TOKEN_2, test: env.META_TEST_EVENT_CODE_2 },
  ].filter((a) => a.pixel && a.token);
  // Sem nenhuma conta configurada, não envia (mantém a UX; o pixel do navegador segue).
  if (!accounts.length) return json({ ok: true, configured: false });

  // user_data hasheado (Meta exige SHA-256 em em/ph/fn/ln).
  const phoneDigits = p.phone ? String(p.phone).replace(/\D/g, "") : "";
  const user_data = {};
  const em = await sha256(p.email);
  const ph = phoneDigits ? await sha256(phoneDigits) : undefined;
  const fn = await sha256(p.first_name);
  const ln = await sha256(p.last_name);
  if (em) user_data.em = [em];
  if (ph) user_data.ph = [ph];
  if (fn) user_data.fn = [fn];
  if (ln) user_data.ln = [ln];
  if (p.external_id) user_data.external_id = [p.external_id];
  if (p.fbp) user_data.fbp = p.fbp;
  if (p.fbc) user_data.fbc = p.fbc;
  user_data.client_ip_address = request.headers.get("cf-connecting-ip") || p.ip_address || "";
  user_data.client_user_agent = request.headers.get("user-agent") || "";

  const event = {
    event_name: p.event_name || "Lead",
    event_time: p.event_time || Math.floor(Date.now() / 1000),
    event_id: p.event_id,
    action_source: "website",
    event_source_url: p.page_url || "",
    user_data,
    custom_data: p.properties || {},
  };

  // Envia o mesmo evento (mesmo event_id → dedup com o pixel do navegador) para cada conta.
  const results = await Promise.all(accounts.map(async (a) => {
    const capiBody = { data: [event] };
    if (a.test) capiBody.test_event_code = a.test;
    try {
      const resp = await fetch(
        `https://graph.facebook.com/${META_API_VERSION}/${a.pixel}/events?access_token=${encodeURIComponent(a.token)}`,
        { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(capiBody) }
      );
      if (resp.ok) return { pixel: a.pixel, ok: true };
      const err = await resp.json().catch(() => ({}));
      return { pixel: a.pixel, ok: false, error: err.error ? err.error.message : "capi_error" };
    } catch (e) {
      return { pixel: a.pixel, ok: false, error: "fetch_failed" };
    }
  }));
  // Sempre 2xx para o kit (ele só checa r.ok).
  return json({ ok: true, configured: true, results });
}

// ---------------------- Pesquisa de saída (LPs de Ads) ----------------------
// Quem sai da página sem se cadastrar. Não cria lead no Pipedrive, Orbit,
// Mailchimp nem ManyChat. A leitura fica em /saida-ads.
const SAIDA_PAGINAS = new Set([
  "/consultoria/iso-9001-lp",
  "/consultoria/iso-27001",
  "/consultoria/iso-14001",
  "/consultoria/iso-45001",
  "/consultoria/pbqp-h",
  "/consultoria/sassmaq-4-0",
  "/consultoria/iso-9001-lp-v3",
  "/consultoria/pbqp-h-lp-v3",
  "/consultoria/iso-27001-lp-v3",
  "/consultoria/iso-9001-lp-v4",
  "/consultoria/pbqp-h-lp-v4",
  "/consultoria/iso-27001-lp-v4",
  "https://iso9001.templum.com.br",
  "https://iso9001.templum.com.br/diagnostico",
]);
const SAIDA_MOTIVOS = {
  pesquisando: {
    label: "Ainda estou só pesquisando",
    detalhes: {
      comparar: "Quero comparar com outras consultorias",
      prazo: "Quero entender o prazo até certificar",
      porte: "Quero ver se serve para o porte da empresa",
      estudando: "Só estou estudando a norma",
    },
  },
  preco: {
    label: "Queria o preço antes de cadastrar",
    detalhes: {
      faixa: "Queria uma faixa de investimento antes de falar com alguém",
      caro: "Achei que ia ser caro demais",
      diretoria: "Preciso levar um número para a diretoria",
      outro_preco: "Preço não era o problema",
    },
  },
  depois: {
    label: "Não ficou claro o que acontece depois",
    detalhes: {
      ligacao: "Não quero que alguém me ligue agora",
      tempo: "Não entendi quanto tempo leva o diagnóstico",
      compromisso: "Não ficou claro se tem custo ou compromisso",
      diferenca: "Não entendi o que a Templum faz de diferente",
    },
  },
  momento: {
    label: "Não é o momento da minha empresa",
    detalhes: {
      prioridade: "A certificação ainda não é prioridade",
      contrato: "Estou esperando um contrato ou uma licitação",
      equipe: "Falta gente na equipe para tocar isso",
      norma: "Queria só entender a norma, sem consultoria",
    },
  },
  confianca: {
    label: "Faltou confiança para deixar meus dados",
    detalhes: {
      cases: "Queria ver cases do meu setor",
      marca: "Não conhecia a Templum",
      garantia: "A garantia não ficou clara",
      generico: "A página pareceu genérica demais",
    },
  },
  formulario: {
    label: "O formulário pediu coisa demais",
    detalhes: {
      telefone: "Pediu telefone cedo demais",
      campos: "Eram muitos campos",
      abordagem: "Não quero ser abordado agora",
      whatsapp: "Prefiro chamar no WhatsApp",
    },
  },
  falar: {
    label: "Quero falar com alguém antes de cadastrar",
    detalhes: {
      ligar: "Prefiro que alguém me explique por telefone",
      whatsapp_agora: "Prefiro continuar no WhatsApp",
      reuniao: "Quero marcar uma conversa, sem formulário",
    },
  },
  ja_tem: {
    label: "Já estou resolvendo a certificação",
    detalhes: {
      consultoria: "Já tenho uma consultoria",
      processo: "Já começamos a certificação",
      interno: "Vamos tocar isso com a equipe interna",
    },
  },
  curiosidade: {
    label: "Entrei por curiosidade, não para contratar",
    detalhes: {
      conteudo: "Queria conteúdo, não um cadastro",
      anuncio: "O anúncio me trouxe, mas não era isso",
      norma_solta: "Queria só entender a norma",
    },
  },
  outro: { label: "Outro motivo", detalhes: {} },
};
const SAIDA_GATILHOS = new Set(["mouse", "voltar", "preview"]);
const SAIDA_ANGULOS = new Set(["momento", "pagina", "proximo"]);

function saidaPath(value) {
  let s = String(value || "").split("?")[0].split("#")[0].trim();
  if (s.length > 1 && s.endsWith("/")) s = s.slice(0, -1);
  return s;
}
function saidaClip(value, max) {
  return String(value || "").replace(/[<>]/g, "").replace(/\s+/g, " ").trim().slice(0, max);
}
function saidaInt(value, min, max) {
  const n = parseInt(value, 10);
  if (!Number.isFinite(n)) return null;
  return Math.min(max, Math.max(min, n));
}

async function handleSaida(request, env) {
  let body;
  try { body = await request.json(); }
  catch (_) { return corsJson({ ok: false, error: "invalid_json" }, 400); }

  if (saidaClip(body.company_url, 80)) return corsJson({ ok: true });

  const pagina = saidaPath(body.pagina);
  if (!SAIDA_PAGINAS.has(pagina)) return corsJson({ ok: false, error: "pagina" }, 400);

  const motivoId = String(body.motivo || "");
  const motivo = SAIDA_MOTIVOS[motivoId];
  if (!motivo) return corsJson({ ok: false, error: "motivo" }, 400);

  const detalheId = String(body.detalhe || "");
  if (detalheId && !motivo.detalhes[detalheId]) return corsJson({ ok: false, error: "detalhe" }, 400);

  const clientId = String(body.client_id || "");
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(clientId)) {
    return corsJson({ ok: false, error: "client_id" }, 400);
  }

  const gatilhoBruto = String(body.gatilho || "").split("|");
  const gatilhoBase = SAIDA_GATILHOS.has(gatilhoBruto[0]) ? gatilhoBruto[0] : "mouse";
  const angulo = SAIDA_ANGULOS.has(gatilhoBruto[1]) ? gatilhoBruto[1] : "";
  const gatilho = angulo ? gatilhoBase + "|" + angulo : gatilhoBase;
  const sbUrl = env.SUPABASE_URL || "https://yfpdrckyuxltvznqfqgh.supabase.co";
  const sbKey = env.SUPABASE_SERVICE_KEY;
  if (!sbKey) return corsJson({ ok: false, error: "not_configured" }, 500);

  const payload = {
    client_id: clientId,
    pagina,
    norma: saidaClip(body.norma, 80),
    motivo: motivoId,
    motivo_label: motivo.label,
    detalhe: detalheId,
    detalhe_label: detalheId ? motivo.detalhes[detalheId] : "",
    comentario: saidaClip(body.comentario, 400),
    gatilho,
    dispositivo: body.dispositivo === "mobile" ? "mobile" : "desktop",
    tempo_s: saidaInt(body.tempo_s, 0, 7200),
    rolagem_pct: saidaInt(body.rolagem_pct, 0, 100),
    form_iniciado: body.form_iniciado === true,
    utm_source: saidaClip(body.utm_source, 200),
    utm_medium: saidaClip(body.utm_medium, 200),
    utm_campaign: saidaClip(body.utm_campaign, 200),
    utm_content: saidaClip(body.utm_content, 200),
    utm_term: saidaClip(body.utm_term, 200),
    gclid: saidaClip(body.gclid, 200),
  };

  try {
    const res = await fetch(`${sbUrl}/rest/v1/rpc/salvar_saida_pesquisa`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        apikey: sbKey,
        authorization: "Bearer " + sbKey,
      },
      body: JSON.stringify({ p: payload }),
    });
    if (!res.ok) {
      const err = await res.text().catch(() => "");
      console.error("[saida] insert falhou", res.status, err.slice(0, 180));
      return corsJson({ ok: false, error: "save_failed" }, 502);
    }
    return corsJson({ ok: true });
  } catch (_) {
    return corsJson({ ok: false, error: "fetch_failed" }, 502);
  }
}

async function handleSaidaRead(request, env) {
  const url = new URL(request.url);
  const token = url.searchParams.get("token") || "";
  const expected = "Templum@2026";
  if (token !== expected) return json({ ok: false, error: "unauthorized" }, 401);

  const sbUrl = env.SUPABASE_URL || "https://yfpdrckyuxltvznqfqgh.supabase.co";
  const sbKey = env.SUPABASE_SERVICE_KEY;
  if (!sbKey) return json({ ok: false, error: "no_supabase_service_key" }, 500);

  const cols = "id,created_at,pagina,norma,motivo,motivo_label,detalhe,detalhe_label,comentario,gatilho,dispositivo,tempo_s,rolagem_pct,form_iniciado,utm_source,utm_medium,utm_campaign,utm_content,utm_term,gclid";
  try {
    const res = await fetch(
      `${sbUrl}/rest/v1/site_saida_pesquisa?select=${cols}&order=created_at.desc&limit=2000`,
      {
        headers: {
          apikey: sbKey,
          authorization: "Bearer " + sbKey,
          accept: "application/json",
        },
      }
    );
    if (!res.ok) {
      const err = await res.text().catch(() => "");
      return json({ ok: false, error: "supabase_" + res.status, detail: err.slice(0, 180) }, 502);
    }
    const data = await res.json();
    return new Response(JSON.stringify({ ok: true, data }), {
      status: 200,
      headers: {
        "content-type": "application/json; charset=utf-8",
        "cache-control": "no-store",
      },
    });
  } catch (e) {
    return json({ ok: false, error: "fetch_failed", detail: e.message }, 502);
  }
}

// ---------------------- Leads Read (GET /api/leads) ----------------------
async function handleLeadsRead(request, env) {
  // Verifica token na query: /api/leads?token=<senha>
  const url = new URL(request.url);
  const token = url.searchParams.get("token") || "";
  const expected = env.LEADS_PASSWORD || "Templum@3321";

  if (token !== expected) {
    return new Response(JSON.stringify({ ok: false, error: "unauthorized" }), {
      status: 401,
      headers: {
        "content-type": "application/json",
        "Access-Control-Allow-Origin": "*",
      },
    });
  }

  const sbUrl = env.SUPABASE_URL || "https://yfpdrckyuxltvznqfqgh.supabase.co";
  // Para leitura usa service key se disponível, senão tenta anon
  const sbKey = env.SUPABASE_SERVICE_KEY || env.SUPABASE_ANON_KEY;

  if (!sbKey) {
    return new Response(JSON.stringify({ ok: false, error: "no_supabase_key" }), {
      status: 500,
      headers: { "content-type": "application/json", "Access-Control-Allow-Origin": "*" },
    });
  }

  const page = parseInt(url.searchParams.get("page") || "0", 10);
  const limit = 1000;
  const offset = page * limit;

  try {
    const res = await fetch(
      `${sbUrl}/rest/v1/site_leads?select=id,created_at,nome,email,telefone,empresa,norma,cargo,desafio,mensagem,pagina,evento,status_pagamento,valor_pago,data_pagamento,utm_source,utm_medium,utm_campaign,utm_content,utm_source_ft,utm_campaign_ft,gclid,fbclid&order=created_at.desc&limit=${limit}&offset=${offset}`,
      {
        headers: {
          "apikey": sbKey,
          "Authorization": "Bearer " + sbKey,
          "Accept": "application/json",
          "Range-Unit": "items",
          "Prefer": "count=exact",
        },
      }
    );

    if (!res.ok) {
      const err = await res.text().catch(() => "");
      return new Response(JSON.stringify({ ok: false, error: "supabase_" + res.status, detail: err.slice(0, 200) }), {
        status: 502,
        headers: { "content-type": "application/json", "Access-Control-Allow-Origin": "*" },
      });
    }

    const data = await res.json();
    const total = res.headers.get("Content-Range")
      ? parseInt((res.headers.get("Content-Range") || "").split("/")[1] || "0", 10)
      : data.length;

    return new Response(JSON.stringify({ ok: true, data, total }), {
      status: 200,
      headers: {
        "content-type": "application/json",
        "Access-Control-Allow-Origin": "*",
        "Cache-Control": "no-store",
      },
    });
  } catch (e) {
    return new Response(JSON.stringify({ ok: false, error: "fetch_failed", detail: e.message }), {
      status: 502,
      headers: { "content-type": "application/json", "Access-Control-Allow-Origin": "*" },
    });
  }
}

// ---------------------- CRM Report (GET /api/crm-report) ----------------------
// Devolve os leads do funil INBOUND real da Templum Consultoria (tabela
// templum_inbound_leads, espelhada do Orbit via templum-inbound-sync a cada hora;
// RLS ligado — só service_role lê). O front-end (/relatorio-inbound) recebe os
// dados crus e monta os 3 painéis (Desempenho, Conversão, Progresso) no cliente,
// aplicando filtro de responsável/fonte/período sem precisar de outro round-trip.
async function handleCrmReport(request, env) {
  const url = new URL(request.url);
  const token = url.searchParams.get("token") || "";
  const expected = env.LEADS_PASSWORD || "Templum@3321";
  if (token !== expected) {
    return json({ ok: false, error: "unauthorized" }, 401);
  }

  const sbUrl = env.SUPABASE_URL || "https://yfpdrckyuxltvznqfqgh.supabase.co";
  const sbKey = env.SUPABASE_SERVICE_KEY;
  if (!sbKey) return json({ ok: false, error: "no_supabase_service_key" }, 500);

  const h = { apikey: sbKey, Authorization: "Bearer " + sbKey, Accept: "application/json" };
  const cols = "lead_id,stage_name,stage_order,status,value,responsible_name,source,utm_source,created_at,closed_at";

  try {
    const leads = [];
    let from = 0;
    const size = 1000;
    for (;;) {
      const res = await fetch(`${sbUrl}/rest/v1/templum_inbound_leads?select=${cols}&order=created_at.desc`, {
        headers: { ...h, Range: `${from}-${from + size - 1}` },
      });
      if (!res.ok) return json({ ok: false, error: "supabase_error", status: res.status }, 502);
      const batch = await res.json();
      leads.push(...batch);
      if (batch.length < size) break;
      from += size;
    }
    return new Response(JSON.stringify({ ok: true, leads }), {
      status: 200,
      headers: { "content-type": "application/json", "Access-Control-Allow-Origin": "*", "Cache-Control": "no-store" },
    });
  } catch (e) {
    return json({ ok: false, error: "fetch_failed", detail: e.message }, 502);
  }
}

// ---------------------- Leads Delete (DELETE /api/leads) ----------------------
async function handleLeadDelete(request, env) {
  const url = new URL(request.url);
  const token = url.searchParams.get("token") || "";
  const expected = env.LEADS_PASSWORD || "Templum@3321";
  if (token !== expected) {
    return new Response(JSON.stringify({ ok: false, error: "unauthorized" }), {
      status: 401,
      headers: { "content-type": "application/json", "Access-Control-Allow-Origin": "*" },
    });
  }

  const id = url.searchParams.get("id") || "";
  if (!id) {
    return new Response(JSON.stringify({ ok: false, error: "id_required" }), {
      status: 400,
      headers: { "content-type": "application/json", "Access-Control-Allow-Origin": "*" },
    });
  }

  const sbUrl = env.SUPABASE_URL || "https://yfpdrckyuxltvznqfqgh.supabase.co";
  // Delete exige a service key (RLS normalmente só libera insert pra anon key).
  const sbKey = env.SUPABASE_SERVICE_KEY || env.SUPABASE_ANON_KEY;
  if (!sbKey) {
    return new Response(JSON.stringify({ ok: false, error: "no_supabase_key" }), {
      status: 500,
      headers: { "content-type": "application/json", "Access-Control-Allow-Origin": "*" },
    });
  }

  try {
    const res = await fetch(`${sbUrl}/rest/v1/site_leads?id=eq.${encodeURIComponent(id)}`, {
      method: "DELETE",
      headers: {
        "apikey": sbKey,
        "Authorization": "Bearer " + sbKey,
        "Prefer": "return=minimal",
      },
    });

    if (!res.ok) {
      const err = await res.text().catch(() => "");
      return new Response(JSON.stringify({ ok: false, error: "supabase_" + res.status, detail: err.slice(0, 200) }), {
        status: 502,
        headers: { "content-type": "application/json", "Access-Control-Allow-Origin": "*" },
      });
    }

    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { "content-type": "application/json", "Access-Control-Allow-Origin": "*" },
    });
  } catch (e) {
    return new Response(JSON.stringify({ ok: false, error: "fetch_failed", detail: e.message }), {
      status: 502,
      headers: { "content-type": "application/json", "Access-Control-Allow-Origin": "*" },
    });
  }
}

// =====================================================================
// RAFFLE — sorteio ao vivo webinar
// =====================================================================

async function handleRaffleInsert(request, env) {
  const sbUrl = env.SUPABASE_URL || "https://yfpdrckyuxltvznqfqgh.supabase.co";
  // Mesma razão de saveToSupabase: `anon` não insere mais. (A tabela
  // webinar_raffle_entries também não existe mais no banco — esta rota é do
  // sorteio do webinar do Nigel, 09/07, e hoje falharia de qualquer forma.)
  const sbKey = env.SUPABASE_SERVICE_KEY || env.SUPABASE_ANON_KEY;
  if (!sbKey) return json({ ok: false, error: "not_configured" }, 500);

  let body = {};
  try { body = await request.json(); } catch (_) { return json({ ok: false, error: "invalid_json" }, 400); }

  const email = (body.email || "").trim().toLowerCase();
  if (!email || !email.includes("@")) return json({ ok: false, error: "invalid_email" }, 422);

  const webinar_slug = body.webinar_slug || "nigel-croft-0907";

  // Gera número do sorteio: conta inscritos + 1001 (começa em 1001)
  let raffle_number = 1001;
  try {
    const countRes = await fetch(
      `${sbUrl}/rest/v1/webinar_raffle_entries?select=id&webinar_slug=eq.${encodeURIComponent(webinar_slug)}`,
      { headers: { "apikey": sbKey, "Authorization": "Bearer " + sbKey, "Prefer": "count=exact" } }
    );
    const cr = countRes.headers.get("Content-Range") || "";
    const total = parseInt(cr.split("/")[1] || "0", 10);
    raffle_number = 1001 + total;
  } catch (_) {}

  try {
    const r = await fetch(`${sbUrl}/rest/v1/webinar_raffle_entries`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "apikey": sbKey,
        "Authorization": "Bearer " + sbKey,
        "Prefer": "return=representation",
      },
      body: JSON.stringify({
        webinar_slug,
        nome: body.nome || "",
        email,
        telefone: body.telefone || "",
        empresa: body.empresa || "",
        nps: body.nps != null ? parseInt(body.nps, 10) : null,
        raffle_number,
      }),
    });

    if (r.ok) {
      const data = await r.json().catch(() => [{}]);
      return json({ ok: true, raffle_number: (data[0] || {}).raffle_number || raffle_number });
    }

    const err = await r.text().catch(() => "");
    // Email duplicado → retorna número já cadastrado
    if (err.includes("raffle_email_webinar_idx") || err.includes("duplicate")) {
      // Busca número existente
      const existing = await fetch(
        `${sbUrl}/rest/v1/webinar_raffle_entries?select=raffle_number&email=eq.${encodeURIComponent(email)}&webinar_slug=eq.${encodeURIComponent(webinar_slug)}&limit=1`,
        { headers: { "apikey": sbKey, "Authorization": "Bearer " + sbKey } }
      );
      const ex = await existing.json().catch(() => []);
      return json({ ok: true, raffle_number: (ex[0] || {}).raffle_number || raffle_number, duplicate: true });
    }

    return json({ ok: false, error: err.slice(0, 120) }, 500);
  } catch (e) {
    return json({ ok: false, error: "fetch_failed" }, 500);
  }
}

async function handleRaffleRead(request, env) {
  const sbUrl = env.SUPABASE_URL || "https://yfpdrckyuxltvznqfqgh.supabase.co";
  const sbKey = env.SUPABASE_SERVICE_KEY;
  if (!sbKey) return json({ ok: false, error: "service_key_required" }, 401);

  const url = new URL(request.url);
  const token = url.searchParams.get("token") || "";
  const expected = env.LEADS_PASSWORD || "Templum@3321";
  if (token !== expected) return json({ ok: false, error: "unauthorized" }, 401);

  const webinar_slug = url.searchParams.get("webinar") || "nigel-croft-0907";

  try {
    const res = await fetch(
      `${sbUrl}/rest/v1/webinar_raffle_entries?select=*&webinar_slug=eq.${encodeURIComponent(webinar_slug)}&order=raffle_number.asc`,
      { headers: { "apikey": sbKey, "Authorization": "Bearer " + sbKey, "Prefer": "count=exact" } }
    );
    const data = await res.json();
    const total = parseInt((res.headers.get("Content-Range") || "").split("/")[1] || "0", 10);
    return json({ ok: true, data, total });
  } catch (e) {
    return json({ ok: false, error: "fetch_failed" }, 500);
  }
}

async function handleRaffleDraw(request, env) {
  const sbUrl = env.SUPABASE_URL || "https://yfpdrckyuxltvznqfqgh.supabase.co";
  const sbKey = env.SUPABASE_SERVICE_KEY;
  if (!sbKey) return json({ ok: false, error: "service_key_required" }, 401);

  let body = {};
  try { body = await request.json(); } catch (_) {}
  const token = body.token || "";
  const expected = env.LEADS_PASSWORD || "Templum@3321";
  if (token !== expected) return json({ ok: false, error: "unauthorized" }, 401);

  const webinar_slug = body.webinar_slug || "nigel-croft-0907";

  try {
    // Busca todos os participantes
    const res = await fetch(
      `${sbUrl}/rest/v1/webinar_raffle_entries?select=id,nome,email,raffle_number&webinar_slug=eq.${encodeURIComponent(webinar_slug)}&order=raffle_number.asc`,
      { headers: { "apikey": sbKey, "Authorization": "Bearer " + sbKey } }
    );
    const entries = await res.json();
    if (!entries.length) return json({ ok: false, error: "no_entries" }, 400);

    // Sorteia aleatoriamente
    const winner = entries[Math.floor(Math.random() * entries.length)];

    // Marca como vencedor no banco
    await fetch(
      `${sbUrl}/rest/v1/webinar_raffle_entries?id=eq.${winner.id}`,
      {
        method: "PATCH",
        headers: {
          "content-type": "application/json",
          "apikey": sbKey,
          "Authorization": "Bearer " + sbKey,
        },
        body: JSON.stringify({ winner: true }),
      }
    );

    return json({ ok: true, winner });
  } catch (e) {
    return json({ ok: false, error: "fetch_failed" }, 500);
  }
}

// =====================================================================
// PIPEDRIVE — busca por email (Status, Etapa, Motivo de Arquivamento)
// =====================================================================

async function handlePipedriveSearch(request, env) {
  const url = new URL(request.url);

  // Protege com a mesma senha da página de leads
  const token = url.searchParams.get("token") || "";
  const expected = env.LEADS_PASSWORD || "Templum@3321";
  if (token !== expected) return json({ ok: false, error: "unauthorized" }, 401);

  const email = (url.searchParams.get("email") || "").trim().toLowerCase();
  if (!email) return json({ ok: false, error: "email_required" }, 400);

  const PD_TOKEN = env.PIPEDRIVE_API_TOKEN;
  if (!PD_TOKEN) return json({ ok: false, error: "pipedrive_not_configured" }, 500);

  const BASE = "https://api.pipedrive.com/v1";

  try {
    // 1. Busca pessoa por email (exact_match)
    const searchRes = await fetch(
      `${BASE}/persons/search?term=${encodeURIComponent(email)}&fields=email&exact_match=true&api_token=${PD_TOKEN}`
    );
    const searchData = await searchRes.json();

    if (!searchData.data?.items?.length) {
      return json({ ok: true, found: false });
    }

    const personId = searchData.data.items[0].item.id;

    // 2. Busca negócios da pessoa (mais recente primeiro)
    const dealsRes = await fetch(
      `${BASE}/persons/${personId}/deals?sort=update_time+DESC&limit=10&api_token=${PD_TOKEN}`
    );
    const dealsData = await dealsRes.json();

    if (!dealsData.data?.length) {
      return json({ ok: true, found: true, person_id: personId, deals: [] });
    }

    // 3. Busca etapas para mapear stage_id → nome
    const stagesRes = await fetch(`${BASE}/stages?api_token=${PD_TOKEN}`);
    const stagesData = await stagesRes.json();
    const stageMap = {};
    (stagesData.data || []).forEach(s => { stageMap[s.id] = s.name; });

    const statusLabel = { open: "Em andamento", won: "Ganho", lost: "Perdido", deleted: "Deletado" };

    const deals = dealsData.data.map(d => ({
      id: d.id,
      title: d.title || "",
      status: statusLabel[d.status] || d.status,
      stage: stageMap[d.stage_id] || `Etapa ${d.stage_id}`,
      lost_reason: d.lost_reason || null,
      update_time: d.update_time,
    }));

    return json({ ok: true, found: true, person_id: personId, deals });
  } catch (e) {
    return json({ ok: false, error: "fetch_failed", detail: e.message }, 500);
  }
}

// =====================================================================
// PIPEDRIVE BATCH — busca múltiplos emails de uma vez (paginação /leads)
// =====================================================================

async function handlePipedriveBatch(request, env) {
  let body = {};
  try { body = await request.json(); } catch (_) { return json({ ok: false, error: "invalid_json" }, 400); }

  const token = body.token || "";
  const expected = env.LEADS_PASSWORD || "Templum@3321";
  if (token !== expected) return json({ ok: false, error: "unauthorized" }, 401);

  const emails = (body.emails || []).filter(Boolean).slice(0, 50); // máx 50 por batch
  if (!emails.length) return json({ ok: true, results: {} });

  const PD_TOKEN = env.PIPEDRIVE_API_TOKEN;
  if (!PD_TOKEN) return json({ ok: false, error: "pipedrive_not_configured" }, 500);

  const BASE = "https://api.pipedrive.com/v1";
  const statusLabel = { open: "Em andamento", won: "Ganho", lost: "Perdido", deleted: "Deletado" };

  try {
    // Busca estágios 1x — compartilhado por todos os emails
    const stagesRes = await fetch(`${BASE}/stages?api_token=${PD_TOKEN}`);
    const stagesData = await stagesRes.json();
    const stageMap = {};
    (stagesData.data || []).forEach(s => { stageMap[s.id] = s.name; });

    // Processa todos os emails em paralelo
    const results = {};
    await Promise.all(emails.map(async (email) => {
      try {
        const searchRes = await fetch(
          `${BASE}/persons/search?term=${encodeURIComponent(email)}&fields=email&exact_match=true&api_token=${PD_TOKEN}`
        );
        const searchData = await searchRes.json();

        if (!searchData.data?.items?.length) {
          results[email] = { found: false };
          return;
        }

        const personId = searchData.data.items[0].item.id;

        const dealsRes = await fetch(
          `${BASE}/persons/${personId}/deals?sort=update_time+DESC&limit=1&api_token=${PD_TOKEN}`
        );
        const dealsData = await dealsRes.json();

        if (!dealsData.data?.length) {
          results[email] = { found: true, no_deals: true };
          return;
        }

        const d = dealsData.data[0];
        results[email] = {
          found: true,
          status: statusLabel[d.status] || d.status,
          stage: stageMap[d.stage_id] || "",
          lost_reason: d.lost_reason || null,
        };
      } catch (_) {
        results[email] = { found: false, error: true };
      }
    }));

    return json({ ok: true, results });
  } catch (e) {
    return json({ ok: false, error: "fetch_failed", detail: e.message }, 500);
  }
}

// =====================================================================
// ASAAS — webhook de pagamento (produtos pagos, ex.: Planejamento Estratégico)
// =====================================================================

// paymentLink (Asaas) → evento (site_leads) de cada produto pago ativo.
// O id do link é o mesmo trecho depois de "asaas.com/c/" na URL de checkout.
const ASAAS_PRODUTOS = {
  "c87t7y02ktlsq407": "planejamento-estrategico-2027",
};

const ASAAS_EVENTOS_PAGAMENTO = new Set(["PAYMENT_CONFIRMED", "PAYMENT_RECEIVED"]);

async function handleAsaasWebhook(request, env) {
  // Autenticação: header customizado (definido por nós ao cadastrar o webhook no painel Asaas).
  const token = request.headers.get("asaas-access-token") || "";
  const expected = env.ASAAS_WEBHOOK_TOKEN || "";
  if (!expected || token !== expected) {
    return json({ ok: false, error: "unauthorized" }, 401);
  }

  let body = {};
  try { body = await request.json(); } catch (_) { return json({ ok: true }); }

  const event = body.event || "";
  const payment = body.payment || {};
  if (!ASAAS_EVENTOS_PAGAMENTO.has(event)) return json({ ok: true, skipped: "event" });

  const evento = ASAAS_PRODUTOS[payment.paymentLink];
  if (!evento) {
    console.error("[asaas-webhook] paymentLink não mapeado:", payment.paymentLink);
    return json({ ok: true, skipped: "payment_link" });
  }

  const sbUrl = env.SUPABASE_URL || "https://yfpdrckyuxltvznqfqgh.supabase.co";
  const sbKey = env.SUPABASE_SERVICE_KEY;
  if (!sbKey) return json({ ok: false, error: "no_supabase_key" }, 500);
  const sbHeaders = { apikey: sbKey, Authorization: "Bearer " + sbKey };

  // Idempotência — o Asaas reenvia webhook (at-least-once): se esse payment.id já
  // foi processado antes, não faz nada.
  try {
    const dup = await fetch(
      `${sbUrl}/rest/v1/site_leads?asaas_payment_id=eq.${encodeURIComponent(payment.id)}&select=id&limit=1`,
      { headers: sbHeaders }
    );
    const dupData = await dup.json().catch(() => []);
    if (Array.isArray(dupData) && dupData.length) return json({ ok: true, skipped: "duplicate" });
  } catch (e) {
    console.error("[asaas-webhook] falha ao checar duplicidade", e && e.message);
  }

  // O webhook não manda e-mail/nome — busca na API do Asaas pelo customer id.
  let customerEmail = "", customerName = "";
  try {
    const custRes = await fetch(`https://api.asaas.com/v3/customers/${payment.customer}`, {
      headers: {
        access_token: env.ASAAS_API_KEY || "",
        "User-Agent": "Templum-Site/1.0 (site-templum worker)",
      },
    });
    if (custRes.ok) {
      const cust = await custRes.json();
      customerEmail = (cust.email || "").trim().toLowerCase();
      customerName = cust.name || "";
    } else {
      console.error("[asaas-webhook] customers API respondeu", custRes.status);
    }
  } catch (e) {
    console.error("[asaas-webhook] falha ao buscar customer", e && e.message);
  }

  const pagamentoFields = {
    status_pagamento: "pago",
    valor_pago: payment.value ?? null,
    asaas_payment_id: payment.id,
    asaas_customer_id: payment.customer || null,
    data_pagamento: payment.confirmedDate || payment.paymentDate || new Date().toISOString(),
  };

  // Tenta casar com o lead 'pendente' que a pessoa criou preenchendo o form antes do checkout
  // (mesmo e-mail + mesmo evento). Se o e-mail digitado no Asaas for diferente do form, não casa.
  let matched = false;
  if (customerEmail) {
    try {
      const find = await fetch(
        `${sbUrl}/rest/v1/site_leads?email=eq.${encodeURIComponent(customerEmail)}&evento=eq.${encodeURIComponent(evento)}&order=created_at.desc&limit=1&select=id`,
        { headers: sbHeaders }
      );
      const rows = await find.json().catch(() => []);
      if (Array.isArray(rows) && rows.length) {
        const upd = await fetch(`${sbUrl}/rest/v1/site_leads?id=eq.${encodeURIComponent(rows[0].id)}`, {
          method: "PATCH",
          headers: { ...sbHeaders, "content-type": "application/json", Prefer: "return=minimal" },
          body: JSON.stringify(pagamentoFields),
        });
        matched = upd.ok;
        if (!upd.ok) console.error("[asaas-webhook] falha ao atualizar lead", await upd.text().catch(() => ""));
      }
    } catch (e) {
      console.error("[asaas-webhook] falha ao casar lead", e && e.message);
    }
  }

  // Sem lead correspondente (e-mail diferente do form, ou compra direta sem passar pelo form):
  // cria um registro novo, pra nenhum pagamento ficar invisível.
  if (!matched) {
    try {
      const ins = await fetch(`${sbUrl}/rest/v1/site_leads`, {
        method: "POST",
        headers: { ...sbHeaders, "content-type": "application/json", Prefer: "return=minimal" },
        body: JSON.stringify({
          nome: customerName, email: customerEmail, evento, pagina: "asaas-webhook",
          ...pagamentoFields,
        }),
      });
      if (!ins.ok) console.error("[asaas-webhook] falha ao criar lead de fallback", await ins.text().catch(() => ""));
    } catch (e) {
      console.error("[asaas-webhook] falha ao criar lead de fallback", e && e.message);
    }
  }

  return json({ ok: true, matched });
}

// ---- Descadastrar e-mail (Templum OS) --------------------------------------
// Fonte da verdade: tag `email-opt-out` em todo card do CRM daquele e-mail.
// Os Fluxos param na condicional de etiqueta. Página: /emails/descadastrar
const EMAIL_OPT_OUT_TAG = "email-opt-out";

function normalizeEmail(v) {
  return String(v || "").trim().toLowerCase();
}

async function hmacHex(secret, msg) {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(msg));
  return [...new Uint8Array(sig)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

function timingSafeEqual(a, b) {
  const x = String(a || "");
  const y = String(b || "");
  if (x.length !== y.length) return false;
  let out = 0;
  for (let i = 0; i < x.length; i++) out |= x.charCodeAt(i) ^ y.charCodeAt(i);
  return out === 0;
}

const PESQUISA_GF_TAG = "pesquisa-gf:respondida";
const PESQUISA_GF_GRUPO_TAG = "pesquisa-gf:grupo";
const PESQUISA_GF_FIELDS = new Set([
  "cf_gf_conhece_templum_os",
  "cf_gf_controle_financeiro",
  "cf_gf_atrapalha_numeros",
  "cf_gf_quer_sair_sabendo",
  "cf_gf_prioridade_meses",
  "cf_gf_faixa_receita",
  "cf_gf_investe_ferramenta",
  "cf_gf_quando_solucao",
  "cf_gf_comentario_live",
]);

function pesquisaGfValue(value) {
  if (Array.isArray(value)) {
    return value.map((v) => String(v || "").trim()).filter(Boolean).join(", ").slice(0, 4000);
  }
  return String(value || "").trim().slice(0, 4000);
}

function tagName(tag) {
  if (!tag) return "";
  if (typeof tag === "string") return tag;
  if (typeof tag === "object") return String(tag.name || tag.tag || tag.label || "").trim();
  return String(tag);
}

function leadTagList(lead) {
  const tags = lead && lead.tags;
  if (Array.isArray(tags)) return tags.map(tagName).map((t) => t.toLowerCase()).filter(Boolean);
  if (typeof tags === "string") return tags.split(",").map((t) => t.trim().toLowerCase()).filter(Boolean);
  return [];
}

function leadContactEmail(lead) {
  return normalizeEmail(lead && (lead.contact_email || lead.email));
}

function pickPesquisaGfLead(leads) {
  const mql = (leads || []).filter(isOpenCrmLead).filter((l) => l.pipeline_id === ORBIT_MQL_PIPELINE_ID);
  const campaign = mql.filter((l) => leadTagList(l).some((t) => t.includes("financeira") || t.includes("intervalo")));
  return campaign[0] || mql[0] || null;
}

async function resolvePesquisaGfLead(body, token, headers) {
  const leadId = String(body?.lead_id || "").trim();
  if (/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(leadId)) {
    return { leadId, fromGroup: false };
  }
  const origem = String(body?.origem || "").trim().toLowerCase();
  const email = normalizeEmail(body?.email);
  if (origem !== "grupo" || !email || !email.includes("@")) return { error: "lead_id", status: 400 };
  const rows = await crmSearchLeadsByEmail(token, email);
  const full = [];
  for (const row of rows.slice(0, 10)) {
    if (!row || !row.id) continue;
    if (row.pipeline_id) {
      full.push(row);
      continue;
    }
    const one = await fetch(`${ORBIT_BASE}/leads/${row.id}`, { headers });
    if (!one.ok) continue;
    const d = await one.json().catch(() => ({}));
    full.push(d.data || d.lead || d);
  }
  const chosen = pickPesquisaGfLead(full);
  if (!chosen || !chosen.id) return { error: "email_not_found", status: 404 };
  return { leadId: chosen.id, fromGroup: true };
}

async function handlePesquisaGf(request, env) {
  let body;
  try {
    body = await request.json();
  } catch (_) {
    return corsJson({ ok: false, error: "invalid_json" }, 400);
  }
  const incoming = body?.answers && typeof body.answers === "object" ? body.answers : {};
  const custom = {};
  for (const [key, value] of Object.entries(incoming)) {
    if (!PESQUISA_GF_FIELDS.has(key)) continue;
    const val = pesquisaGfValue(value);
    if (val) custom[key] = val;
  }
  if (!Object.keys(custom).length) return corsJson({ ok: false, error: "empty" }, 400);

  const token = env.ORBIT_CRM_API_KEY;
  if (!token) return corsJson({ ok: false, error: "not_configured" }, 500);
  const headers = {
    "content-type": "application/json",
    authorization: "Bearer " + token,
    accept: "application/json",
  };
  try {
    const resolved = await resolvePesquisaGfLead(body, token, headers);
    if (resolved.error) return corsJson({ ok: false, error: resolved.error }, resolved.status || 400);
    const leadId = resolved.leadId;
    const get = await fetch(`${ORBIT_BASE}/leads/${leadId}`, { headers });
    if (!get.ok) return corsJson({ ok: false, error: "lead_not_found" }, 404);
    const payload = await get.json().catch(() => ({}));
    const lead = payload.data || payload.lead || payload;
    const prev = lead.custom_fields && typeof lead.custom_fields === "object" ? lead.custom_fields : null;
    const tags = [PESQUISA_GF_TAG];
    if (resolved.fromGroup) tags.push(PESQUISA_GF_GRUPO_TAG);
    const patch = {
      tags: mergeLeadTags(lead.tags, tags),
      custom_fields: prev ? { ...prev, ...custom } : custom,
    };
    const res = await fetch(`${ORBIT_BASE}/leads/${leadId}`, {
      method: "PATCH",
      headers,
      body: JSON.stringify(patch),
    });
    if (!res.ok) {
      const e = await res.text().catch(() => "");
      return corsJson({ ok: false, error: String(e).slice(0, 180) }, 502);
    }
    return corsJson({ ok: true, lead_id: leadId });
  } catch (_) {
    return corsJson({ ok: false, error: "fetch_failed" }, 502);
  }
}

const PESQUISA_NE_TAG = "pesquisa-ne:respondida";
const PESQUISA_NE_TAG_NOVA_ERA = "nova era da iso";
const PESQUISA_NE_FIELDS = new Set([
  "cf_ne_momento_iso",
  "cf_ne_como_gerencia",
  "cf_ne_maior_desafio_sg",
  "cf_ne_descobrir_live",
  "cf_ne_pretende_investir",
]);

function namesLikelyMatch(a, b) {
  const na = String(a || "").trim().toLowerCase().replace(/\s+/g, " ");
  const nb = String(b || "").trim().toLowerCase().replace(/\s+/g, " ");
  if (!na || !nb) return false;
  if (na === nb) return true;
  return na.includes(nb) || nb.includes(na);
}

function pickPesquisaNeLead(leads, nome) {
  const open = (leads || []).filter(isOpenCrmLead);
  const tagged = open.filter((l) => leadTagList(l).includes(PESQUISA_NE_TAG_NOVA_ERA));
  const taggedLives = tagged.filter((l) => l.pipeline_id === ORBIT_LIVES_PIPELINE_ID);
  const lives = open.filter((l) => l.pipeline_id === ORBIT_LIVES_PIPELINE_ID);
  const taggedMql = tagged.filter((l) => l.pipeline_id === ORBIT_MQL_PIPELINE_ID);
  const pool = taggedLives.length ? taggedLives : (lives.length ? lives : (taggedMql.length ? taggedMql : []));
  if (!pool.length) return null;
  if (nome) {
    const byName = pool.find((l) => namesLikelyMatch(l.contact_name || l.title, nome));
    if (byName) return byName;
  }
  return pool[0];
}

async function resolvePesquisaNeLead(body, token, headers) {
  const leadId = String(body?.lead_id || "").trim();
  if (/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(leadId)) {
    return { leadId, fromLookup: false };
  }
  const email = normalizeEmail(body?.email);
  const nome = String(body?.nome || "").trim();
  if (!email || !email.includes("@") || !nome) return { error: "identity", status: 400 };
  const rows = await crmSearchLeadsByEmail(token, email);
  const full = [];
  for (const row of rows.slice(0, 10)) {
    if (!row || !row.id) continue;
    if (row.pipeline_id && Array.isArray(row.tags)) {
      full.push(row);
      continue;
    }
    const one = await fetch(`${ORBIT_BASE}/leads/${row.id}`, { headers });
    if (!one.ok) continue;
    const d = await one.json().catch(() => ({}));
    full.push(d.data || d.lead || d);
  }
  const chosen = pickPesquisaNeLead(full, nome);
  if (!chosen || !chosen.id) return { error: "email_not_found", status: 404 };
  return { leadId: chosen.id, fromLookup: true, nome };
}

async function handlePesquisaNe(request, env) {
  let body;
  try {
    body = await request.json();
  } catch (_) {
    return corsJson({ ok: false, error: "invalid_json" }, 400);
  }
  const incoming = body?.answers && typeof body.answers === "object" ? body.answers : {};
  const custom = {};
  for (const [key, value] of Object.entries(incoming)) {
    if (!PESQUISA_NE_FIELDS.has(key)) continue;
    const val = pesquisaGfValue(value);
    if (val) custom[key] = val;
  }
  if (Object.keys(custom).length < 5) return corsJson({ ok: false, error: "empty" }, 400);

  const token = env.ORBIT_CRM_API_KEY;
  if (!token) return corsJson({ ok: false, error: "not_configured" }, 500);
  const headers = {
    "content-type": "application/json",
    authorization: "Bearer " + token,
    accept: "application/json",
  };
  try {
    const resolved = await resolvePesquisaNeLead(body, token, headers);
    if (resolved.error) return corsJson({ ok: false, error: resolved.error }, resolved.status || 400);
    const leadId = resolved.leadId;
    const get = await fetch(`${ORBIT_BASE}/leads/${leadId}`, { headers });
    if (!get.ok) return corsJson({ ok: false, error: "lead_not_found" }, 404);
    const payload = await get.json().catch(() => ({}));
    const lead = payload.data || payload.lead || payload;
    const prev = lead.custom_fields && typeof lead.custom_fields === "object" ? lead.custom_fields : null;
    const nome = String(body?.nome || resolved.nome || "").trim();
    const patch = {
      tags: mergeLeadTags(lead.tags, [PESQUISA_NE_TAG]),
      custom_fields: prev ? { ...prev, ...custom } : custom,
    };
    if (nome && !String(lead.contact_name || "").trim()) patch.contact_name = nome;
    const res = await fetch(`${ORBIT_BASE}/leads/${leadId}`, {
      method: "PATCH",
      headers,
      body: JSON.stringify(patch),
    });
    if (!res.ok) {
      const e = await res.text().catch(() => "");
      return corsJson({ ok: false, error: String(e).slice(0, 180) }, 502);
    }
    return corsJson({ ok: true, lead_id: leadId });
  } catch (_) {
    return corsJson({ ok: false, error: "fetch_failed" }, 502);
  }
}

function mergeLeadTags(existing, incoming) {
  const set = new Set((existing || []).map(tagName).filter(Boolean));
  for (const t of incoming) if (t) set.add(t);
  let tags = [...set];
  if (tags.length > 20) {
    const rest = tags.filter((t) => t !== EMAIL_OPT_OUT_TAG);
    tags = [EMAIL_OPT_OUT_TAG, ...rest].slice(0, 20);
  }
  return tags;
}

async function verifyOptOutSig(env, email, sig) {
  if (!sig) return true;
  const secret = env.UNSUB_HMAC_SECRET || env.ORBIT_CRM_API_KEY || "";
  if (!secret) return false;
  const expected = await hmacHex(secret, normalizeEmail(email));
  return timingSafeEqual(expected, String(sig).toLowerCase());
}

async function crmSearchLeadsByEmail(token, email) {
  const r = await fetch(
    `${ORBIT_BASE}/leads/search?term=${encodeURIComponent(email)}&limit=50`,
    { headers: { authorization: "Bearer " + token, accept: "application/json" } },
  );
  if (!r.ok) return [];
  const j = await r.json().catch(() => ({}));
  const rows = j.data || j.leads || [];
  const full = [];
  for (const lead of rows.slice(0, 15)) {
    if (!lead || !lead.id) continue;
    const hasEmail = !!leadContactEmail(lead);
    const hasTags = Array.isArray(lead.tags) && lead.tags.some((t) => tagName(t));
    let row = lead;
    if (!hasEmail || !hasTags || !lead.pipeline_id) {
      const one = await fetch(`${ORBIT_BASE}/leads/${lead.id}`, {
        headers: { authorization: "Bearer " + token, accept: "application/json" },
      });
      if (one.ok) {
        const d = await one.json().catch(() => ({}));
        row = d.data || d.lead || d;
      }
    }
    if (leadContactEmail(row) === email) full.push(row);
  }
  return full;
}

async function tagCrmLeadsOptOut(token, leads) {
  const headers = {
    authorization: "Bearer " + token,
    "content-type": "application/json",
    accept: "application/json",
  };
  const tagged = [];
  const errors = [];
  for (const lead of leads) {
    if (!lead.id) continue;
    const tags = mergeLeadTags(lead.tags, [EMAIL_OPT_OUT_TAG]);
    const res = await fetch(`${ORBIT_BASE}/leads/${lead.id}`, {
      method: "PATCH",
      headers,
      body: JSON.stringify({ tags }),
    });
    if (res.ok) tagged.push({ id: lead.id, pipeline_id: lead.pipeline_id || null });
    else errors.push({ id: lead.id, status: res.status });
  }
  return { tagged, errors };
}

const TAG_DIAGNOSTICO_NOVA_ERA = "solicitou diagnóstico nova era";

async function addMailchimpTagOnly(email, env, tagName) {
  if (!env.MAILCHIMP_API_KEY || !env.MAILCHIMP_LIST_ID) {
    return { ok: false, skipped: true, reason: "not_configured" };
  }
  const dc = env.MAILCHIMP_API_KEY.split("-")[1];
  if (!dc) return { ok: false, skipped: true, reason: "invalid_key" };
  const auth = "Basic " + btoa("anystring:" + env.MAILCHIMP_API_KEY);
  const headers = { "content-type": "application/json", authorization: auth };
  const hash = md5hex(email);
  const memberUrl = `https://${dc}.api.mailchimp.com/3.0/lists/${env.MAILCHIMP_LIST_ID}/members/${hash}`;
  try {
    const existing = await fetch(memberUrl, { headers });
    if (existing.status === 404) {
      const created = await fetch(
        `https://${dc}.api.mailchimp.com/3.0/lists/${env.MAILCHIMP_LIST_ID}/members`,
        {
          method: "POST",
          headers,
          body: JSON.stringify({ email_address: email, status: "subscribed", tags: [tagName] }),
        },
      );
      if (created.ok) return { ok: true, created: true };
      const e = await created.json().catch(() => ({}));
      return { ok: false, error: e.title || "mailchimp_error" };
    }
    if (!existing.ok) {
      const e = await existing.json().catch(() => ({}));
      return { ok: false, error: e.title || "mailchimp_error" };
    }
    const member = await existing.json().catch(() => ({}));
    if (member.status === "unsubscribed" || member.status === "cleaned" || member.status === "archived") {
      return { ok: true, skipped: true, reason: member.status };
    }
    const tagged = await fetch(`${memberUrl}/tags`, {
      method: "POST",
      headers,
      body: JSON.stringify({ tags: [{ name: tagName, status: "active" }] }),
    });
    if (tagged.ok) return { ok: true };
    const e = await tagged.json().catch(() => ({}));
    return { ok: false, error: e.title || "mailchimp_error" };
  } catch (e) {
    return { ok: false, error: "fetch_failed" };
  }
}

async function addManyChatTagOnly(phone, email, env, tagName) {
  const token = env.MANYCHAT_API_KEY;
  if (!token) return { ok: false, skipped: true, reason: "not_configured" };
  const headers = { "content-type": "application/json", authorization: "Bearer " + token };
  try {
    let subscriberId = null;
    const e164 = toE164BR(phone);
    if (e164) subscriberId = await findManyChatSubscriberByPhone(e164, headers);
    if (!subscriberId && email) {
      const r = await fetch(
        `${MC_BASE}/fb/subscriber/findBySystemField?email=${encodeURIComponent(email)}`,
        { headers },
      ).catch(() => null);
      if (r && r.ok) {
        const d = await r.json().catch(() => ({}));
        if (d.data && !Array.isArray(d.data) && d.data.id) subscriberId = d.data.id;
      }
    }
    if (!subscriberId) return { ok: true, skipped: true, reason: "no_subscriber" };
    const tagged = await fetch(`${MC_BASE}/fb/subscriber/addTagByName`, {
      method: "POST",
      headers,
      body: JSON.stringify({ subscriber_id: subscriberId, tag_name: tagName }),
    });
    if (tagged.ok) return { ok: true, subscriber_id: subscriberId };
    const e = await tagged.json().catch(() => ({}));
    return { ok: false, error: e.message || e.title || "manychat_error" };
  } catch (e) {
    return { ok: false, error: "fetch_failed" };
  }
}

async function handleTagDiagnosticoNovaEra(request, env) {
  const expected = env.MAILCHIMP_TAG_WEBHOOK_SECRET || "";
  if (!expected) return json({ ok: false, error: "not_configured" }, 500);
  const got = request.headers.get("X-Fluxos-Secret") || "";
  if (!timingSafeEqual(got, expected)) return json({ ok: false, error: "unauthorized" }, 401);
  let body = {};
  try { body = await request.json(); } catch (_) { body = {}; }
  const email = normalizeEmail(body.email || body.contact_email);
  const phone = body.phone || body.contact_phone || body.telefone || "";
  if (!email.includes("@")) return json({ ok: false, error: "invalid_email" }, 400);
  const [mailchimp, manychat] = await Promise.all([
    addMailchimpTagOnly(email, env, TAG_DIAGNOSTICO_NOVA_ERA),
    addManyChatTagOnly(phone, email, env, TAG_DIAGNOSTICO_NOVA_ERA),
  ]);
  const ok = !!(mailchimp.ok || manychat.ok);
  return json({ ok, mailchimp, manychat }, ok ? 200 : 502);
}

async function unsubMailchimp(email, env) {
  if (!env.MAILCHIMP_API_KEY || !env.MAILCHIMP_LIST_ID) {
    return { ok: false, skipped: true, reason: "not_configured" };
  }
  const dc = env.MAILCHIMP_API_KEY.split("-")[1];
  if (!dc) return { ok: false, skipped: true, reason: "invalid_key" };
  const hash = md5hex(email);
  const auth = "Basic " + btoa("anystring:" + env.MAILCHIMP_API_KEY);
  try {
    const r = await fetch(
      `https://${dc}.api.mailchimp.com/3.0/lists/${env.MAILCHIMP_LIST_ID}/members/${hash}`,
      {
        method: "PATCH",
        headers: { "content-type": "application/json", authorization: auth },
        body: JSON.stringify({ status: "unsubscribed" }),
      },
    );
    if (r.ok) return { ok: true };
    if (r.status === 404) return { ok: true, skipped: true, reason: "not_on_list" };
    const e = await r.json().catch(() => ({}));
    return { ok: false, error: e.title || "mailchimp_error" };
  } catch (e) {
    return { ok: false, error: "fetch_failed" };
  }
}

// GET /api/email-opt-out?email=&token=  → link para colar no Fluxo (teste)
async function handleEmailOptOutLink(request, env) {
  const url = new URL(request.url);
  const pass = url.searchParams.get("token") || "";
  const expected = env.LEADS_PASSWORD || "Templum@3321";
  if (pass !== expected) return json({ ok: false, error: "unauthorized" }, 401);
  const email = normalizeEmail(url.searchParams.get("email"));
  if (!email.includes("@")) return json({ ok: false, error: "invalid_email" }, 400);
  const secret = env.UNSUB_HMAC_SECRET || env.ORBIT_CRM_API_KEY || "";
  if (!secret) return json({ ok: false, error: "missing_secret" }, 500);
  const s = await hmacHex(secret, email);
  const page = `https://templum.com.br/emails/descadastrar?e=${encodeURIComponent(email)}&s=${s}`;
  return json({ ok: true, email, url: page, fluxos_sem_assinatura: `https://templum.com.br/emails/descadastrar?e={{email}}` });
}

// POST /api/email-opt-out  { email, s? }
async function handleEmailOptOut(request, env) {
  let body = {};
  try {
    body = await request.json();
  } catch (_) {
    body = {};
  }
  const url = new URL(request.url);
  const email = normalizeEmail(body.email || url.searchParams.get("e"));
  const sig = String(body.s || url.searchParams.get("s") || "").trim();
  if (!email.includes("@")) return json({ ok: false, error: "invalid_email" }, 400);
  if (!(await verifyOptOutSig(env, email, sig))) {
    return json({ ok: false, error: "invalid_link" }, 403);
  }

  const token = env.ORBIT_CRM_API_KEY;
  let crm = { tagged: [], errors: [], found: 0 };
  if (token) {
    const leads = await crmSearchLeadsByEmail(token, email);
    const tagged = await tagCrmLeadsOptOut(token, leads);
    crm = { found: leads.length, ...tagged };
  }

  const mailchimp = await unsubMailchimp(email, env);

  return json({
    ok: true,
    tag: EMAIL_OPT_OUT_TAG,
    crm,
    mailchimp,
  });
}

function leadHasOptOut(lead) {
  return (lead.tags || []).map((t) => String(t).toLowerCase()).includes(EMAIL_OPT_OUT_TAG);
}

// GET/POST /api/email-opt-out/status — o Fluxo consulta isto ANTES de cada envio.
// 200 = pode mandar. 409 = tem email-opt-out, o passo webhook falha e o fluxo para.
async function handleEmailOptOutStatus(request, env) {
  let body = {};
  if (request.method === "POST") {
    try {
      body = await request.json();
    } catch (_) {
      body = {};
    }
  }
  const url = new URL(request.url);
  const email = normalizeEmail(
    body.email || body.email_alt || body.contact_email || url.searchParams.get("e") || url.searchParams.get("email"),
  );
  const leadId = String(body.lead_id || body.id || url.searchParams.get("lead_id") || "").trim();
  const token = env.ORBIT_CRM_API_KEY;
  if (!token) return json({ ok: false, error: "not_configured" }, 500);

  try {
    let leads = [];
    if (email.includes("@")) {
      leads = await crmSearchLeadsByEmail(token, email);
    } else if (leadId) {
      const r = await fetch(`${ORBIT_BASE}/leads/${leadId}`, {
        headers: { authorization: "Bearer " + token, accept: "application/json" },
      });
      if (r.ok) {
        const j = await r.json().catch(() => ({}));
        const one = j.data || j.lead || j;
        if (one && one.id) leads = [one];
      }
    } else {
      return json({ ok: true, allowed: true, skipped: true, reason: "no_email" });
    }
    if (leads.some(leadHasOptOut)) {
      return json({ ok: true, allowed: false }, 409);
    }
    return json({ ok: true, allowed: true });
  } catch (e) {
    return json({ ok: false, error: "fetch_failed" }, 500);
  }
}
