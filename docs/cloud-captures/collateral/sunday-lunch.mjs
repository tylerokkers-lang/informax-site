// The Copper Table's Sunday lunch on the terrace: a sunny, illustrated bistro special. Butter yellow, tomato red and
// olive; a striped awning, a hand-lettered script and an illustrated roast. It is the temporary menu the terrace shows
// for the afternoon, so it looks nothing like the dinner menu on purpose.
import { fonts, sheet, rng } from "./common.mjs";

const SUN = "#ffd45a";
const RAY = "#ffe38d";
const RED = "#d2412c";
const CREAM = "#fff6df";
const OLIVE = "#5f7a35";
const INK = "#2b1f15";
const SKY = "#4b86a6";

function rays() {
  const n = 28;
  let d = "";
  for (let i = 0; i < n; i += 2) {
    const a0 = (i / n) * 2 * Math.PI, a1 = ((i + 1) / n) * 2 * Math.PI, R = 400;
    d += `<path d="M84 52 L${(84 + Math.cos(a0) * R).toFixed(1)} ${(52 + Math.sin(a0) * R).toFixed(1)} L${(84 + Math.cos(a1) * R).toFixed(1)} ${(52 + Math.sin(a1) * R).toFixed(1)} Z" fill="${RAY}"/>`;
  }
  return `<svg viewBox="0 0 120 240" width="120mm" height="240mm" style="position:absolute;inset:0" aria-hidden="true"><rect width="120" height="240" fill="${SUN}"/>${d}
  <circle cx="84" cy="52" r="23" fill="#ff9d2e"/><circle cx="84" cy="52" r="19" fill="#ffb53d"/><circle cx="84" cy="52" r="14" fill="#ffc95a" opacity=".9"/></svg>`;
}

function awning() {
  const w = 10;
  let s = "";
  for (let i = 0; i < 12; i++) {
    const c = i % 2 ? CREAM : RED;
    s += `<rect x="${i * w}" y="0" width="${w}" height="15" fill="${c}"/><path d="M${i * w} 15 a5 5 0 0 0 10 0 Z" fill="${c}"/>`;
  }
  return `<svg viewBox="0 0 120 24" width="120mm" height="24mm" style="position:absolute;left:0;top:0" aria-hidden="true">
  <defs><linearGradient id="sh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".0"/><stop offset="1" stop-color="#7a4a00" stop-opacity=".28"/></linearGradient></defs>
  <rect x="0" y="16" width="120" height="8" fill="url(#sh)"/>${s}<rect x="0" y="0" width="120" height="2.4" fill="#8f2a1b"/></svg>`;
}

