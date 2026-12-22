// Generates the fictional demo documents used in the marketing captures. Each is its own art-directed design
// (see collateral/): Marlowe Grand's directory, The Copper Table's dinner menu and Sunday lunch, and The Spa's
// treatments and this afternoon's offer. The Copper Table and Marlowe Grand Hotel are Informax Cloud's own fictional
// demo businesses; every illustration is original and drawn in code, every font is SIL Open Font Licence.
//
// Usage:
//   FONTS_DIR=<the node_modules directory that holds @fontsource> OUT_DIR=./pdfs \
//   PLAYWRIGHT_CORE=<path or specifier of playwright-core> node make-pdfs.mjs [name ...] [--preview <dir>]
// Fonts: npm i @fontsource/cormorant-garamond @fontsource/eb-garamond @fontsource/jost @fontsource/inter @fontsource/fraunces
//        @fontsource/anton @fontsource/dm-mono @fontsource/dm-sans @fontsource/gloock @fontsource/pacifico @fontsource/caveat-brush
//        @fontsource/tenor-sans @fontsource/bodoni-moda @fontsource/playfair-display @fontsource/instrument-serif @fontsource/space-grotesk
// --preview writes a phone-width PNG of each (pdftoppm) for review. With MARKS_DIR set it also writes <name>.marks.json: where the changed lines sit.
import { mkdirSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { resolve } from "node:path";

const { chromium } = await import(process.env.PLAYWRIGHT_CORE ?? "playwright-core");
const OUT = process.env.OUT_DIR ?? "./pdfs";
const MARKS = process.env.MARKS_DIR ?? null; // optional: where to write <name>.marks.json
const CHROMIUM = process.env.CHROMIUM ?? "/opt/pw-browsers/chromium-1243/chrome-linux64/chrome";
const args = process.argv.slice(2);
const previewAt = args.includes("--preview") ? args[args.indexOf("--preview") + 1] : null;
const only = args.filter((a, i) => !a.startsWith("--") && args[i - 1] !== "--preview");
mkdirSync(OUT, { recursive: true });
if (MARKS) mkdirSync(MARKS, { recursive: true });
if (previewAt) mkdirSync(previewAt, { recursive: true });

const REGISTRY = [
  ["Guest Directory.pdf", () => import("./collateral/marlowe-directory.mjs").then((m) => m.marloweDirectory(false))],
  ["Guest Directory (new dinner hours).pdf", () => import("./collateral/marlowe-directory.mjs").then((m) => m.marloweDirectory(true))],
];
REGISTRY.push(...(await import("./collateral/registry.mjs")).EXTRA);

const browser = await chromium.launch({ executablePath: CHROMIUM, args: ["--allow-file-access-from-files"] });
const page = await browser.newPage();
for (const [name, make] of REGISTRY) {
  if (only.length && !only.some((o) => name.toLowerCase().includes(o.toLowerCase()))) continue;
  const html = await make();
  writeFileSync(`${OUT}/tmp.html`, html);
  await page.goto(`file://${resolve(OUT, "tmp.html")}`, { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  // A font that fails to load silently falls back to a default serif: refuse to publish that.
  const bad = await page.evaluate(async () => { await Promise.all([...document.fonts].map((f) => f.load().catch(() => null))); return [...document.fonts].filter((f) => f.status === "error").map((f) => `${f.family} ${f.weight} ${f.style}`); });
  if (bad.length) throw new Error(`${name}: fonts failed to load (check FONTS_DIR): ${[...new Set(bad)].join(", ")}`);
  // Where the lines that change between versions sit, as fractions of the page height (for the website's highlights).
  const marks = await page.evaluate(() => {
    const H = document.querySelector(".page").getBoundingClientRect().height;
    return Object.fromEntries([...document.querySelectorAll("[data-hl]")].map((e) => { const r = e.getBoundingClientRect(); return [e.getAttribute("data-hl"), { top: +(r.top / H).toFixed(4), height: +(r.height / H).toFixed(4) }]; }));
  });
  await page.pdf({ path: `${OUT}/${name}`, width: "120mm", height: "240mm", printBackground: true });
  if (MARKS) writeFileSync(`${MARKS}/${name.replace(/\.pdf$/, "")}.marks.json`, JSON.stringify(marks));
  if (previewAt) execFileSync("pdftoppm", ["-png", "-r", "165", "-f", "1", "-l", "1", "-singlefile", `${OUT}/${name}`, `${previewAt}/${name.replace(/\.pdf$/, "").replace(/[^A-Za-z]+/g, "-")}`]);
  console.log("wrote", name, Object.keys(marks).length ? JSON.stringify(marks) : "");
}
await browser.close();
