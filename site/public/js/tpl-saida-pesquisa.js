/*! tpl-saida-pesquisa — popup de saída das LPs (espelho de SaidaPesquisa.astro) */
(function () {
  if (window.__tplSaida) return;
  window.__tplSaida = 1;
  var cfg = window.__TPL_SAIDA_CFG || {};
  var sxCopia = {"motivos":{"pesquisando":{"label":"Ainda estou só pesquisando","pergunta":"O que ainda falta para você decidir?","fecho":"Quando a prioridade apertar, a proposta mostra o caminho. Sem compromisso nessa conversa.","cta":false,"detalhes":[["comparar","Quero comparar com outras consultorias"],["prazo","Quero entender o prazo até certificar"],["estudando","Só estou estudando a norma"]]},"preco":{"label":"Queria o preço antes de cadastrar","pergunta":"O que você precisava ver sobre o preço?","fecho":"A conversa para montar a proposta não tem custo. O valor do projeto só entra na proposta, depois da conversa.","cta":true,"detalhes":[["faixa","Queria uma faixa de investimento antes de falar com alguém"],["caro","Achei que ia ser caro demais"],["diretoria","Preciso levar um número para a diretoria"]]},"depois":{"label":"Não ficou claro o que acontece depois","pergunta":"O que ficou confuso?","fecho":"Quem pede a proposta recebe uma conversa com um especialista. Sem contrato nessa etapa.","cta":true,"detalhes":[["ligacao","Não quero que alguém me ligue agora"],["tempo","Não entendi quanto tempo leva até a proposta"],["compromisso","Não ficou claro se tem custo ou compromisso"]]},"momento":{"label":"Não é o momento da minha empresa","pergunta":"O que te fez deixar para depois?","fecho":"Tudo bem adiar. Quando fizer sentido, a proposta continua no topo da página.","cta":false,"detalhes":[["prioridade","A certificação ainda não é prioridade"],["contrato","Estou esperando um contrato ou uma licitação"],["equipe","Falta gente na equipe para tocar isso"]]},"confianca":{"label":"Faltou confiança para deixar meus dados","pergunta":"O que faltou para você confiar?","fecho":"A garantia está em contrato: se a empresa cumprir as etapas e não certificar, devolvemos 200% do valor.","cta":true,"detalhes":[["cases","Queria ver cases do meu setor"],["marca","Não conhecia a Templum"],["garantia","A garantia não ficou clara"]]},"formulario":{"label":"O formulário pediu coisa demais","pergunta":"O que pesou na hora de preencher?","fecho":"Se o formulário pesou, a gente vai enxugar. O cadastro existe para um especialista te responder.","cta":true,"detalhes":[["telefone","Pediu telefone cedo demais"],["campos","Eram muitos campos"],["whatsapp","Prefiro chamar no WhatsApp"]]},"falar":{"label":"Quero falar com alguém antes de cadastrar","pergunta":"Como você prefere continuar?","fecho":"Dá para pedir a proposta e a conversa começa por ali. Sem contrato nessa etapa.","cta":true,"detalhes":[["ligar","Prefiro que alguém me explique por telefone"],["whatsapp_agora","Prefiro continuar no WhatsApp"],["reuniao","Quero marcar uma conversa, sem formulário"]]},"ja_tem":{"label":"Já estou resolvendo a certificação","pergunta":"Em que ponto você está?","fecho":"Se quiser um segundo olhar, a proposta continua no topo da página.","cta":false,"detalhes":[["consultoria","Já tenho uma consultoria"],["processo","Já começamos a certificação"],["interno","Vamos tocar isso com a equipe interna"]]},"curiosidade":{"label":"Entrei por curiosidade, não para contratar","pergunta":"O que você buscava nesta página?","fecho":"Obrigado por dizer. A proposta fica no topo, se um dia a empresa for contratar.","cta":false,"detalhes":[["conteudo","Queria conteúdo, não um cadastro"],["anuncio","O anúncio me trouxe, mas não era isso"],["norma_solta","Queria só entender a norma"]]},"outro":{"label":"Outro motivo","pergunta":"Conta em uma frase o que te fez sair.","fecho":"Obrigado por escrever. Isso entra no ajuste da página.","cta":false,"detalhes":[]}},"subSaida":"Você ia sair sem pedir a proposta. Qual frase é a sua?","ctaPedir":"Pedir a proposta","ctaTopo":"Se mudar de ideia, a proposta está no topo da página"};
  var norma = cfg.norma || "esta certificação";

  var root = document.querySelector("[data-sx]");
  if (!root) {
    root = document.createElement("div");
    root.className = "sx";
    root.setAttribute("data-sx", "");
    root.setAttribute("data-norma", norma);
    root.hidden = true;
    root.innerHTML = "\n  <div class=\"sx-overlay\" data-sx-overlay>\n    <div class=\"sx-card\" data-sx-card role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"sx-title\">\n      <button type=\"button\" class=\"sx-x\" data-sx-close aria-label=\"Fechar\"><span aria-hidden=\"true\">×</span></button>\n      <p class=\"sx-kicker\" data-sx-kicker></p>\n      <div class=\"sx-dots\" data-sx-dots aria-hidden=\"true\"><span></span><span></span></div>\n      <h2 id=\"sx-title\" class=\"sx-title\" data-sx-title></h2>\n      <p class=\"sx-sub\" data-sx-sub></p>\n      <div class=\"sx-options\" data-sx-options></div>\n      <div class=\"sx-free\" data-sx-free hidden>\n        <label class=\"sx-label\" for=\"sx-comentario\">Seu motivo</label>\n        <textarea id=\"sx-comentario\" data-sx-comentario maxlength=\"400\" rows=\"3\" placeholder=\"Uma frase já basta.\"></textarea>\n        <button type=\"button\" class=\"sx-send\" data-sx-send>Enviar o motivo</button>\n      </div>\n      <a class=\"sx-cta\" data-sx-cta href=\"#form\" hidden></a>\n      <button type=\"button\" class=\"sx-later\" data-sx-later>Agora não</button>\n    </div>\n  </div>";
    document.body.appendChild(root);
  }
  root.setAttribute("data-norma", norma);
  if (!sxCopia || !sxCopia.motivos) return;

  var MOTIVOS = sxCopia.motivos;
  var SUB_SAIDA = sxCopia.subSaida;
  var CTA_PEDIR = sxCopia.ctaPedir;
  var CTA_TOPO = sxCopia.ctaTopo;
  var ANGULOS = [
    { id: "momento", nome: "Momento de compra", ids: ["pesquisando", "preco", "momento"] },
    { id: "pagina", nome: "Clareza da página", ids: ["depois", "confianca", "formulario"] },
    { id: "proximo", nome: "Próximo passo", ids: ["falar", "ja_tem", "curiosidade"] }
  ];
  function horaBrasilia() {
    try {
      var parts = new Intl.DateTimeFormat("en-US", { timeZone: "America/Sao_Paulo", hour: "numeric", hourCycle: "h23" }).formatToParts(new Date());
      var h = parts.filter(function (p) { return p.type === "hour"; })[0];
      var n = parseInt(h && h.value, 10);
      if (n === 24) n = 0;
      if (n >= 0 && n <= 23) return n;
    } catch (_) {}
    return new Date().getHours();
  }
  function anguloDaHora() { return ANGULOS[horaBrasilia() % ANGULOS.length]; }

  var kicker = root.querySelector("[data-sx-kicker]");
  var dots = root.querySelectorAll("[data-sx-dots] span");
  var title = root.querySelector("[data-sx-title]");
  var sub = root.querySelector("[data-sx-sub]");
  var options = root.querySelector("[data-sx-options]");
  var free = root.querySelector("[data-sx-free]");
  var comentario = root.querySelector("[data-sx-comentario]");
  var sendBtn = root.querySelector("[data-sx-send]");
  var cta = root.querySelector("[data-sx-cta]");
  var alvoForm = document.getElementById("form") || document.getElementById("contato") || document.getElementById("proposta") || document.getElementById("lead-form");
  if (cta && alvoForm) cta.setAttribute("href", "#" + alvoForm.id);
  var later = root.querySelector("[data-sx-later]");
  var card = root.querySelector("[data-sx-card]");

  var LOCK = "tpl_saida_ate";
  var CID = "tpl_saida_cid";
  var SESSAO = "tpl_saida_viu";
  var force = /(?:\?|&)saida=1(?:&|$)/.test(location.search);
  var start = Date.now();
  var maxScroll = 0;
  var formStarted = false;
  var shown = false;
  var answered = false;
  var semMouse = window.matchMedia("(hover: none)").matches || window.matchMedia("(max-width: 820px)").matches;
  var state = { motivo: "", detalhe: "", comentario: "", gatilho: "", angulo: "" };

  function uuid() {
    if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (c) {
      var r = Math.random() * 16 | 0;
      return (c === "x" ? r : (r & 0x3 | 0x8)).toString(16);
    });
  }
  function cid() {
    var id = "";
    try { id = localStorage.getItem(CID) || ""; } catch (_) {}
    if (!id) { id = uuid(); try { localStorage.setItem(CID, id); } catch (_) {} }
    return id;
  }
  function locked() {
    if (force) return false;
    try {
      var ate = parseInt(localStorage.getItem(LOCK) || "0", 10);
      if (ate && Date.now() < ate) return true;
      if (ate && Date.now() >= ate) { localStorage.removeItem(LOCK); localStorage.removeItem(CID); }
      if (sessionStorage.getItem(SESSAO) === "1") return true;
    } catch (_) {}
    return false;
  }
  function lockSession() { try { sessionStorage.setItem(SESSAO, "1"); } catch (_) {} }
  function lockLong() {
    try { localStorage.setItem(LOCK, String(Date.now() + 60 * 24 * 60 * 60 * 1000)); } catch (_) {}
    lockSession();
  }
  function formDirty() {
    var nodes = document.querySelectorAll("form[data-trk-event='lead'] input, form[data-trk-event='lead'] select, form[data-trk-event='lead'] textarea");
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (!el.name || el.type === "hidden" || el.name === "norma") continue;
      if ((el.value || "").trim()) return true;
    }
    return false;
  }
  function leadEnviado() {
    try { if (sessionStorage.getItem("tpl_lead_pending")) return true; } catch (_) {}
    var forms = document.querySelectorAll("form[data-trk-event='lead']");
    for (var i = 0; i < forms.length; i++) {
      if (forms[i].dataset.leadSubmitted === "1") return true;
    }
    return false;
  }
  function track(name, params) {
    if (typeof window.gtag !== "function") return;
    try { window.gtag("event", name, params || {}); } catch (_) {}
  }
  function salvar() {
    var attrib = (window.__tplAttrib && window.__tplAttrib()) || {};
    var body = {
      client_id: cid(), pagina: location.pathname, norma: norma,
      motivo: state.motivo, detalhe: state.detalhe || "", comentario: (state.comentario || "").slice(0, 400),
      gatilho: state.angulo ? state.gatilho + "|" + state.angulo : state.gatilho,
      dispositivo: semMouse ? "mobile" : "desktop",
      tempo_s: Math.max(0, Math.round((Date.now() - start) / 1000)),
      rolagem_pct: maxScroll, form_iniciado: formStarted,
      utm_source: attrib.utm_source || "", utm_medium: attrib.utm_medium || "",
      utm_campaign: attrib.utm_campaign || "", utm_content: attrib.utm_content || "",
      utm_term: attrib.utm_term || "", gclid: attrib.gclid || ""
    };
    try {
      fetch("/api/saida", { method: "POST", headers: { "Content-Type": "application/json" }, keepalive: true, body: JSON.stringify(body) }).catch(function () {});
    } catch (_) {}
  }
  function setDots(step) {
    dots.forEach(function (dot, i) { dot.classList.toggle("is-on", step === 2 || i < step); });
    root.querySelector("[data-sx-dots]").hidden = step === 0;
  }
  function clearOptions() { options.innerHTML = ""; options.hidden = false; free.hidden = true; }
  function addOption(id, label, onClick) {
    var btn = document.createElement("button");
    btn.type = "button"; btn.className = "sx-opt"; btn.textContent = label;
    btn.addEventListener("click", function () { onClick(id, label); });
    options.appendChild(btn);
  }
  function showStep1() {
    setDots(1); kicker.textContent = norma;
    title.textContent = "Por que você não se cadastrou?";
    sub.textContent = SUB_SAIDA; cta.hidden = true; later.hidden = false; later.textContent = "Agora não";
    clearOptions();
    var ids = (state.angulo && ANGULOS.filter(function (a) { return a.id === state.angulo; })[0] || anguloDaHora()).ids.concat(["outro"]);
    ids.forEach(function (id) {
      addOption(id, MOTIVOS[id].label, function () {
        state.motivo = id; answered = true;
        if (state.gatilho !== "preview") lockLong(); else lockSession();
        salvar(); track("saida_motivo", { motivo: id, angulo: state.angulo, page: location.pathname });
        showStep2();
      });
    });
  }
  function showThanks() {
    var item = MOTIVOS[state.motivo] || MOTIVOS.outro;
    setDots(0); kicker.textContent = "Anotado";
    title.textContent = "Obrigado por falar direto.";
    sub.textContent = item.fecho; options.hidden = true; free.hidden = true; later.hidden = false; later.textContent = "Fechar";
    if (item.cta) { cta.hidden = false; cta.textContent = CTA_PEDIR; cta.classList.add("sx-cta--btn"); }
    else { cta.hidden = false; cta.textContent = CTA_TOPO; cta.classList.remove("sx-cta--btn"); }
  }
  function showStep2() {
    var item = MOTIVOS[state.motivo]; if (!item) return;
    setDots(2); kicker.textContent = "Mais uma, e acabou";
    title.textContent = item.pergunta;
    sub.textContent = item.detalhes.length ? "Escolhe a mais próxima." : "Pode ser curto.";
    cta.hidden = true; later.hidden = false; later.textContent = "Agora não"; clearOptions();
    if (!item.detalhes.length) { options.hidden = true; free.hidden = false; comentario.value = ""; comentario.focus(); return; }
    item.detalhes.forEach(function (pair) {
      addOption(pair[0], pair[1], function (id) {
        state.detalhe = id; salvar();
        track("saida_detalhe", { motivo: state.motivo, detalhe: id, page: location.pathname });
        showThanks();
      });
    });
  }
  function open(gatilho) {
    if (shown || locked() || formDirty() || leadEnviado()) return;
    shown = true; state.gatilho = gatilho; state.angulo = anguloDaHora().id;
    root.hidden = false; document.documentElement.style.overflow = "hidden"; showStep1();
    track("saida_vista", { gatilho: gatilho, angulo: state.angulo, page: location.pathname, dispositivo: semMouse ? "mobile" : "desktop" });
    var first = options.querySelector("button"); if (first) first.focus();
  }
  function close(motivoFecho) {
    if (root.hidden) return;
    root.hidden = true; document.documentElement.style.overflow = ""; lockSession();
    if (!answered) track("saida_fechou", { etapa: "sem_resposta", page: location.pathname });
    else if (motivoFecho) track("saida_fechou", { etapa: motivoFecho, page: location.pathname });
  }

  root.querySelector("[data-sx-overlay]").addEventListener("click", function (e) { if (e.target === e.currentTarget) close("overlay"); });
  root.querySelector("[data-sx-close]").addEventListener("click", function () { close("x"); });
  later.addEventListener("click", function () { close("agora_nao"); });
  sendBtn.addEventListener("click", function () {
    state.comentario = (comentario.value || "").trim(); salvar();
    track("saida_detalhe", { motivo: state.motivo, detalhe: "texto", page: location.pathname });
    showThanks();
  });
  cta.addEventListener("click", function (e) {
    e.preventDefault();
    track("saida_volta_form", { motivo: state.motivo, page: location.pathname });
    close("cta");
    var abre = document.querySelector("[data-abre-form]");
    if (abre) { try { abre.click(); } catch (_) {} }
    else {
      var el = document.getElementById("form") || document.getElementById("contato") || document.getElementById("proposta") || document.getElementById("lead-form");
      if (el && el.scrollIntoView) el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    var input = document.querySelector("form[data-trk-event='lead'] input[name='nome'], form[data-trk-event='lead'] input[name='name']");
    if (input) setTimeout(function () { input.focus(); }, 400);
  });
  document.addEventListener("keydown", function (e) {
    if (root.hidden) return;
    if (e.key === "Escape") { close("esc"); return; }
    if (e.key !== "Tab") return;
    var nodes = card.querySelectorAll("button, textarea, a");
    var list = [];
    for (var i = 0; i < nodes.length; i++) { if (nodes[i].closest("[hidden]")) continue; list.push(nodes[i]); }
    if (!list.length) return;
    var first = list[0], last = list[list.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  document.addEventListener("focusin", function (e) {
    var t = e.target;
    if (t && t.closest && t.closest("form[data-trk-event='lead']")) formStarted = true;
  });
  window.addEventListener("scroll", function () {
    var h = document.documentElement.scrollHeight - window.innerHeight;
    if (h <= 0) return;
    var pct = Math.round((window.scrollY / h) * 100);
    if (pct > maxScroll) maxScroll = Math.min(100, pct);
  }, { passive: true });

  if (force) setTimeout(function () { open("preview"); }, 700);
  else if (!semMouse) {
    setTimeout(function () {
      document.documentElement.addEventListener("mouseleave", function (e) {
        if (e.clientY > 0) return;
        open("mouse");
      });
    }, 3000);
  } else if (!locked()) {
    var backArm = false;
    setTimeout(function () { backArm = true; }, 1500);
    try { history.pushState({ tplSaida: 1 }, "", location.href); } catch (_) {}
    window.addEventListener("popstate", function () {
      if (shown || locked() || formDirty() || leadEnviado() || !backArm) return;
      try { history.pushState({ tplSaida: 1 }, "", location.href); } catch (_) {}
      open("voltar");
    });
  }
})();