/** A roast chicken on a blue-rimmed platter with crispy potatoes, lemons and rosemary. */
function roast() {
  const r = rng(17);
  const specks = Array.from({ length: 22 }, () => { const a = r() * 6.28, d = Math.sqrt(r()); return `<circle cx="${(100 + Math.cos(a) * d * 40).toFixed(1)}" cy="${(56 + Math.sin(a) * d * 17).toFixed(1)}" r="${(0.6 + r() * 0.7).toFixed(1)}"/>`; }).join("");
  const potato = (x, y, r = 1) => `<g transform="translate(${x} ${y}) rotate(${(x * 7) % 40 - 20}) scale(${r})"><ellipse rx="9" ry="6.2" fill="#e8ad46" stroke="#a8691c" stroke-width="1"/><ellipse cx="-2" cy="-1.6" rx="4" ry="2" fill="#f6cf74" opacity=".8"/></g>`;
  const lemon = (x, y) => `<g transform="translate(${x} ${y})"><circle r="9.5" fill="#f3d03a" stroke="#b8941a" stroke-width="1"/><circle r="7.4" fill="#fbeb8a"/>${Array.from({ length: 8 }, (_, i) => `<path d="M0 0 L${(Math.cos((i * Math.PI) / 4) * 7.2).toFixed(1)} ${(Math.sin((i * Math.PI) / 4) * 7.2).toFixed(1)}" stroke="#e8c63a" stroke-width=".9"/>`).join("")}</g>`;
  const sprig = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})" stroke="${OLIVE}" stroke-linecap="round"><path d="M0 0 L26 0" stroke-width="1.5"/>${Array.from({ length: 7 }, (_, i) => `<path d="M${4 + i * 3.4} 0 l4 -5 M${4 + i * 3.4} 0 l4 5" stroke-width="1.2"/>`).join("")}</g>`;
  return `<svg viewBox="0 0 200 118" width="74mm" height="43.7mm" aria-hidden="true">
  <defs>
    <linearGradient id="skin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e79a38"/><stop offset=".6" stop-color="#c0661f"/><stop offset="1" stop-color="#8b4414"/></linearGradient>
    <radialGradient id="hi" cx=".4" cy=".3" r=".6"><stop offset="0" stop-color="#ffd488" stop-opacity=".85"/><stop offset="1" stop-color="#ffd488" stop-opacity="0"/></radialGradient>
  </defs>
  <ellipse cx="100" cy="108" rx="82" ry="6" fill="#7a4a00" opacity=".18"/>
  <ellipse cx="100" cy="86" rx="94" ry="29" fill="${CREAM}" stroke="${SKY}" stroke-width="3.2"/>
  <ellipse cx="100" cy="86" rx="80" ry="21" fill="none" stroke="${SKY}" stroke-width="1" stroke-dasharray="3 3"/>
  ${potato(34, 92)}${potato(48, 100, .9)}${potato(160, 98, 1)}${potato(172, 90, .85)}${potato(60, 78, .8)}${potato(150, 80, .8)}
  ${sprig(18, 74, -12)}${sprig(150, 106, 168)}
  <g stroke="#2b1f15" stroke-width="1.1" stroke-linejoin="round">
    <path d="M52 66 C52 44 78 34 100 34 C124 34 148 44 148 66 C148 84 126 92 100 92 C74 92 52 84 52 66 Z" fill="url(#skin)"/>
    <path d="M56 60 C42 54 38 68 52 74" fill="url(#skin)"/><path d="M144 60 C158 54 162 68 148 74" fill="url(#skin)"/>
  </g>
  <ellipse cx="88" cy="52" rx="30" ry="14" fill="url(#hi)"/>
  <path d="M100 35 C97 48 97 60 100 72" fill="none" stroke="#8b4414" stroke-width="1.6" stroke-linecap="round" opacity=".7"/>
  <g fill="#7b3a10" opacity=".45">${specks}</g>
  <path d="M68 50 C74 42 82 39 90 38" fill="none" stroke="#ffe0a0" stroke-width="2" stroke-linecap="round" opacity=".85"/><path d="M110 38 C118 39 126 42 131 49" fill="none" stroke="#ffe0a0" stroke-width="1.6" stroke-linecap="round" opacity=".6"/>
  <g stroke="#2b1f15" stroke-width="1.1" stroke-linejoin="round">
    <path d="M142 62 C152 74 140 92 122 93 C112 92 108 80 116 70 C122 62 134 56 142 62 Z" fill="url(#skin)"/>
    <path d="M58 62 C48 74 60 92 78 93 C88 92 92 80 84 70 C78 62 66 56 58 62 Z" fill="url(#skin)"/>
  </g>
  <path d="M62 70 C62 66 66 64 70 65" fill="none" stroke="#ffe0a0" stroke-width="2" stroke-linecap="round" opacity=".8"/><path d="M138 70 C138 66 134 64 130 65" fill="none" stroke="#ffe0a0" stroke-width="2" stroke-linecap="round" opacity=".8"/>
  ${lemon(30, 62)}${lemon(172, 64)}
  <g stroke="#ffffff" stroke-width="2" stroke-linecap="round" fill="none" opacity=".75"><path d="M84 22 q-5 -7 0 -13 q5 -6 0 -12"/><path d="M104 20 q-5 -7 0 -13 q5 -6 0 -11"/><path d="M122 24 q-5 -7 0 -12"/></g>
</svg>`;
}

const item = (n, d, note = "") => `<div class="it"><b>${n}</b>${note ? `<em>${note}</em>` : ""}<span>${d}</span></div>`;

