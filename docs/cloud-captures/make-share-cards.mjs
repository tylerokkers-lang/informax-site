// Renders the three link-preview cards (1200 x 630) from the current captures in public/cloud, to src/app/**/{opengraph,twitter}-image.jpg.
// Usage: PLAYWRIGHT_CORE=<playwright-core> FONTS_DIR=<node_modules with @fontsource/inter> node make-share-cards.mjs   (needs ImageMagick "convert")
import { copyFileSync, writeFileSync, rmSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { resolve } from "node:path";
import { fonts } from "./collateral/common.mjs";
const { chromium } = await import(process.env.PLAYWRIGHT_CORE ?? "playwright-core");
const ROOT = resolve(import.meta.dirname, "../..");
const REV = "r4"; // the capture suffix in src/lib/screens.ts
const CARDS = [
  ["src/app", "Informax Cloud for restaurants", "Your menu changes.", "Your Scan Points don’t.", `g-menu-after-${REV}`, "phone"],
  ["src/app/hospitality", "Informax Cloud for hotels", "A better guest experience.", "One simple update.", `g-directory-after-${REV}`, "phone"],
  ["src/app/informax-cloud", "The platform", "Meet Informax Cloud.", "One platform.<br>Every Scan Point.", `h-overview-v2-${REV}`, "desk"],
];
const css = `${fonts([["Inter", "inter", 500], ["Inter", "inter", 600]])}*{box-sizing:border-box;margin:0}body{width:1200px;height:630px;overflow:hidden;position:relative;font-family:Inter;color:#fff;background:radial-gradient(60% 90% at 78% 0,#17315c,transparent 70%),radial-gradient(50% 70% at 0 100%,#07304f,transparent 70%),#060b18}
.logo{position:absolute;left:72px;top:62px;height:46px}.t{position:absolute;left:72px;top:206px;width:660px}.k{font-weight:500;font-size:25px;color:#7cc4ff;margin-bottom:16px}h1{font-weight:600;font-size:56px;line-height:1.08;letter-spacing:-.035em}h1 span{color:#a7b0c4;display:block}
.f{position:absolute;left:72px;bottom:54px;font-weight:500;font-size:20px;color:#a7b0c4}
.phone{position:absolute;left:782px;top:58px;width:318px;height:700px;border-radius:48px;padding:9px;background:linear-gradient(150deg,#3a414d,#0c1018 55%);box-shadow:0 0 0 1px rgba(255,255,255,.14),0 40px 80px rgba(0,0,0,.5)}.phone div{height:100%;border-radius:40px;overflow:hidden;background:#fff}.phone img{width:100%;display:block}
.desk{position:absolute;left:770px;top:120px;width:820px;border-radius:14px;overflow:hidden;box-shadow:0 0 0 1px rgba(255,255,255,.16),0 40px 80px rgba(0,0,0,.5);background:#e9ecf1;padding-top:24px}.desk img{width:100%;display:block}`;
const logo = `${ROOT}/docs/cloud-captures/.logo.png`; // the official logo without its transparent margin
execFileSync("convert", [`${ROOT}/public/informax-logo-white.png`, "-trim", "+repage", logo]);
const tmp = `${ROOT}/docs/cloud-captures/.share.html`;
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM ?? "/opt/pw-browsers/chromium-1243/chrome-linux64/chrome", args: ["--allow-file-access-from-files"] });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const [dir, k, a, b, shot, kind] of CARDS) {
  const img = `<img src="file://${ROOT}/public/cloud/${shot}.webp">`;
  writeFileSync(tmp, `<!doctype html><meta charset="utf-8"><style>${css}</style><img class="logo" src="file://${logo}"><div class="t"><div class="k">${k}</div><h1>${a}<span>${b}</span></h1></div><div class="f">Restaurants · Hotels · Informax Cloud</div>${kind === "phone" ? `<div class="phone"><div>${img}</div></div>` : `<div class="desk">${img}</div>`}`);
  await page.goto(`file://${tmp}`);
  const bad = await page.evaluate(async () => { await document.fonts.ready; return [...document.images].filter((i) => !i.naturalWidth).map((i) => i.src).concat([...document.fonts].filter((f) => f.status === "error").map((f) => f.family)); });
  if (bad.length) throw new Error(`failed to load: ${bad}`);
  await page.screenshot({ path: `${tmp}.png` });
  execFileSync("convert", [`${tmp}.png`, "-strip", "-quality", "90", `${ROOT}/${dir}/opengraph-image.jpg`]);
  copyFileSync(`${ROOT}/${dir}/opengraph-image.jpg`, `${ROOT}/${dir}/twitter-image.jpg`);
}
await browser.close(); rmSync(tmp); rmSync(`${tmp}.png`); rmSync(logo);
