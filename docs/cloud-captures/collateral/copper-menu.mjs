// The Copper Table, Soho: the dinner menu. A bold contemporary restaurant in ink and copper: condensed display type,
// soft-serif descriptions, mono prices, a circular seal and original illustration. `updated` is the same menu after the
// kitchen runs out of sea bass and replaces it with roast Cornish hake (marked "Tonight").
import { fonts, sheet } from "./common.mjs";

const INK = "#14100d";
const INK2 = "#201812";
const COPPER = "#d27a3e";
const COPPER_HI = "#eb9a5a";
const COPPER_DK = "#8e4b22";
const CREAM = "#f3e7d3";
const MUTED = "#b9a58b";

const plate = (inner) => `<svg viewBox="0 0 100 100" width="100%" height="100%" aria-hidden="true">
  <defs>
    <radialGradient id="pl" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#3a2a1e"/><stop offset="1" stop-color="#1b130d"/></radialGradient>
    <linearGradient id="bass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9c7a55"/><stop offset=".5" stop-color="#d8c4a2"/><stop offset="1" stop-color="#f1e4cb"/></linearGradient>
    <linearGradient id="fin" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${COPPER_DK}"/><stop offset="1" stop-color="${COPPER}"/></linearGradient>
    <radialGradient id="broth" cx=".5" cy=".5" r=".55"><stop offset="0" stop-color="#e9ae45"/><stop offset="1" stop-color="#bf7a27"/></radialGradient>
    <linearGradient id="crust" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9a05d"/><stop offset="1" stop-color="#f1dcb8"/></linearGradient>
  </defs>
  <circle cx="50" cy="50" r="48.6" fill="url(#pl)" stroke="${COPPER}" stroke-width="1.5"/>
  <circle cx="50" cy="50" r="41" fill="none" stroke="${COPPER}" stroke-width=".5" opacity=".55"/>
  ${inner}
</svg>`;

/** Before: a whole line-caught sea bass with lemon and samphire. */
const SEA_BASS = plate(`
  <g stroke="#1b130d" stroke-width=".9" stroke-linejoin="round">
    <path d="M80 50 L95 37 Q91 50 95 63 Z" fill="url(#fin)"/>
    <path d="M30 37 L34 26 L40 34 L46 24 L52 33 L58 25 L63 36 Z" fill="url(#fin)"/>
    <path d="M44 64 L40 74 L52 66 Z" fill="url(#fin)"/>
    <path d="M15 50 C22 36 44 31 62 37 C72 41 78 46 82 50 C78 54 72 60 62 63 C44 69 22 64 15 50 Z" fill="url(#bass)"/>
  </g>
  <path d="M15 50 C30 49 60 50 82 50" fill="none" stroke="${COPPER}" stroke-width=".9" opacity=".8"/>
  <g fill="none" stroke="#8a6a45" stroke-width=".7" opacity=".75">
    ${[42, 55].flatMap((y) => [38, 45, 52, 59, 66, 73].map((x, i) => `<path d="M${x + (y === 55 ? 3 : 0)} ${y - (i % 2) * 0.0} q3.4 3.2 6.8 0"/>`)).join("")}
    ${[48.5].flatMap((y) => [34, 41, 48, 55, 62, 69].map((x) => `<path d="M${x} ${y} q3.4 3.2 6.8 0"/>`)).join("")}
  </g>
  <path d="M30 40 Q34 50 30 61" fill="none" stroke="#6b4e2e" stroke-width="1"/>
  <circle cx="23.5" cy="46" r="2.8" fill="${CREAM}" stroke="#1b130d" stroke-width=".7"/><circle cx="23.2" cy="46" r="1.3" fill="#1b130d"/>
  <path d="M15.5 50.8 Q19 52 22 51.5" fill="none" stroke="#6b4e2e" stroke-width=".8"/>
  <g transform="translate(22 78)"><path d="M0 0 a12 12 0 0 1 24 0 Z" fill="#ecc44a" stroke="#1b130d" stroke-width=".8"/><path d="M12 0 L5 -8 M12 0 V-12 M12 0 L19 -8" stroke="#fff3b8" stroke-width=".7"/></g>
  <g stroke="#6f9a5a" stroke-width="1.6" stroke-linecap="round">${[0, 1, 2, 3, 4].map((i) => `<path d="M${64 + i * 3.2} 84 q${i % 2 ? 2 : -2} -9 ${i - 2} -16"/>`).join("")}</g>`);

