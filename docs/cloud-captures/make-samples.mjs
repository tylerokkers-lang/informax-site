// Renders the sample guest pages (collateral/sample-pages.mjs) to public/samples/<name>-<revision>.webp.
// Usage: FONTS_DIR=<node_modules> PLAYWRIGHT_CORE=<playwright-core> OUT_DIR=<dir> node make-samples.mjs   (needs ImageMagick "convert")
// Raise REV when a design changes: the file name is the cache key (src/lib/screens.ts).
import { mkdirSync, writeFileSync, rmSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { resolve } from "node:path";
import * as pages from "./collateral/sample-pages.mjs";
const { chromium } = await import(process.env.PLAYWRIGHT_CORE ?? "playwright-core");
const REV = "r1";
const OUT = resolve(process.env.OUT_DIR ?? "../../public/samples");
mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM ?? "/opt/pw-browsers/chromium-1243/chrome-linux64/chrome", args: ["--allow-file-access-from-files"] });
for (const [name, make] of Object.entries(pages)) {
  const page = await browser.newPage({ viewport: { width: 390, height: name === "aurelia" ? 300 : 844 }, deviceScaleFactor: 3 });
  writeFileSync(`${OUT}/tmp.html`, make());
  await page.goto(`file://${OUT}/tmp.html`);
  const bad = await page.evaluate(async () => { await Promise.all([...document.fonts].map((f) => f.load().catch(() => null))); return [...document.fonts].filter((f) => f.status === "error").map((f) => f.family); });
  if (bad.length) throw new Error(`${name}: fonts failed to load: ${bad}`);
  await page.screenshot({ path: `${OUT}/tmp.png` });
  execFileSync("convert", [`${OUT}/tmp.png`, "-resize", "780x", "-strip", "-quality", "86", `${OUT}/${name}-${REV}.webp`]);
  await page.close();
  console.log("wrote", name);
}
rmSync(`${OUT}/tmp.html`); rmSync(`${OUT}/tmp.png`);
await browser.close();
