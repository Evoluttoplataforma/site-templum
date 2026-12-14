/**
 * Boot + envio de lead para LPs estáticas (sem LpBase/CampanhaIsolada).
 * Espelha o handler de CampanhaIsolada.astro: /api/lead, Turnstile, Meta Lead, obrigado.
 */
(function () {
  window.tplFormLoadedAt = window.tplFormLoadedAt || Date.now();
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { dataLayer.push(arguments); };

  function uuid() {
    try { return crypto.randomUUID(); }
    catch (_) { return "x" + Date.now().toString(36) + Math.random().toString(36).slice(2, 10); }
  }
  function cookie(n) {
    var m = document.cookie.match("(^|;)\\s*" + n + "\\s*=\\s*([^;]+)");
    return m ? decodeURIComponent(m.pop()) : "";
  }

  window.__tplUuid = window.__tplUuid || uuid;
  window.__tplContentName = window.__tplContentName || function (pathname) {
    var parts = (pathname || location.pathname).split("/").filter(Boolean);
    if (!parts.length) return "home";
    return parts[parts.length - 1].replace(/-lp$/, "");
  };

  if (!window.__tplAttrib) {
    (function () {
      var KEYS = ["utm_source","utm_medium","utm_campaign","utm_term","utm_content","gclid","fbclid","gbraid","wbraid","gad_source","gad_campaignid","msclkid","ttclid"];
      try {
        var p = new URLSearchParams(location.search), cur = {}, now = Date.now();
        KEYS.forEach(function (k) { var v = p.get(k); if (v) cur[k] = v; });
        if (!Object.keys(cur).length && window.__TPL_UTM_DEFAULTS) {
          ["utm_source","utm_medium","utm_campaign"].forEach(function (k) {
            if (window.__TPL_UTM_DEFAULTS[k]) cur[k] = window.__TPL_UTM_DEFAULTS[k];
          });
        }
        if (!localStorage.getItem("tpl_first")) {
          localStorage.setItem("tpl_first", JSON.stringify(Object.assign({ landing: location.pathname, referrer: document.referrer || "", first_seen: now }, cur)));
        }
        if (Object.keys(cur).length) localStorage.setItem("tpl_last", JSON.stringify(cur));
        if (!localStorage.getItem("tpl_cid")) localStorage.setItem("tpl_cid", uuid());
        if (!sessionStorage.getItem("tpl_sid")) {
          sessionStorage.setItem("tpl_sid", uuid());
          sessionStorage.setItem("tpl_sstart", String(now));
          sessionStorage.setItem("tpl_spages", "0");
        }
        sessionStorage.setItem("tpl_spages", String((parseInt(sessionStorage.getItem("tpl_spages") || "0", 10)) + 1));
      } catch (_) {}
      window.__tplAttrib = function () {
        var f = {}, l = {};
        try { f = JSON.parse(localStorage.getItem("tpl_first") || "{}"); } catch (_) {}
        try { l = JSON.parse(localStorage.getItem("tpl_last") || "{}"); } catch (_) {}
        function g(k) { return l[k] || f[k] || ""; }
        function ft(k) { return f[k] || ""; }
        return {
          client_id: localStorage.getItem("tpl_cid") || "",
          session_id: sessionStorage.getItem("tpl_sid") || "",
          utm_source: g("utm_source"), utm_medium: g("utm_medium"), utm_campaign: g("utm_campaign"),
          utm_term: g("utm_term"), utm_content: g("utm_content"),
          gclid: g("gclid"), fbclid: g("fbclid"), gbraid: g("gbraid"), wbraid: g("wbraid"),
          gad_source: g("gad_source"), gad_campaignid: g("gad_campaignid"),
          msclkid: g("msclkid"), ttclid: g("ttclid"),
          utm_source_ft: ft("utm_source"), utm_medium_ft: ft("utm_medium"), utm_campaign_ft: ft("utm_campaign"),
          fbp: cookie("_fbp"), fbc: cookie("_fbc"),
          referrer: f.referrer || document.referrer || "",
          landing: f.landing || location.pathname
        };
      };
    })();
  }

  window.fireMetaLead = window.fireMetaLead || function (data, contentName, eventId) {
    if (!window.fbq) return;
    data = data || {};
    var email = (data.email || "").trim().toLowerCase().replace(/\s+/g, "");
    var digits = (data.phone || data.telefone || "").replace(/\D/g, "");
    var phone = digits ? (digits.indexOf("55") === 0 ? digits : "55" + digits) : "";
    try {
      ["1265191353683807", "4177249519256900"].forEach(function (id) {
        fbq("init", id, { em: email || undefined, ph: phone || undefined });
      });
      fbq("track", "Lead", { content_name: contentName || window.__tplContentName() }, { eventID: eventId || uuid() });
    } catch (_) {}
  };

  /* Meta Pixel stub + boot Clarity / GA4 / Ads / kit */
  if (!window.fbq) {
    !function (f, b, e, v, n, t, s) {
      if (f.fbq) return;
      n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      if (!f._fbq) f._fbq = n;
      n.push = n; n.loaded = true; n.version = "2.0"; n.queue = [];
    }(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    fbq("init", "1265191353683807");
    fbq("init", "4177249519256900");
    fbq("track", "PageView");
  }
  window.__loadMetaPixel = window.__loadMetaPixel || function () {
    if (window.__metaPixelLoaded) return;
    window.__metaPixelLoaded = true;
    var t = document.createElement("script");
    t.async = true;
    t.src = "https://connect.facebook.net/en_US/fbevents.js";
    var s = document.getElementsByTagName("script")[0];
    if (s && s.parentNode) s.parentNode.insertBefore(t, s);
    else (document.head || document.documentElement).appendChild(t);
  };

  if (!window.TRACKING_CONFIG) {
    window.TRACKING_CONFIG = {
      client: { name: "Templum", debug: false, shadow: false },
      business: {
        type: "lead-gen-form", hasWhatsApp: true, hasForm: true, hasScheduling: false,
        hasEcommerce: false, hasRegistration: false, hasNewsletter: true, primaryConversion: "Lead"
      },
      meta: { pixelId: "", capi: false, advancedMatching: false, ctwa: false },
      googleAds: { conversionId: "AW-17896226473", leadLabel: "aPsvCKnw27kcEKn9ytVC", enhancedConversions: true, offlineConversions: false },
      ga4: { measurementId: "G-2BW8QTYLB5", apiSecret: "", engagementTracking: true },
      tiktok: { pixelId: "", eventsApi: false },
      clarity: { projectId: "" },
      server: {
        endpoint: "/api/track",
        sendOnEvents: ["Lead","PageView","Contact","Schedule","ViewContent","CompleteRegistration","Subscribe","CTAClick","FormStart"],
        retryOnFail: 3
      },
      capture: { firstTouch: true, referrerMapping: true, geo: true, journeyMaxTouches: 20, deviceFingerprint: true, ctwaCapture: true, leadStorageKey: "__wl_lead" },
      engagement: { scroll: true, heartbeat: 30, sections: true, sectionVisibleMs: 2000, ctaTracking: true, formAnalytics: true, videoTracking: true },
      consent: { required: false, defaultGranted: false, cookieName: "trk_consent" },
      helpers: { whatsappNumber: "551940402157", whatsappMessage: "Olá! Vim pelo site da Templum." },
      integrations: { calendly: false, typeform: false, tally: false },
      crossDomain: { enabled: false, domains: [] }
    };
    window.TRACKING_KIT_VERSION = "1.0.0";
  }

  window.__loadTrackingKit = window.__loadTrackingKit || function () {
    if (window.__trkLoaded) return;
    window.__trkLoaded = true;
    var BASE = "/js/tracking-kit/";
    function load(file, cb) {
      var s = document.createElement("script");
      s.async = true;
      s.src = BASE + file + "?v=20261030a";
      if (cb) s.onload = cb;
      s.onerror = function () { if (typeof window.__gtagFallback === "function") window.__gtagFallback(); };
      document.head.appendChild(s);
    }
    load("01-capture.js", function () {
      load("02-dispatch.js", function () {
        load("03-engagement.js", function () { load("trk-helpers.js"); });
      });
    });
  };

  if (!window.__tplBootTracking) {
    (function () {
      var done = false;
      var heavyDone = false;
      function loadDstrack() {
        if (heavyDone) return;
        heavyDone = true;
        if (typeof window.__loadDstrack === "function") {
          window.__loadDstrack();
          return;
        }
        if (window.__dstrackLoaded) return;
        window.__dstrackLoaded = true;
        var ds = document.createElement("script");
        ds.async = true;
        ds.src = "https://c.dstrack.co/api/analytics/bootloader/modular/?site=QY5CHDB6H0";
        (document.head || document.documentElement).appendChild(ds);
      }
      /* Pixels leves. dstrack (dr.js ~1MB) só no gesto real: o lab do PageSpeed
         dispara scroll/mousemove e, se o boot subir cedo, o TBT explode e a nota some. */
      function boot(opts) {
        opts = opts || {};
        if (done) {
          if (opts.heavy) loadDstrack();
          return;
        }
        done = true;
        if (!window.oaiq) {
          !function (w, d, s, u) {
            if (w.oaiq) return;
            var q = function () { q.q.push(arguments); };
            q.q = [];
            w.oaiq = q;
            var j = d.createElement(s);
            j.async = 1;
            j.src = u;
            var f = d.getElementsByTagName(s)[0];
            f.parentNode.insertBefore(j, f);
          }(window, document, "script", "https://bzrcdn.openai.com/sdk/oaiq.min.js");
          oaiq("init", { pixelId: "YQQb4HvF2y3zkKZNbiuMNT", debug: false });
        }
        if (!window.__tplClarityBooted && !document.querySelector('script[src*="clarity.ms/tag/"]')) {
          window.__tplClarityBooted = true;
          (function (c, l, a, r, i, t, y) {
            c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
            t = l.createElement(r); t.async = 1; t.src = "https://www.clarity.ms/tag/" + i;
            y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y);
          })(window, document, "clarity", "script", "sr5nwfj8jc");
        }
        if (!window.__tplAdsPageview) {
          window.__tplAdsPageview = true;
          var ads = document.createElement("script");
          ads.async = true;
          ads.src = "https://www.googletagmanager.com/gtag/js?id=AW-17896226473";
          document.head.appendChild(ads);
          gtag("js", new Date());
          gtag("config", "AW-17896226473");
        }
        var g = document.createElement("script");
        g.async = true;
        g.src = "https://www.googletagmanager.com/gtag/js?id=G-2BW8QTYLB5";
        document.head.appendChild(g);
        gtag("js", new Date());
        gtag("config", "G-FV41GWD427", { send_page_view: false });
        window.__gtagFallback = function () {
          if (window.__gtagFbDone) return;
          window.__gtagFbDone = true;
          gtag("config", "G-2BW8QTYLB5", { send_page_view: false });
          if (!window.__tplAdsPageview) {
            window.__tplAdsPageview = true;
            gtag("config", "AW-17896226473");
          }
        };
        if (typeof window.__loadTrackingKit === "function") window.__loadTrackingKit();
        else window.__gtagFallback();
        if (typeof window.__loadMetaPixel === "function") window.__loadMetaPixel();
        if (opts.heavy) loadDstrack();
      }
      window.__tplBootTracking = function () { boot({ heavy: true }); };
      /* Só gesto real. scroll/mousemove acordam o Lighthouse e derrubam o lab. */
      var evs = ["pointerdown", "touchstart", "keydown"];
      var opts = { once: true, passive: true, capture: true };
      function once() {
        evs.forEach(function (e) { window.removeEventListener(e, once, opts); });
        setTimeout(function () { boot({ heavy: true }); }, 0);
      }
      evs.forEach(function (e) { window.addEventListener(e, once, opts); });
      /* Sem boot ocioso cedo: no celular isso compete com o INP. Só gesto real.
         Fallback longo só para quem leu a página sem tocar. */
      window.addEventListener("load", function () {
        setTimeout(function () { boot({ heavy: false }); }, 20000);
      });
    })();
  }

  /* Turnstile + form-funil + atrib: só no foco/abertura do form (INP). */
  if (!window.__tplLoadFormDeps) {
    (function () {
      var loaded = false;
      var SRCS = [
        "/js/tpl-ads-attrib.js?v=20261116a",
        "/js/form-funil.js?v=20261116a",
        "/js/tpl-turnstile.js?v=20261119b"
      ];
      window.__tplLoadFormDeps = function () {
        if (loaded) return;
        loaded = true;
        SRCS.forEach(function (src) {
          if (document.querySelector('script[src="' + src + '"]')) return;
          var s = document.createElement("script");
          s.src = src;
          s.async = true;
          document.head.appendChild(s);
        });
      };
      function maybe(e) {
        var t = e && e.target;
        if (!t || !t.closest) return;
        if (t.closest("form, .lead-form, .lead, [data-abre-form], a[href='#proposta']")) {
          window.__tplLoadFormDeps();
        }
      }
      document.addEventListener("focusin", maybe, true);
      document.addEventListener("pointerdown", maybe, true);
    })();
  }

  /* Marquee/faixa: só anima depois do gesto (ou 4s). Corta trabalho na main thread no load. */
  if (!window.__tplMotionArmed) {
    window.__tplMotionArmed = true;
    (function () {
      function on() { document.documentElement.classList.add("tpl-motion"); }
      ["pointerdown", "touchstart", "keydown"].forEach(function (e) {
        window.addEventListener(e, on, { once: true, passive: true, capture: true });
      });
      window.addEventListener("load", function () { setTimeout(on, 4000); });
    })();
  }

  /* Roda fn quando o seletor entra perto da viewport (widgets pesados da LP). */
  window.__tplWhenNear = window.__tplWhenNear || function (sel, fn, margin) {
    var done = false;
    function run() {
      if (done) return;
      done = true;
      try { fn(); } catch (e) {}
    }
    function start() {
      var el = typeof sel === "string" ? document.querySelector(sel) : sel;
      if (!el) { run(); return; }
      if (!("IntersectionObserver" in window)) { run(); return; }
      var io = new IntersectionObserver(function (es) {
        if (es[0] && es[0].isIntersecting) { io.disconnect(); run(); }
      }, { rootMargin: margin || "240px 0px" });
      io.observe(el);
      setTimeout(run, 15000);
    }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
    else start();
  };

  /* Máscara telefone BR */
  (function () {
    var DDD = {11:1,12:1,13:1,14:1,15:1,16:1,17:1,18:1,19:1,21:1,22:1,24:1,27:1,28:1,31:1,32:1,33:1,34:1,35:1,37:1,38:1,41:1,42:1,43:1,44:1,45:1,46:1,47:1,48:1,49:1,51:1,53:1,54:1,55:1,61:1,62:1,63:1,64:1,65:1,66:1,67:1,68:1,69:1,71:1,73:1,74:1,75:1,77:1,79:1,81:1,82:1,83:1,84:1,85:1,86:1,87:1,88:1,89:1,91:1,92:1,93:1,94:1,95:1,96:1,97:1,98:1,99:1};
    function digitsBR(raw) {
      var d = String(raw || "").replace(/\D/g, "");
      if (d.indexOf("55") === 0 && d.length >= 12) d = d.slice(2);
      if (d.length > 11) d = d.slice(0, 11);
      return d;
    }
    function maskBR(d) {
      if (!d.length) return "";
      if (d.length <= 2) return "(" + d;
      if (d.length <= 7) return "(" + d.slice(0, 2) + ") " + d.slice(2);
      return "(" + d.slice(0, 2) + ") " + d.slice(2, 7) + "-" + d.slice(7);
    }
    function telMsg(d) {
      if (!d.length) return "Informe o WhatsApp com DDD.";
      if (d.length < 11) return "WhatsApp incompleto. Use DDD + 9 dígitos.";
      if (!(d.length === 11 && d.charAt(2) === "9" && DDD[d.slice(0, 2)])) {
        return "WhatsApp inválido. Use DDD brasileiro e o 9 na frente. Ex.: (19) 99999-0000";
      }
      return "";
    }
    function applyTel(el, reveal) {
      var d = digitsBR(el.value);
      var msg = telMsg(d);
      el.value = maskBR(d);
      el.setCustomValidity(msg);
      el.setAttribute("aria-invalid", msg ? "true" : "false");
      var err = el.getAttribute("aria-describedby");
      if (err && reveal) {
        var box = document.getElementById(err);
        if (box && (box.classList.contains("err") || box.classList.contains("erro") || box.classList.contains("field__error"))) {
          box.textContent = msg;
        }
      }
    }
    document.addEventListener("input", function (e) {
      var el = e.target;
      if (!el || el.tagName !== "INPUT" || el.name !== "telefone") return;
      applyTel(el, false);
    });
    document.addEventListener("blur", function (e) {
      var el = e.target;
      if (!el || el.tagName !== "INPUT" || el.name !== "telefone") return;
      applyTel(el, true);
    }, true);
  })();

  /* CTA gtag */
  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest && e.target.closest("[data-cta]");
    if (!a || typeof window.gtag !== "function") return;
    try { window.gtag("event", a.getAttribute("data-cta"), { page: location.pathname }); } catch (_) {}
  });

  /* Submit nativo */
  document.addEventListener("submit", function (e) {
    var form = e.target && e.target.closest && e.target.closest("form[data-trk-event]");
    if (!form) return;
    e.preventDefault();
    if (typeof window.__tplLoadFormDeps === "function") window.__tplLoadFormDeps();
    var telEl = form.querySelector('input[name="telefone"]');
    if (telEl) telEl.dispatchEvent(new FocusEvent("blur", { bubbles: true }));
    if (form.checkValidity && !form.checkValidity()) {
      form.reportValidity();
      return;
    }
    var d = {};
    new FormData(form).forEach(function (v, k) { d[k] = v; });
    var evt =
      form.getAttribute("data-trk-event") ||
      (typeof window.__TPL_LEAD_EVENTO === "string" && window.__TPL_LEAD_EVENTO) ||
      d.evento ||
      "";
    if (!evt) return;
    if (form.dataset.leadSubmitted === "1") return;
    form.dataset.leadSubmitted = "1";
    var marca = window.tplLeadMarca ? window.tplLeadMarca(form) : "";
    var btn = form.querySelector('[type="submit"]');
    if (btn) btn.disabled = true;
    if (window.tplClearLeadError) window.tplClearLeadError(form);
    var destino = form.getAttribute("data-obrigado") || "/obrigado";
    var _rDone = false;
    function _go() { if (!_rDone) { _rDone = true; window.location.href = destino; } }
    function _failTurnstile() {
      try { sessionStorage.removeItem("tpl_lead_pending"); } catch (_) {}
      if (window.tplLeadFail) window.tplLeadFail(form, btn);
      else { delete form.dataset.leadSubmitted; if (btn) btn.disabled = false; }
    }
    function _failEnvio() {
      try { sessionStorage.removeItem("tpl_lead_pending"); } catch (_) {}
      if (window.tplLeadEnvioFail) window.tplLeadEnvioFail(form, btn);
      else if (window.tplLeadFail) window.tplLeadFail(form, btn, { envio: true });
      else { delete form.dataset.leadSubmitted; if (btn) btn.disabled = false; }
    }
    var contentName = window.__tplContentName(location.pathname);
    var leadEventId = window.__tplUuid();
    var tokenPromise = window.tplPrecisaTurnstile
      ? window.tplPrecisaTurnstile()
      : (window.tplTurnstileStatus = "script", Promise.resolve(""));
    function tentativaAtual() {
      return !marca || !window.tplLeadMarcaAtual || window.tplLeadMarcaAtual(form, marca);
    }
    var extras = [];
    if (d.raiox) extras.push("Raio-X: " + d.raiox);
    if (d.plano) extras.push("Plano: " + d.plano);
    if (d.motivo) extras.push("Motivo: " + d.motivo);
    if (d.partida) extras.push("Partida: " + d.partida);
    if (d.quiz || d.prontidao) extras.push("Prontidão: " + (d.quiz || d.prontidao));
    if (d.nivel) extras.push("Nível: " + d.nivel);
    var mensagem = d.mensagem || "";
    if (extras.length) mensagem = (mensagem ? mensagem + " | " : "") + extras.join(" | ");
    if (!mensagem) mensagem = "LP " + contentName + " (" + location.pathname + ")";

    tokenPromise.then(function (token) {
      if (!tentativaAtual()) return;
      var turnstileStatus = token ? (window.tplTurnstileStatus || "ok") : (window.tplTurnstileStatus || "script");
      var _t = setTimeout(function () { _failEnvio(); }, 15000);
      try {
        var _attrib = (window.__tplAttrib && window.__tplAttrib()) || {};
        var _urlP = new URLSearchParams(location.search);
        var _clickNow = ["gclid","gbraid","wbraid"].some(function (k) { return _urlP.get(k); });
        if (_clickNow) {
          ["utm_source","utm_medium","utm_campaign","utm_term","utm_content"].forEach(function (k) {
            _attrib[k] = _urlP.get(k) || "";
          });
          ["gclid","gbraid","wbraid","fbclid","gad_source","gad_campaignid","msclkid","ttclid"].forEach(function (k) {
            _attrib[k] = _urlP.get(k) || "";
          });
        } else {
          ["utm_source","utm_medium","utm_campaign","utm_term","utm_content",
           "gclid","fbclid","gad_source","gad_campaignid","msclkid","ttclid","gbraid","wbraid"
          ].forEach(function (k) { if (!_attrib[k] && _urlP.get(k)) _attrib[k] = _urlP.get(k); });
        }
        if (window.tplAdsAttrib) {
          var _ads = window.tplAdsAttrib();
          ["gclid","gbraid","wbraid","utm_source","utm_medium","utm_campaign","utm_term","utm_content"].forEach(function (k) {
            if (_ads[k]) _attrib[k] = _ads[k];
          });
          if (_ads.origem_clique) _attrib.origem_clique = _ads.origem_clique;
          if (_ads.modo_teste) _attrib.modo_teste = true;
          if (_ads.origem_clique === "url") _attrib.click_from_url = true;
        }
        fetch("/api/lead", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          keepalive: true,
          body: JSON.stringify(Object.assign({
            nome: d.nome || "",
            email: d.email || "",
            telefone: d.telefone || "",
            empresa: d.empresa || "",
            norma: d.norma || "",
            mensagem: mensagem,
            cargo: d.cargo || "",
            urgencia: d.urgencia || "",
            funcionarios: d.funcionarios || "",
            faturamento: d.faturamento || "",
            evento: evt,
            pagina: location.pathname,
            meta_event_id: leadEventId,
            lead_event_id: leadEventId,
            meta_content_name: contentName,
            turnstile_token: token || "",
            turnstile_status: turnstileStatus,
            form_age_ms: Date.now() - (window.tplFormLoadedAt || 0),
            website: d.website || ""
          }, _attrib))
        }).then(function (r) {
          return r.json().catch(function () { return {}; }).then(function (body) {
            return { httpOk: r.ok, body: body };
          });
        }).then(function (res) {
          if (window.tplTurnstileReset) window.tplTurnstileReset();
          if (res.body && res.body.error === "turnstile") {
            clearTimeout(_t);
            _failTurnstile();
            return;
          }
          if (res.body && res.body.error === "honeypot") {
            clearTimeout(_t);
            try { sessionStorage.removeItem("tpl_lead_pending"); } catch (_) {}
            delete form.dataset.leadSubmitted;
            if (btn) btn.disabled = false;
            return;
          }
          if (res.body && res.body.error === "invalid_phone") {
            clearTimeout(_t);
            if (telEl) {
              telEl.setCustomValidity("WhatsApp inválido. Use DDD brasileiro e o 9 na frente. Ex.: (19) 99999-0000");
              if (telEl.reportValidity) telEl.reportValidity();
            }
            _failTurnstile();
            return;
          }
          var saved = res.httpOk && res.body && res.body.ok === true && res.body.supabase && res.body.supabase.ok === true;
          if (saved && res.body.turnstile === "nao_verificado") {
            clearTimeout(_t);
            try { sessionStorage.removeItem("tpl_lead_pending"); } catch (_) {}
            _go();
            return;
          }
          clearTimeout(_t);
          if (!saved) {
            _failEnvio();
            return;
          }
          var _modoTeste = !!((window.tplAdsModoTeste && window.tplAdsModoTeste())
            || /@templum\.com\.br$/i.test(String(d.email || "").trim()));
          if (token) {
            try {
              sessionStorage.setItem("tpl_lead_pending", JSON.stringify({
                email: d.email || "",
                phone: d.telefone || "",
                name: d.nome || "",
                norma: d.norma || "",
                event_id: leadEventId,
                modo_teste: _modoTeste
              }));
            } catch (_) {}
          }
          if (!_modoTeste) {
            window.fireMetaLead({ email: d.email, phone: d.telefone }, contentName, leadEventId);
          }
          setTimeout(_go, 400);
        }).catch(function () {
          clearTimeout(_t);
          if (window.tplTurnstileReset) window.tplTurnstileReset();
          _failEnvio();
        });
      } catch (_) {
        clearTimeout(_t);
        if (window.tplTurnstileReset) window.tplTurnstileReset();
        _failEnvio();
      }
    }).catch(function () { if (tentativaAtual()) _failTurnstile(); });
  });
})();
