// Gera dist/sitemap.xml varrendo as páginas HTML construídas.
// Roda após `astro build` (ver package.json). À prova de versão do Astro.
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const SITE = "https://templum.com.br";
const DIST = fileURLToPath(new URL("../dist/", import.meta.url));
const EXCLUDE = ["/design-system", "/404", "/obrigado", "/emails", "/saida-ads", "/a-nova-era-da-iso/replay", "/mes-da-qualidade-2026"];

function walk(dir) {
  let out = [];
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) out = out.concat(walk(full));
    else if (name === "index.html") out.push(full);
  }
  return out;
}

// Páginas com meta robots noindex (LPs de campanha, obrigado) ou que só
// redirecionam (meta refresh) não entram no sitemap.
const NOINDEX = /<meta\s+name=["']robots["'][^>]*content=["'][^"']*noindex/i;
const REFRESH = /<meta\s+http-equiv=["']refresh["']/i;
function indexable(file) {
  const html = readFileSync(file, "utf8");
  return !NOINDEX.test(html) && !REFRESH.test(html);
}

const urls = walk(DIST)
  .filter(indexable)
  .map((f) => "/" + relative(DIST, f).replace(/index\.html$/, "").replace(/\\/g, "/").replace(/\/$/, ""))
  .map((u) => (u === "" ? "/" : u))
  .filter((u) => !EXCLUDE.some((e) => u === e || u.startsWith(e + "/")))
  .sort();

const body = urls
  .map((u) => `  <url><loc>${SITE}${u === "/" ? "/" : u + "/"}</loc></url>`)
  .join("\n");

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</urlset>
`;

writeFileSync(join(DIST, "sitemap.xml"), xml);
console.log(`sitemap.xml: ${urls.length} URLs`);