export function sundayLunch() {
  const css = `${fonts([
    ["Pacifico", "pacifico", 400], ["Gloock", "gloock", 400], ["Caveat Brush", "caveat-brush", 400],
    ["DM Sans", "dm-sans", 400], ["DM Sans", "dm-sans", 500], ["DM Sans", "dm-sans", 700],
  ])}
body{background:${SUN};color:${INK};font-family:"DM Sans",sans-serif}
.t{position:absolute;left:0;right:0;top:21.5mm;text-align:center}
.sun{font-family:Pacifico;font-size:50pt;line-height:1.02;color:${RED};text-shadow:.9mm .9mm 0 ${CREAM},-.2mm -.2mm 0 ${CREAM};transform:rotate(-4deg);display:inline-block}
.lunch{font-family:Gloock;font-size:36pt;line-height:.95;letter-spacing:.09em;color:${INK};margin-top:1.4mm}
.hand{font-family:"Caveat Brush";font-size:17pt;color:${RED};margin-top:1.2mm;transform:rotate(-2deg)}
.sticker{position:absolute;right:7mm;top:69mm;width:24mm;height:24mm;border-radius:50%;background:${OLIVE};color:${CREAM};display:flex;flex-direction:column;align-items:center;justify-content:center;transform:rotate(10deg);border:.6mm dashed ${CREAM};outline:1.2mm solid ${OLIVE};text-align:center;line-height:1.05}
.sticker b{font-family:Gloock;font-weight:400;font-size:12pt}
.sticker span{font-family:"Caveat Brush";font-size:10.4pt}
.roast{position:absolute;left:12mm;top:67.5mm}
.card{position:absolute;left:8mm;right:8mm;top:110mm;bottom:18.5mm;background:${CREAM};border-radius:4mm;padding:3.6mm 5.6mm 3mm;box-shadow:1mm 1mm 0 rgba(122,74,0,.35);border:.5mm solid ${INK}}
.card::before{content:"";position:absolute;inset:1.3mm;border:.3mm dashed rgba(43,31,21,.45);border-radius:3mm;pointer-events:none}
.price{display:flex;justify-content:center;gap:5mm;font-family:Gloock;font-size:12.4pt;color:${RED};padding-bottom:2.2mm;border-bottom:.35mm solid ${INK}}
.price small{font-family:"DM Sans";font-weight:700;font-size:6.4pt;letter-spacing:.14em;text-transform:uppercase;color:${INK};display:block;text-align:center;margin-top:.4mm}
.sec{font-family:"Caveat Brush";font-size:13.2pt;color:${OLIVE};margin:1.9mm 0 .2mm;display:flex;align-items:center;gap:2mm}
.sec small{font-size:9.6pt;color:${RED}}
.sec::after{content:"";flex:1;border-bottom:.3mm dotted ${OLIVE}}
.it{padding:.5mm 0;line-height:1.25}
.it b{font-family:Gloock;font-weight:400;font-size:10.8pt;color:${INK}}
.it em{font-style:normal;font-family:"DM Sans";font-weight:700;font-size:5.8pt;letter-spacing:.12em;text-transform:uppercase;background:${OLIVE};color:${CREAM};border-radius:2mm;padding:.4mm 1.6mm;margin-left:1.8mm;vertical-align:.4mm}
.it span{display:block;font-size:8pt;color:#5a4a3a;margin-top:.2mm}
.foot{position:absolute;left:0;right:0;bottom:5.6mm;text-align:center;font-family:Gloock;font-size:9.4pt;color:${INK};letter-spacing:.04em}
.foot small{display:block;font-family:"DM Sans";font-weight:500;font-size:6.8pt;letter-spacing:.06em;margin-top:.8mm}`;
  const body = `${rays()}${awning()}
  <div class="t"><div class="sun">Sunday</div><div class="lunch">LUNCH</div><div class="hand">on the terrace, all afternoon</div></div>
  <div class="sticker"><b>Sundays</b><span>only</span><span>12 – 4.30</span></div>
  <div class="roast">${roast()}</div>
  <div class="card">
    <div class="price"><div>Two courses £24<small>Add a pudding for £5</small></div></div>
    <div class="sec">To start</div>
    ${item("Heritage tomato &amp; burrata", "Basil oil, grilled sourdough")}
    ${item("Chilled pea soup", "Mint, crème fraîche, crispy shallots", "v")}
    <div class="sec">From the roast <small>with crispy potatoes, greens &amp; gravy</small></div>
    ${item("Roast chicken", "Bread sauce, sage and onion stuffing")}
    ${item("Sirloin of beef", "Yorkshire pudding, horseradish cream", "+£4")}
    ${item("Mushroom &amp; chestnut wellington", "Red wine gravy", "v")}
    <div class="sec">Afters</div>
    ${item("Sticky toffee pudding", "Butterscotch sauce, clotted cream")}
    ${item("Lemon posset", "Rhubarb, shortbread")}
  </div>
  <div class="foot">Served 12:00 – 16:30 on the terrace<small>Gone when it’s gone · Ask your server for today’s extras</small></div>`;
  return sheet({ title: "Sunday lunch", css, body });
}
