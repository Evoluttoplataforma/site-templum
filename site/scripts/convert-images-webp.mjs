/**
 * Gera .webp ao lado de PNG/JPG em public/ (não apaga originais).
 * Seguro p/ campanhas: se o WebP ficar maior que o original, não grava
 * (o Worker continua servindo PNG/JPG).
 *
 * Uso: node scripts/convert-images-webp.mjs [--dir=public/assets]
 */
import fs from "fs";
import path from "path";
import sharp from "sharp";

const root = path.resolve(
  process.argv.find((a) => a.startsWith("--dir="))?.slice(6) || "public"
);

const SKIP_DIR = new Set([
  "node_modules",
  ".git",
  "mes-da-qualidade-2026-v2", // PDF/js embutido; não mexer
]);

const EXT = /\.(png|jpe?g)$/i;
const QUALITY = 80;

function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const name of fs.readdirSync(dir)) {
    if (SKIP_DIR.has(name)) continue;
    const full = path.join(dir, name);
    const st = fs.statSync(full);
    if (st.isDirectory()) walk(full, out);
    else if (EXT.test(name)) out.push(full);
  }
  return out;
}

async function convertOne(src) {
  const dest = src.replace(EXT, ".webp");
  const srcStat = fs.statSync(src);
  if (fs.existsSync(dest)) {
    const destStat = fs.statSync(dest);
    if (destStat.mtimeMs >= srcStat.mtimeMs && destStat.size > 0) {
      return { src, dest, status: "skip", bytes: destStat.size };
    }
  }

  const input = fs.readFileSync(src);
  const out = await sharp(input, { failOn: "none" })
    .rotate()
    .webp({ quality: QUALITY, effort: 4, alphaQuality: 80 })
    .toBuffer();

  if (out.length >= input.length) {
    if (fs.existsSync(dest)) fs.unlinkSync(dest);
    return {
      src,
      dest,
      status: "skip-larger",
      bytes: input.length,
      webpBytes: out.length,
    };
  }

  fs.writeFileSync(dest, out);
  return {
    src,
    dest,
    status: "ok",
    bytes: out.length,
    saved: input.length - out.length,
  };
}

const files = walk(root);
const summary = { ok: 0, skip: 0, skipLarger: 0, fail: 0, saved: 0 };

for (const file of files) {
  try {
    const r = await convertOne(file);
    if (r.status === "ok") {
      summary.ok++;
      summary.saved += r.saved || 0;
      const rel = path.relative(process.cwd(), file);
      console.log(
        `ok  ${rel} → ${path.basename(r.dest)} (−${Math.round((r.saved || 0) / 1024)} KiB)`
      );
    } else if (r.status === "skip-larger") {
      summary.skipLarger++;
    } else {
      summary.skip++;
    }
  } catch (e) {
    summary.fail++;
    console.error("FAIL", path.relative(process.cwd(), file), e.message || e);
  }
}

console.log(
  JSON.stringify(
    {
      root,
      files: files.length,
      ...summary,
      savedKiB: Math.round(summary.saved / 1024),
    },
    null,
    2
  )
);
if (summary.fail) process.exit(1);
