// The 22 December 2026 experience audit, as checks: every route in the sitemap at 1440, 820, 390 and 320 wide.
//   BASE=http://localhost:3200 AXE_JS=<path>/axe.min.js node docs/qa/audit-checks.mjs [pages|behaviour]
import { chromium } from "playwright-core";
import { readFileSync } from "node:fs";
const BASE = process.env.BASE ?? "http://localhost:3200";
const AXE = readFileSync(process.env.AXE_JS ?? "node_modules/axe-core/axe.min.js", "utf8");
const only = process.argv[2];
const b = await chromium.launch({ executablePath: process.env.CHROMIUM });
let failures = 0;
const ok = (c, m) => { console.log(`${c ? "PASS" : "FAIL"}  ${m}`); if (!c) failures++; };
const paths = [...(await (await fetch(BASE + "/sitemap.xml")).text()).matchAll(/<loc>([^<]+)/g)].map((m) => new URL(m[1]).pathname);
const scrollAll = (p) => p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { scrollTo({ top: y, behavior: "instant" }); await new Promise((r) => setTimeout(r, 60)); } await new Promise((r) => setTimeout(r, 1000)); });
const hiddenCount = (p) => p.evaluate(() => [...document.querySelectorAll("[data-reveal],[data-reveal-item],.ix-hero-rise")].filter((e) => +getComputedStyle(e).opacity < 0.99).length);

if (only !== "behaviour") {
  ok(paths.length === 17, `sitemap lists 17 routes (${paths.length})`);
  const jobs = [1440, 820, 390, 320].flatMap((w) => paths.map((path) => [w, path]));
  await Promise.all([0, 1, 2, 3].map(async () => {
    while (jobs.length) {
      const [w, path] = jobs.shift();
      const ctx = await b.newContext({ viewport: { width: w, height: w > 1000 ? 900 : 844 }, isMobile: w < 500, hasTouch: w < 500 });
      const p = await ctx.newPage(); const errs = [];
      p.on("console", (m) => m.type() === "error" && errs.push(m.text().slice(0, 140))); p.on("pageerror", (e) => errs.push(String(e).slice(0, 140)));
      p.on("response", (r) => r.status() >= 400 && errs.push(`${r.status()} ${r.url()}`));
      await p.goto(BASE + path, { waitUntil: "load" });
      await scrollAll(p);
      const r = await p.evaluate(() => ({ over: document.documentElement.scrollWidth - innerWidth, broken: [...document.images].filter((i) => i.complete && !i.naturalWidth).length }));
      let hidden = await hiddenCount(p);
      for (let i = 0; hidden && i < 6; i++) { await p.waitForTimeout(500); hidden = await hiddenCount(p); } // let slow entrances finish
      await p.addScriptTag({ content: AXE });
      const axe = await p.evaluate(async () => (await window.axe.run(document, { runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "best-practice"] })).violations.map((v) => `${v.id}: ${v.nodes.slice(0, 2).map((n) => n.target.join(" ")).join(" ; ")}`));
      const small = w > 500 ? [] : await p.evaluate(() => [...document.querySelectorAll("a[href],button,summary,label:has(input)")].filter((e) => {
        if (e.closest(".sr-only") || e.classList.contains("sr-only")) return false;
        const cs = getComputedStyle(e), q = e.getBoundingClientRect();
        if (!q.width) return false;
        // A link inside a sentence needs 24px; everything else that can be tapped needs 44px.
        if (cs.display.startsWith("inline") && !cs.display.includes("flex") && e.closest("p,li") && e.parentElement.textContent.trim() !== e.textContent.trim()) return Math.min(...[...e.getClientRects()].map((r) => r.height)) < 24;
        return q.height < 43.5 || q.width < 43.5;
      }).map((e) => `${(e.getAttribute("aria-label") || e.textContent).trim().slice(0, 30)} ${Math.round(e.getBoundingClientRect().width)}x${Math.round(e.getBoundingClientRect().height)}`));
      const bad = [...axe, ...errs, ...(r.over > 0 ? [`overflow ${r.over}`] : []), ...(r.broken ? [`${r.broken} broken images`] : []), ...(hidden ? [`${hidden} still hidden: ${await p.evaluate(() => [...document.querySelectorAll("[data-reveal],[data-reveal-item],.ix-hero-rise")].filter((e) => +getComputedStyle(e).opacity < 0.99).map((e) => `${getComputedStyle(e).opacity} ${e.closest("[data-reveal],[data-reveal-group]")?.hasAttribute("data-shown")} ${e.textContent.trim().slice(0, 40)}`).join(" | "))}`] : []), ...small.map((s) => `small target: ${s}`)];
      ok(!bad.length, `${w} ${path}${bad.length ? "\n      " + bad.join("\n      ") : ""}`);
      await ctx.close();
    }
  }));
}

