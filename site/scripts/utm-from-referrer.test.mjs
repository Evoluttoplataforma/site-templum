import assert from "node:assert/strict";
import { applyUtmFromReferrerQuery, utmParamsFromUrlString } from "../worker.js";

const ref =
  "https://templum.com.br/?utm_source=google&utm_medium=cpc" +
  "&utm_campaign=RODRIGO-LEADS-DEFESA-DA-MARCA-2026-ADS-NOVO-CPC-MANUAL" +
  "&utm_term=templum%20consultoria&utm_content=00-institucional" +
  "&gad_source=1&gad_campaignid=23518099125" +
  "&gclid=Cj0KCQiAiJXYBhD_ARIsAAx2AHk4K7JcgqQ59Lc8vLfTd7aXksi5PlIvY-9JH6S0okBrJelsfYXPQhgaAgehEALw_wcB";

const parsed = utmParamsFromUrlString(ref);
assert.equal(parsed.utm_source, "google");
assert.equal(parsed.utm_medium, "cpc");
assert.equal(parsed.utm_campaign, "RODRIGO-LEADS-DEFESA-DA-MARCA-2026-ADS-NOVO-CPC-MANUAL");
assert.equal(parsed.utm_term, "templum consultoria");
assert.equal(parsed.utm_content, "00-institucional");
assert.ok(parsed.gclid);

const lead = {
  utm_source: "google",
  utm_medium: "cpc",
  utm_campaign: "",
  utm_term: "",
  utm_content: "",
  gclid: parsed.gclid,
  referrer: ref,
};
applyUtmFromReferrerQuery(lead, { referrer: ref });
assert.equal(lead.utm_campaign, "RODRIGO-LEADS-DEFESA-DA-MARCA-2026-ADS-NOVO-CPC-MANUAL");
assert.equal(lead.utm_term, "templum consultoria");
assert.equal(lead.utm_content, "00-institucional");

const keep = {
  utm_source: "google",
  utm_medium: "cpc",
  utm_campaign: "CAMPANHA-JA-NO-BODY",
  referrer: ref,
};
applyUtmFromReferrerQuery(keep, { referrer: ref });
assert.equal(keep.utm_campaign, "CAMPANHA-JA-NO-BODY");

const generic = {
  utm_source: "",
  utm_medium: "",
  utm_campaign: "form",
  referrer: ref,
};
applyUtmFromReferrerQuery(generic, { referrer: ref });
assert.equal(generic.utm_source, "google");
assert.equal(generic.utm_campaign, "RODRIGO-LEADS-DEFESA-DA-MARCA-2026-ADS-NOVO-CPC-MANUAL");

console.log("utm-from-referrer: ok");