/** After: roast Cornish hake in saffron broth with mussels, leeks and sea herbs. */
const HAKE = plate(`
  <circle cx="50" cy="50" r="35" fill="url(#broth)" stroke="#a8671b" stroke-width=".8"/>
  <circle cx="50" cy="50" r="30" fill="none" stroke="#f6cd78" stroke-width=".5" opacity=".6"/>
  <g stroke="#2a1d10" stroke-width=".9" stroke-linejoin="round">
    <path d="M24 52 C26 39 44 32 62 36 C77 39 82 49 76 58 C68 67 44 69 31 63 C27 61 24 57 24 52 Z" fill="url(#crust)"/>
    <path d="M30 44 C40 36 60 34 72 40 C64 38 44 39 34 48 Z" fill="${COPPER}" opacity=".85" stroke="none"/>
  </g>
  <g stroke="#9a6a35" stroke-width=".8" opacity=".75" fill="none"><path d="M34 50 L44 40 M42 56 L54 42 M52 60 L64 44 M62 62 L72 48"/></g>
  ${[[22, 38, -30], [76, 30, 20], [78, 70, 50], [26, 70, -50]]
    .map(([x, y, r]) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-8 0 Q0 -9 8 0 Q0 7 -8 0 Z" fill="#1d2630" stroke="#0b0f14" stroke-width=".7"/><path d="M-5 0 Q0 -5 5 0" fill="none" stroke="#55708a" stroke-width=".7"/><path d="M-6 1 Q0 5 6 1" fill="#f0a35a" opacity=".9"/></g>`)
    .join("")}
  <g fill="none" stroke="#7aa35e" stroke-width="1.5">${[[40, 28], [47, 25], [56, 26], [34, 34]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.1"/>`).join("")}</g>
  <g stroke="#8db86f" stroke-width=".9" stroke-linecap="round" fill="none"><path d="M64 70 q4 -8 10 -10 M66 71 q2 -9 6 -12 M70 72 q6 -6 12 -6 M62 68 q0 -9 3 -13"/></g>
  <circle cx="30" cy="30" r="1.4" fill="#f6cd78"/><circle cx="68" cy="28" r="1.2" fill="#f6cd78"/><circle cx="52" cy="76" r="1.3" fill="#f6cd78"/>`);

const SCALLOP = `<svg viewBox="0 0 60 60" width="100%" height="100%" aria-hidden="true" fill="none" stroke="${COPPER}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
  <path d="M30 50 C12 47 4 32 8 20 C16 22 22 14 30 8 C38 14 44 22 52 20 C56 32 48 47 30 50 Z" fill="${INK2}"/>
  ${[-3, -2, -1, 0, 1, 2, 3].map((i) => `<path d="M30 50 L${30 + i * 8.2} ${i === 0 ? 11 : 20 - Math.abs(i) * 1.2}"/>`).join("")}
  <path d="M24 53 H36 L34 57 H26 Z" fill="${COPPER}" stroke="none"/>
  <ellipse cx="44" cy="46" rx="6.5" ry="4" fill="${COPPER_HI}" stroke="none" opacity=".95"/>
</svg>`;

const APPLE = `<svg viewBox="0 0 60 60" width="100%" height="100%" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">
  <path d="M30 19 C21 11 8 17 9 31 C10 44 20 54 30 50 C40 54 50 44 51 31 C52 17 39 11 30 19 Z" fill="${INK2}" stroke="${COPPER}" stroke-width="1.7"/>
  <path d="M30 19 C31 14 33 11 36 8" fill="none" stroke="${COPPER}" stroke-width="2"/>
  <path d="M35 14 C41 9 49 11 49 11 C47 17 41 19 35 14 Z" fill="${COPPER_HI}" stroke="none"/>
  <path d="M17 29 C17 36 21 43 27 46" fill="none" stroke="${COPPER_HI}" stroke-width="1.3" opacity=".8"/>
  <g stroke="${COPPER}" stroke-width=".8" opacity=".7" fill="none"><path d="M24 31 q3 -2 6 0 q3 2 6 0"/></g>
</svg>`;

const seal = `<svg viewBox="0 0 120 120" width="27mm" height="27mm" aria-hidden="true">
  <defs><path id="ring" d="M60 60 m-40.5 0 a40.5 40.5 0 1 1 81 0 a40.5 40.5 0 1 1 -81 0"/></defs>
  <circle cx="60" cy="60" r="57" fill="${COPPER}"/>
  <circle cx="60" cy="60" r="54" fill="none" stroke="${INK}" stroke-width=".9"/>
  <circle cx="60" cy="60" r="35" fill="${INK}"/>
  <text font-family="Anton" font-size="11" fill="${INK}"><textPath href="#ring" startOffset="0" textLength="251" lengthAdjust="spacing">DINNER · AUTUMN · SOHO · LONDON ·</textPath></text>
  <g stroke="${COPPER}" stroke-width="1.4" stroke-linecap="round" fill="none">${Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * 2 * Math.PI; return `<path d="M${(60 + Math.cos(a) * 29).toFixed(1)} ${(60 + Math.sin(a) * 29).toFixed(1)} L${(60 + Math.cos(a) * 33).toFixed(1)} ${(60 + Math.sin(a) * 33).toFixed(1)}"/>`; }).join("")}</g>
  <text x="60" y="73" text-anchor="middle" font-family="Anton" font-size="38" fill="${COPPER_HI}">CT</text>