if (only !== "pages") {
  // Contrast from rendered colours: a solid colour against the pixels behind it.
  const lum = (c) => { const v = c.map((x) => ((x /= 255) <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4)); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; };
  const ratio = (a, c) => { const [x, y] = [lum(a), lum(c)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
  const lab = await b.newPage();
  // Darkest and lightest pixel in a screenshot of an element.
  const extremes = async (loc) => { const s = (await loc.screenshot()).toString("base64"); return lab.evaluate(async (s) => { const i = new Image(); i.src = "data:image/png;base64," + s; await i.decode(); const c = document.createElement("canvas"); c.width = i.width; c.height = i.height; const g = c.getContext("2d"); g.drawImage(i, 0, 0); const d = g.getImageData(0, 0, c.width, c.height).data; let lo = [255, 255, 255], hi = [0, 0, 0]; for (let k = 0; k < d.length; k += 4) { const v = [d[k], d[k + 1], d[k + 2]], t = v[0] + v[1] + v[2]; if (t < lo[0] + lo[1] + lo[2]) lo = v; if (t > hi[0] + hi[1] + hi[2]) hi = v; } return [lo, hi]; }, s); };

  // Mobile drawer, over a dark header (/) and a light one (/pricing).
  for (const path of ["/", "/pricing"]) for (const scrolled of [false, true]) {
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
    const p = await ctx.newPage(); await p.goto(BASE + path, { waitUntil: "load" }); await p.waitForTimeout(500);
    if (scrolled) { await p.evaluate(() => scrollTo({ top: 300, behavior: "instant" })); await p.waitForTimeout(700); }
    const tag = `${path}${scrolled ? " scrolled" : ""}`;
    await p.getByRole("button", { name: "Open menu" }).tap(); await p.waitForTimeout(700);
    const x = p.getByRole("button", { name: "Close menu" }); const q = await x.boundingBox();
    ok(q.width >= 44 && q.height >= 44, `${tag}: close button is ${q.width}x${q.height}`);
    ok(await x.evaluate((e) => { const r = e.getBoundingClientRect(); return e.contains(document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2)); }), `${tag}: nothing covers the close button`);
    const [lo, hi] = await extremes(x); ok(ratio(lo, hi) >= 7, `${tag}: close X contrast ${ratio(lo, hi).toFixed(1)}:1`);
    for (let i = 0; i < 30; i++) await p.keyboard.press("Tab");
    ok(await p.evaluate(() => !!document.activeElement.closest("#mobile-nav,[aria-controls=mobile-nav]")), `${tag}: focus stays in the menu`);
    await p.keyboard.press("Escape"); await p.waitForTimeout(500);
    ok(!(await p.locator("#mobile-nav").count()) && (await p.evaluate(() => document.activeElement.getAttribute("aria-label"))) === "Open menu", `${tag}: Escape closes and returns focus`);
    await p.getByRole("button", { name: "Open menu" }).tap(); await p.waitForTimeout(500); await x.tap(); await p.waitForTimeout(500);
    ok(!(await p.locator("#mobile-nav").count()), `${tag}: tapping X closes`);
    await ctx.close();
  }

  // Sign-in mark, at the top and scrolled, on every route.
  {
    const p = await b.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 }); const worst = [];
    for (const path of paths) { await p.goto(BASE + path, { waitUntil: "load" }); await p.waitForTimeout(350);
      for (const y of [0, 1400]) { await p.evaluate((y) => scrollTo({ top: y, behavior: "instant" }), y); await p.waitForTimeout(650); const [lo, hi] = await extremes(p.locator("header a[aria-label^='Sign in'] img")); worst.push([ratio(lo, hi), path, y]); } }
    worst.sort((a, c) => a[0] - c[0]); ok(worst[0][0] >= 4.5, `sign-in mark on ${paths.length} routes, worst ${worst[0][0].toFixed(1)}:1 (${worst[0][1]} at ${worst[0][2]})`);
    await p.close();
  }

  // Named contrast fixes.
  { const p = await b.newPage(); await p.goto(BASE + "/how-it-works");
    const bg = await p.locator(".x-send").evaluate((e) => getComputedStyle(e).backgroundColor.match(/[\d.]+/g).map(Number)); ok(ratio(bg.slice(0, 3), [255, 255, 255]) >= 4.5, `.x-send ${ratio(bg.slice(0, 3), [255, 255, 255]).toFixed(1)}:1`);
    for (const path of ["/solutions", "/informax-cloud"]) { await p.goto(BASE + path); const t = p.getByText("09:00", { exact: true }).first(); await t.scrollIntoViewIfNeeded(); await p.waitForTimeout(900);
      const a = await t.evaluate((e) => { const c = document.createElement("canvas").getContext("2d"); c.fillStyle = "#0b1524"; c.fillRect(0, 0, 1, 1); c.fillStyle = getComputedStyle(e).color; c.fillRect(0, 0, 1, 1); return [...c.getImageData(0, 0, 1, 1).data].slice(0, 3); }); ok(ratio(a, [11, 21, 36]) >= 7, `${path}: timeline ticks ${ratio(a, [11, 21, 36]).toFixed(1)}:1`); }
    await p.close(); }

  // Hero stage: headline high, everything above the fold, no device in front of another, dinner hours change, pausable.
  for (const [w, h] of [[1440, 900], [1280, 720], [820, 1180], [390, 844], [390, 664], [320, 568]]) {
    const p = await b.newPage({ viewport: { width: w, height: h } }); await p.goto(BASE + "/", { waitUntil: "load" }); await p.waitForTimeout(1000);
    const q = await p.getByTestId("hero-product").boundingBox(); const vis = Math.max(0, Math.min(1, (h - q.y) / q.height)); const top = (await p.locator("h1").boundingBox()).y / h;
    const must = (w === 1440 || h === 844 || w === 820);
    ok(!must || vis >= 0.995, `hero ${w}x${h}: product ${Math.round(vis * 100)}% above the fold${must ? "" : " (reported only)"}`);
    ok(top < 0.2, `hero ${w}x${h}: headline starts at ${Math.round(top * 100)}% of the screen`);
    const [worst, sizes] = await p.evaluate(() => { const r = [...document.querySelectorAll("[data-device]")].map((e) => [e.dataset.device, e.getBoundingClientRect()]); let m = 0; for (const [, a] of r) for (const [, c] of r) if (a !== c) { const x = Math.max(0, Math.min(a.right, c.right) - Math.max(a.left, c.left)) * Math.max(0, Math.min(a.bottom, c.bottom) - Math.max(a.top, c.top)); m = Math.max(m, x / (c.width * c.height)); } return [m, r.map(([n, a]) => `${n} ${Math.round(a.width)}x${Math.round(a.height)}`).join(", ")]; });
    ok(worst <= 0.1, `hero ${w}x${h}: largest overlap ${(worst * 100).toFixed(1)}% (${sizes})`);
    await p.close(); }
  for (const path of ["/", "/websites"]) for (const w of [1440, 390]) { const p = await b.newPage({ viewport: { width: w, height: 844 } }); const reqs = []; p.on("request", (r) => reqs.push(r.url())); await p.goto(BASE + path, { waitUntil: "networkidle" }); await scrollAll(p);
    ok(!reqs.some((u) => /network-hero|\.(mp4|webm)|20261222/.test(u)) && !(await p.locator("video").count()), `${path} at ${w}: no film, poster or old mockup requested`); await p.close(); }
  { const p = await b.newPage({ viewport: { width: 1440, height: 900 } }); await p.goto(BASE + "/", { waitUntil: "load" }); const op = () => p.locator(".x-stage-before").first().evaluate((e) => +getComputedStyle(e).opacity); const seen = []; for (let i = 0; i < 28; i++) { seen.push(await op()); await p.waitForTimeout(250); }
    ok(Math.max(...seen) > 0.95 && Math.min(...seen) < 0.05, "hero: the phone goes from the old dinner hours to the new ones");
    ok((await p.locator(".x-stage-row").first().evaluate((e) => getComputedStyle(e).animationDuration)) === "5.5s", "hero: the pulse is 5.5s");
    const btn = p.getByRole("button", { name: "Pause the publishing animation" }); await btn.focus(); await p.keyboard.press("Enter"); await p.waitForTimeout(100);
    const still = await p.evaluate(() => document.querySelector(".x-stage").getAnimations({ subtree: true }).filter((a) => a.animationName).length);
    ok(still === 0 && (await op()) === 0, "hero: Enter pauses it on the finished state"); await p.keyboard.press("Space"); ok(await btn.isVisible(), "hero: Space plays it again"); await p.close(); }
  // Actions: no pills anywhere, and room to tap.
  { const p = await b.newPage({ viewport: { width: 1440, height: 900 } }); const bad = []; let n = 0;
    for (const path of paths) { await p.goto(BASE + path, { waitUntil: "load" }); const r = await p.$$eval(".ix-btn, a, button", (es) => es.filter((e) => e.offsetParent && (e.classList.contains("ix-btn") || /^(request a demo|explore informax cloud|talk to informax)/i.test(e.textContent.trim()) && getComputedStyle(e).backgroundColor !== "rgba(0, 0, 0, 0)")).map((e) => [e.textContent.trim().slice(0, 30), parseFloat(getComputedStyle(e).borderRadius) || 0, Math.round(e.getBoundingClientRect().height)])); n += r.length; bad.push(...r.filter(([, rad, h]) => rad > 3 || h < 44).map((x) => path + " " + x.join(" "))); }
    ok(n > 60 && !bad.length, `${n} actions on ${paths.length} routes: corners 3px or less, at least 44px tall ${bad.slice(0, 5).join("; ")}`); await p.close(); }
  // Drawer actions on screen without scrolling, Sign in first.
  for (const path of ["/", "/pricing"]) for (const [w, h] of [[320, 568], [390, 844]]) { const p = await b.newPage({ viewport: { width: w, height: h } }); await p.goto(BASE + path, { waitUntil: "load" }); await p.waitForTimeout(400); await p.getByRole("button", { name: "Open menu" }).click(); await p.waitForTimeout(700); const n = p.locator("#mobile-nav"); const s = await n.getByRole("link", { name: /Sign in/ }).boundingBox(), d = await n.getByRole("link", { name: "Request a demo" }).boundingBox();
    ok(s.y > 0 && s.y + s.height <= d.y && d.y + d.height <= h && s.height >= 44, `${path} menu at ${w}x${h}: Sign in (${Math.round(s.y)}) above Request a demo (ends ${Math.round(d.y + d.height)}), no scrolling`); await p.close(); }
  // Links inside sentences are at least 24px tall on phones.
  for (const path of ["/enquire", "/contact", "/privacy-policy", "/terms-and-conditions", "/cookie-policy"]) { const p = await b.newPage({ viewport: { width: 390, height: 844 } }); await p.goto(BASE + path, { waitUntil: "load" }); const hs = await p.locator("main a[href]").evaluateAll((e) => e.map((x) => Math.min(...[...x.getClientRects()].map((r) => Math.min(r.height, r.width))))); ok(hs.length > 0 && Math.min(...hs) >= 24, `${path}: smallest link ${Math.min(...hs)}px (${hs.length} links)`); await p.close(); }
  // The sector Scan Points lean on hover only when motion is allowed.
  for (const m of ["no-preference", "reduce"]) { const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: m }); const p = await ctx.newPage(); await p.goto(BASE + "/", { waitUntil: "load" }); const c = p.locator("a.group[href='/hospitality']").first(); await c.scrollIntoViewIfNeeded(); await p.waitForTimeout(700); await c.hover(); await p.waitForTimeout(400); const r = await c.locator(".x-standee").evaluate((e) => getComputedStyle(e).rotate); ok(r === (m === "reduce" ? "none" : "1.5deg"), `sector Scan Point on hover, motion ${m}: ${r}`); await ctx.close(); }

  // Switchers: the pill slides, keys move choice and focus.
  for (const [path, name] of [["/how-it-works", "Where Scan Points go"], ["/informax-cloud", "The levels of Informax Cloud"]]) {
    const p = await b.newPage({ viewport: { width: 1440, height: 900 } }); await p.goto(BASE + path, { waitUntil: "load" });
    const l = p.getByRole("tablist", { name }); await l.scrollIntoViewIfNeeded(); await p.waitForTimeout(700);
    ok((await l.locator(".x-pill").evaluate((e) => getComputedStyle(e).transitionDuration)).startsWith("0.28s"), `${path}: pill moves in 280ms`);
    const tabs = l.getByRole("tab"); await tabs.nth(0).click(); const total = await tabs.count();
    for (const [key, at] of [["ArrowRight", 1], ["End", total - 1], ["ArrowRight", 0], ["ArrowLeft", total - 1], ["Home", 0]]) {
      await p.keyboard.press(key); await p.waitForTimeout(450);
      const s = await tabs.nth(at).evaluate((e) => { const a = e.getBoundingClientRect(), c = e.parentElement.querySelector(".x-pill").getBoundingClientRect(); return [e.getAttribute("aria-selected") === "true", document.activeElement === e, Math.abs(a.x - c.x) < 1.5 && Math.abs(a.width - c.width) < 1.5]; });
      ok(s.every(Boolean), `${path}: ${key} selects, focuses and moves the pill to tab ${at + 1} (${s})`); }
    await p.close(); }

  // Laptop un-tilt.
  { const p = await b.newPage({ viewport: { width: 1440, height: 900 } }); await p.goto(BASE + "/informax-cloud", { waitUntil: "load" }); const t = () => p.locator(".x-untilt > *").evaluate((e) => Math.asin(new DOMMatrix(getComputedStyle(e).transform).m23) * 57.2958);
    const at = []; for (const y of [0, 200, 400]) { await p.evaluate((y) => scrollTo({ top: y, behavior: "instant" }), y); await p.waitForTimeout(200); at.push((await t()).toFixed(1)); } ok(at.join() === "4.0,2.0,0.0", `laptop tilt at 0/200/400px: ${at}`); await p.close(); }

  // Reduced motion, and no JavaScript: everything visible at once, nothing moving.
  for (const opt of [{ reducedMotion: "reduce" }, { javaScriptEnabled: false }]) { const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, ...opt }); const p = await ctx.newPage(); let n = 0, mv = 0;
    for (const path of paths) { await p.goto(BASE + path, { waitUntil: "load" }); await p.waitForTimeout(opt.reducedMotion ? 350 : 1700); 
      if (opt.reducedMotion) { n += await hiddenCount(p); mv += await p.evaluate(() => document.getAnimations().filter((a) => a.playState === "running" && !/color|opacity|filter/.test(a.transitionProperty ?? "")).length); }
      else n += (await p.locator("[data-reveal],[data-reveal-item]").evaluateAll((es) => es.filter((e) => +getComputedStyle(e).opacity < 0.99).length)); }
    ok(n === 0 && mv === 0, `${JSON.stringify(opt)}: ${n} hidden, ${mv} moving, over ${paths.length} routes`); await ctx.close(); }

  // Redirects and headers.
  { const p = await b.newPage(); for (const [f, t] of [["/privacy", "/privacy-policy"], ["/terms", "/terms-and-conditions"], ["/cookies", "/cookie-policy"], ["/login", "https://informax.cloud/login"]]) { const r = await p.request.get(BASE + f, { maxRedirects: 0 }); ok(r.status() === 301 && r.headers().location === t, `${f} -> ${r.status()} ${r.headers().location}`); }
    ok((await p.request.get(BASE + "/")).headers()["access-control-allow-origin"] !== "*", "HTML does not allow every origin");
    await p.goto(BASE + "/pricing"); ok(await p.getByText("Registered in England and Wales, company number 17337593").isVisible(), "footer carries the company registration");
    ok((await p.locator("details").count()) === 3 && (await p.getByRole("heading", { name: /What.s included in every property/ }).isVisible()), "pricing: checklist and three questions");
    const pills = []; for (const path of ["/enquire", "/contact"]) { await p.goto(BASE + path); pills.push(...(await p.locator("fieldset label:has(input[type=checkbox])").evaluateAll((e) => e.map((x) => x.getBoundingClientRect().height)))); } ok(pills.length === 10 && pills.every((h) => h >= 44 && h < 50), `five single-line pills on each form (${[...new Set(pills)]}px)`);
    await p.close(); }

  // Cold load: bytes over the network and time to a quiet network.
  for (const path of ["/", "/websites"]) for (const w of [1440, 390]) { const ctx = await b.newContext({ viewport: { width: w, height: w > 1000 ? 900 : 844 }, deviceScaleFactor: 2 }); const p = await ctx.newPage(); const cdp = await ctx.newCDPSession(p); await cdp.send("Network.enable"); await cdp.send("Network.setCacheDisabled", { cacheDisabled: true }); let bytes = 0; cdp.on("Network.dataReceived", (e) => (bytes += e.encodedDataLength)); const t = Date.now(); await p.goto(BASE + path, { waitUntil: "networkidle" }); const ms = Date.now() - t;
    ok(ms < 2000 && bytes < 1.5e6, `${path} at ${w} (2x screen): ${(bytes / 1024).toFixed(0)} KB, network idle in ${ms} ms including the 500 ms quiet window`); await ctx.close(); }
}
await b.close();
console.log(failures ? `\n${failures} FAILED` : "\nALL PASSED"); process.exit(failures ? 1 : 0);