</svg>`;

const dish = (name, desc, price) => `<div class="d"><div class="dn">${name}</div><div class="dp">${price}</div><div class="dd">${desc}</div></div>`;
const head = (t, art) => `<div class="h"><span>${t}</span><i></i><div class="art">${art}</div></div>`;

export function copperMenu(updated) {
  const css = `${fonts([
    ["Anton", "anton", 400],
    ["Fraunces", "fraunces", 400], ["Fraunces", "fraunces", 600], ["Fraunces", "fraunces", 800], ["Fraunces", "fraunces", 400, "italic"],
    ["DM Mono", "dm-mono", 400], ["DM Mono", "dm-mono", 500],
  ])}
body{background:${INK};color:${CREAM};font-family:Fraunces,serif}
.page{background:radial-gradient(90% 40% at 100% 0%,rgba(210,122,62,.28),transparent 70%),${INK}}
.top{display:flex;justify-content:space-between;align-items:flex-start;padding:8mm 10mm 0 11mm}
.wm{font-family:Anton;line-height:.88;text-transform:uppercase}
.wm small{display:inline-block;font-size:8pt;letter-spacing:.42em;color:${COPPER_HI};border:.3mm solid ${COPPER};padding:.8mm 2.2mm .6mm;margin-bottom:2.4mm}
.wm b{display:block;font-weight:400;font-size:44pt;letter-spacing:.01em;color:${COPPER}}
.wm span{display:block;font-size:44pt;letter-spacing:.01em;color:${CREAM}}
.tag{margin:2.6mm 11mm 0;font-family:Fraunces;font-style:italic;font-size:9.4pt;color:${MUTED};display:flex;gap:2.4mm;align-items:center}
.tag::before{content:"";width:9mm;height:.5mm;background:${COPPER}}
.body{padding:0 11mm}
.h{display:flex;align-items:center;gap:3mm;margin:4.2mm 0 1.8mm;height:9mm}
.h span{font-family:Anton;font-size:17pt;letter-spacing:.07em;color:${COPPER};text-transform:uppercase}
.h i{flex:1;height:.4mm;background:linear-gradient(90deg,${COPPER},rgba(210,122,62,.15))}
.h .art{width:9mm;height:9mm}
.d{display:grid;grid-template-columns:1fr auto;column-gap:3mm;padding:1.1mm 0}
.dn{font-weight:600;font-size:11.2pt;line-height:1.15;color:${CREAM}}
.dp{font-family:"DM Mono";font-weight:500;font-size:9.6pt;color:${COPPER_HI};padding-top:.5mm}
.dd{grid-column:1/2;font-style:italic;font-size:8.1pt;line-height:1.3;color:${MUTED};margin-top:.5mm}
.feat{position:relative;display:grid;grid-template-columns:27mm 1fr;gap:3.6mm;align-items:center;margin:1.2mm 0 1.6mm;padding:3mm 3.4mm 3mm 3mm;border-radius:3.4mm;background:linear-gradient(135deg,#2a1e15,#1c140e);border:.35mm solid ${COPPER}}
.feat .pl{width:27mm;height:27mm}
.feat .fn{font-weight:800;font-size:15pt;line-height:1.05;color:#fff}
.feat .fd{font-style:italic;font-size:8.6pt;line-height:1.3;color:#d8c8ac;margin-top:1.2mm}
.feat .fp{font-family:"DM Mono";font-weight:500;font-size:14pt;color:${COPPER_HI};margin-top:1.8mm}
.stamp{position:absolute;right:3mm;top:-3.2mm;font-family:Anton;font-size:8.4pt;letter-spacing:.22em;text-transform:uppercase;background:${COPPER};color:${INK};padding:.9mm 2.6mm .7mm;transform:rotate(-3deg);border-radius:.8mm}
.foot{position:absolute;left:11mm;right:11mm;bottom:5mm;display:flex;justify-content:space-between;gap:6mm;font-style:italic;font-size:6.6pt;line-height:1.4;color:#9c8a72;border-top:.3mm solid rgba(210,122,62,.5);padding-top:2mm}`;
  const feature = updated
    ? `<div class="feat" data-hl="dish"><span class="stamp">Tonight</span><div class="pl">${HAKE}</div><div><div class="fn">Roast Cornish hake</div><div class="fd">Mussels, saffron and fennel broth, charred leeks, sea herbs</div><div class="fp">£27</div></div></div>`
    : `<div class="feat" data-hl="dish"><span class="stamp">From the coast</span><div class="pl">${SEA_BASS}</div><div><div class="fn">Line-caught sea bass</div><div class="fd">Brown shrimp butter, crushed Jersey Royals, samphire</div><div class="fp">£29</div></div></div>`;
  const body = `
  <div class="top"><div class="wm"><small>The</small><b>Copper</b><span>Table</span></div>${seal}</div>
  <div class="tag">Dinner, autumn · cooked over fire in Soho</div>
  <div class="body">
    ${head("To begin", SCALLOP)}
    ${dish("Heritage beetroot", "Whipped goat’s curd, toasted hazelnut, blood orange", "£11")}
    ${dish("Orkney scallop", "Cauliflower, golden raisin, curry oil", "£16")}
    ${dish("Ham hock terrine", "Piccalilli, pickled shallot, sourdough", "£12")}
    ${head("Mains", "")}
    ${feature}
    ${dish("Aged sirloin of beef", "Bone marrow, triple-cooked chips, watercress, peppercorn sauce", "£34")}
    ${dish("Wild mushroom risotto", "Aged Parmesan, truffle, crispy sage", "£21")}
    ${dish("Free-range chicken", "Hispi cabbage, smoked bacon, tarragon jus", "£25")}
    ${head("To finish", APPLE)}
    ${dish("Dark chocolate delice", "Salted caramel, crème fraîche", "£10")}
    ${dish("Bramley apple tart", "Calvados ice cream", "£9")}
  </div>
  <div class="foot"><span>Please tell your server about any allergies.</span><span style="text-align:right;text-wrap:balance">A discretionary service charge of 12.5% is added to your bill.</span></div>`;
  return sheet({ title: updated ? "Dinner menu (hake tonight)" : "Dinner menu", css, body });
}
