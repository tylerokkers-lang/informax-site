// Sample guest pages for settings with no captured screen (390 x 844 px, rendered to images by ../make-samples.mjs).
// Four fictional clients, four art directions. Kept clear of the camera cut-out the website draws at the top of a phone.
import { fonts, rng } from "./common.mjs";
import { crest } from "./marlowe-directory.mjs";

const doc = (css, body, h = 844) => `<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><style>*{box-sizing:border-box;margin:0;padding:0}svg{display:block}html,body{width:390px;height:${h}px;overflow:hidden}.page{position:relative;width:390px;height:${h}px;overflow:hidden}${css}</style></head><body><div class="page">${body}</div></body></html>`;

/** Marlowe Grand, reception: the directory's crest and brass, turned into an ivory welcome card with a brass key fob. */
export function reception() {
  const row = (a, s, b, t = "") => `<div class="r"><div><b>${a}</b>${t ? `<em>${t}</em>` : ""}<span>${s}</span></div><strong>${b}</strong></div>`;
  return doc(`${fonts([["Cormorant", "cormorant-garamond", 500], ["Cormorant", "cormorant-garamond", 600], ["Cormorant", "cormorant-garamond", 500, "italic"], ["Garamond", "eb-garamond", 400], ["Garamond", "eb-garamond", 500], ["Jost", "jost", 500]])}
.page{background:radial-gradient(130% 60% at 50% 0,#fffaf0,#f1e7d2);color:#12203a;font-family:Garamond}
.page::before{content:"";position:absolute;inset:14px;border:1px solid #b2935a;outline:1px solid rgba(178,147,90,.45);outline-offset:3px;border-radius:32px}
.top{padding-top:62px;text-align:center}.top svg{margin:0 auto}
h1{font:600 41px/1 Cormorant;margin-top:12px}.w{font:500 9.5px Jost;letter-spacing:.42em;text-transform:uppercase;color:#96773c;margin-top:10px}
.it{font:italic 500 19px/1.25 Cormorant;color:#3d4960;margin:14px 60px 0;text-wrap:balance}
.fob{position:relative;margin:22px 34px 0;background:linear-gradient(150deg,#132544,#0b1628);border-radius:20px;padding:22px 20px 20px 92px;color:#f4ead2;box-shadow:0 16px 28px -14px rgba(11,22,40,.6);border:1px solid #c9a96a}
.fob svg{position:absolute;left:20px;top:20px}.fob small{font:500 9.5px Jost;letter-spacing:.34em;text-transform:uppercase;color:#d9bd82}
.fob p{font:600 29px/1.1 Cormorant;margin-top:3px}.fob i{font:400 15.5px Garamond;color:#cfc6b0}.fob i b{font-weight:500;color:#fff;letter-spacing:.03em}
h2{font:600 24px Cormorant;text-align:center;margin:24px 0 4px;display:flex;align-items:center;gap:14px;padding:0 38px}h2::before,h2::after{content:"";flex:1;height:1px;background:#c9a96a}
.r{display:flex;justify-content:space-between;align-items:center;margin:0 40px;padding:11px 0;border-bottom:1px dotted #b2935a}.r:last-child{border:0}
.r b{font-weight:500;font-size:18.5px}.r span{display:block;font-size:14.5px;color:#6a6f7a;margin-top:1px}.r strong{font:600 21px Cormorant;font-variant-numeric:lining-nums;white-space:nowrap}
.r em{font:500 9px Jost;letter-spacing:.14em;text-transform:uppercase;background:#0b1628;color:#e8cf9a;border-radius:20px;padding:3px 9px;margin-left:9px;vertical-align:3px}`,
  `<div class="top">${crest(18)}<h1>Marlowe Grand</h1><div class="w">Welcome</div><p class="it">Everything for your stay, always up to date.</p></div>
  <div class="fob"><svg width="52" height="92" viewBox="0 0 52 92" fill="none" stroke="#c9a96a" stroke-width="2.4"><circle cx="26" cy="20" r="16"/><circle cx="26" cy="20" r="6.5"/><path d="M26 36V84M26 66h13M26 77h17M39 66v7M43 77v7"/><path d="M20 42h12M20 47h12"/></svg><small>Wi-Fi</small><p>Marlowe Guest</p><i>Password <b>gardenroom</b></i></div>
  <h2>Your stay</h2>
  ${row("Breakfast", "The Garden Room", "07:00 – 10:30")}${row("Check-out", "Late check-out on request", "11:00")}${row("Concierge", "At any hour", "Dial 0")}${row("The Spa", "Lower ground floor", "09:00 – 20:00", "Offer today")}`);
}

/** Halden Gallery: a modernist exhibition guide. Oversized grotesk, one vermilion, and each work as an original abstract. */
export function gallery() {
  const art = {
    field: `<rect width="80" height="80" fill="#f0c9a0"/><rect y="30" width="80" height="50" fill="#d98a4a"/><rect y="44" width="80" height="36" fill="#7e8f4e"/><rect y="60" width="80" height="20" fill="#3f5538"/><circle cx="56" cy="24" r="10" fill="#fbf1dc"/>`,
    salt: `<rect width="80" height="80" fill="#dfe8ea"/><path d="M14 66 30 14 52 22 66 66Z" fill="#8fb3bd" opacity=".75"/><path d="M30 14 44 66H66L52 22Z" fill="#4f7f8d" opacity=".7"/><path d="M14 66 30 14 36 66Z" fill="#fff" opacity=".7"/>`,
    window: `<rect width="80" height="80" fill="#22272f"/><path d="M22 8h16v64H22zM44 8h14v64H44z" fill="#f4d67c"/><path d="M22 72 6 80h34l-2-8zM44 72l6 8h24L58 72z" fill="#f4d67c" opacity=".35"/>`,
    harbour: `<rect width="80" height="80" fill="#1d3557"/><rect y="40" width="80" height="40" fill="#14243d"/><circle cx="26" cy="38" r="13" fill="#e4572e"/><g fill="#e4572e" opacity=".7"><rect x="14" y="46" width="24" height="2.5"/><rect x="18" y="53" width="17" height="2.5"/><rect x="21" y="60" width="10" height="2.5"/></g><path d="M50 40V18l16 22z" fill="#f1ede4"/>`,
  };
  const work = (n, k, t, m) => `<div class="w"><svg viewBox="0 0 80 80" width="78" height="78">${art[k]}</svg><div><b>${t}</b><span>${m}</span></div><i>${n}</i></div>`;
  return doc(`${fonts([["Space", "space-grotesk", 400], ["Space", "space-grotesk", 500], ["Space", "space-grotesk", 700]])}
.page{background:#f7f5f0;color:#111;font-family:Space}
.bar{display:flex;justify-content:space-between;padding:58px 24px 0;font-size:13px;font-weight:500}.bar b{color:#e4401f}
h1{font-size:73px;line-height:.86;letter-spacing:-.06em;font-weight:700;padding:16px 24px 0 20px}h1 span{color:#e4401f}
.sub{display:flex;gap:18px;margin:18px 24px 0;padding-top:12px;border-top:3px solid #111;font-size:13.5px;line-height:1.35}.sub b{font-size:42px;line-height:.9;letter-spacing:-.05em}
.w{display:flex;gap:16px;align-items:center;margin:0 24px;padding:9px 0;border-bottom:1px solid #111}.w:first-of-type{border-top:0}
.w div{flex:1}.w b{display:block;font-size:19px;letter-spacing:-.025em;line-height:1.1}.w span{display:block;font-size:12.5px;color:#55524b;margin-top:4px;line-height:1.3}.w i{font-style:normal;font-weight:500;font-size:14px;color:#e4401f;align-self:flex-start;padding-top:8px}
.late{position:absolute;left:0;right:0;bottom:0;background:#e4401f;color:#fff;padding:17px 24px 26px;display:flex;justify-content:space-between;align-items:end}.late b{font-size:25px;letter-spacing:-.04em;line-height:1}.late span{font-size:12.5px;font-weight:500}`,
  `<div class="bar"><span>Halden Gallery</span><b>On now</b></div><h1>Light<br/><span>and</span><br/>Matter</h1>
  <div class="sub"><b>3</b><p>Room 3. Works are listed clockwise from the entrance.</p></div><div style="height:8px"></div>
  ${work(12, "field", "Morning Field", "Ines Varga<br/>Oil on linen, 2019")}${work(13, "salt", "Salt Study IV", "Tomas Ekholm<br/>Cast glass, 2022")}${work(14, "window", "The Long Window", "Ines Varga<br/>Oil on board, 2021")}${work(15, "harbour", "Harbour, Late", "Ada Okafor<br/>Archival print, 2023")}
  <div class="late"><b>Late opening<br/>until 21:00</b><span>This Thursday</span></div>`);
}

/** Northlight: a conference under the aurora. Grotesk, mono times, a timeline, and the moved session impossible to miss. */
export function event() {
  const r = rng(5);
  const stars = Array.from({ length: 60 }, () => `<circle cx="${(r() * 390).toFixed(0)}" cy="${(r() * 250).toFixed(0)}" r="${(r() * 1.1 + 0.3).toFixed(1)}" fill="#fff" opacity="${(r() * 0.7 + 0.2).toFixed(2)}"/>`).join("");
  const ribbon = (y, c, seed) => { const q = rng(seed); return Array.from({ length: 66 }, (_, i) => { const x = i * 6, t = i / 66, h = 70 + 60 * Math.sin(t * 7 + seed) + q() * 34, b = y + 34 * Math.sin(t * 5 + seed); return `<rect x="${x}" y="${(b - h).toFixed(0)}" width="6.6" height="${h.toFixed(0)}" fill="url(#${c})" opacity="${(0.5 + 0.4 * Math.sin(t * 9 + seed)).toFixed(2)}"/>`; }).join(""); };
  const s = (t, n, w, c = "") => `<div class="s ${c}"><time>${t}</time><div><b>${n}</b><span>${w}</span></div></div>`;
  return doc(`${fonts([["Space", "space-grotesk", 400], ["Space", "space-grotesk", 500], ["Space", "space-grotesk", 700], ["Mono", "dm-mono", 500]])}
.page{background:#070b1c;color:#f2f5ff;font-family:Space}.sky{position:absolute;left:0;top:0}
.in{position:relative;padding:62px 24px 0}.k{font:500 11.5px Mono;letter-spacing:.06em;color:#9ff5cf}
h1{font-size:62px;line-height:.9;letter-spacing:-.055em;font-weight:700;margin-top:86px}
.d{display:flex;justify-content:space-between;font:500 12.5px Mono;margin-top:14px;padding-bottom:14px;border-bottom:1px solid rgba(255,255,255,.25)}
.s{position:relative;display:grid;grid-template-columns:62px 1fr;padding:16px 0}.s time{font:500 14px/22px Mono;color:#9aa6d8}.s div{padding-left:20px;border-left:1.5px solid rgba(159,245,207,.35);margin:-16px 0;padding-top:16px;padding-bottom:16px}
.s div::before{content:"";position:absolute;left:57.5px;top:22px;width:10px;height:10px;border-radius:50%;background:#070b1c;border:2px solid #9ff5cf}
.s b{display:block;font-size:18.500px;line-height:22px;letter-spacing:-.02em;font-weight:500}.s span{font-size:13.500px;color:#aab3d6}
.s.m{background:#d5ff5c;color:#0b1020;border-radius:14px;margin:7px -12px;padding:16px 12px}.s.m time,.s.m span{color:#26300c}.s.m b{font-weight:700}.s.m div{border-color:#0b1020}.s.m div::before{left:69.5px;top:22px;background:#0b1020;border-color:#0b1020}
.s.m em{position:absolute;right:12px;top:16px;font:500 10.5px Mono;font-style:normal;background:#0b1020;color:#d5ff5c;border-radius:20px;padding:4px 9px}`,
  `<svg class="sky" width="390" height="330" viewBox="0 0 390 330"><defs><linearGradient id="a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a4dff" stop-opacity="0"/><stop offset=".5" stop-color="#3f7dff" stop-opacity=".4"/><stop offset="1" stop-color="#3dffb0" stop-opacity=".85"/></linearGradient><linearGradient id="b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff5fd2" stop-opacity="0"/><stop offset="1" stop-color="#7a4dff" stop-opacity=".7"/></linearGradient><linearGradient id="f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#070b1c" stop-opacity="0"/><stop offset="1" stop-color="#070b1c"/></linearGradient></defs>${stars}${ribbon(150, "b", 2)}${ribbon(210, "a", 6)}<path d="M0 262 58 206 96 240 150 176 214 246 262 208 320 250 390 196V330H0Z" fill="#070b1c"/><rect y="180" width="390" height="150" fill="url(#f)"/></svg>
  <div class="in"><div class="k">The design and hospitality forum</div><h1>North&shy;light</h1><div class="d"><span>Day two</span><span>Wednesday</span></div>
  ${s("08:30", "Registration and coffee", "Foyer")}${s("09:15", "Opening keynote", "Main Hall")}
  <div class="s m"><time>10:30</time><div><b>Design for<br/>hospitality</b><span>Now in Hall B</span></div><em>Moved</em></div>
  ${s("12:30", "Lunch", "Terrace")}${s("14:00", "Panel: the guest journey", "Main Hall")}${s("17:30", "Drinks reception", "Roof Garden")}</div>`);
}

/** Around Mayfair: the concierge's own illustrated map, with four numbered places. */
export function local() {
  const r = rng(31);
  const trees = Array.from({ length: 30 }, () => { const x = r() * 92 + 2, y = r() * 236 + 10; return `<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)})"><circle r="${(6 + r() * 4).toFixed(1)}" fill="${r() > 0.5 ? "#5d8a57" : "#74a067"}"/><circle cx="-2" cy="-2" r="2.5" fill="#a5c78f" opacity=".8"/></g>`; }).join("");
  const blocks = [[122, 14, 66, 44], [200, 14, 52, 44], [266, 14, 112, 34], [122, 74, 66, 50], [200, 74, 52, 72], [266, 62, 50, 60], [330, 62, 52, 84], [122, 140, 66, 46], [200, 162, 52, 48], [266, 138, 50, 72], [330, 162, 52, 48], [122, 202, 66, 50], [200, 226, 116, 34], [330, 226, 52, 34]]
    .map(([x, y, w, h], i) => `<g><rect x="${x + 3}" y="${y + 4}" width="${w}" height="${h}" fill="#c9a98a"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${["#f7e3cc", "#f3cdb4", "#fbeedb", "#eec3a5"][i % 4]}" stroke="#7b4b3a" stroke-width="1.1"/>${Array.from({ length: Math.floor(w / 13) }, (_, k) => `<rect x="${x + 5 + k * 13}" y="${y + h - 13}" width="6" height="8" rx="3" fill="#7b4b3a" opacity=".5"/>`).join("")}</g>`).join("");
  const pin = (n, x, y) => `<g transform="translate(${x} ${y})"><path d="M0 0C-15-17-17-24-17-31a17 17 0 1 1 34 0C17-24 15-17 0 0Z" fill="#a32a3a" stroke="#fff8ea" stroke-width="2.5"/><text y="-25" text-anchor="middle" font-family="Instrument" font-size="22" fill="#fff8ea">${n}</text></g>`;
  const p = (n, t, d, m) => `<div class="p"><i>${n}</i><div><b>${t}</b><span>${d}</span></div><strong>${m}<small>min walk</small></strong></div>`;
  return doc(`${fonts([["Instrument", "instrument-serif", 400], ["Instrument", "instrument-serif", 400, "italic"], ["DM Sans", "dm-sans", 400], ["DM Sans", "dm-sans", 500], ["DM Sans", "dm-sans", 700]])}
.page{background:#fff8ea;color:#33201c;font-family:"DM Sans"}
.t{padding:56px 24px 12px}.t small{font-weight:700;font-size:10.500px;letter-spacing:.16em;text-transform:uppercase;color:#a32a3a}h1{font:400 50px/.92 Instrument;letter-spacing:-.02em;margin-top:4px}h1 i{color:#a32a3a}
.map{border-top:2px solid #7b4b3a;border-bottom:2px solid #7b4b3a}
h2{font:italic 400 24px Instrument;color:#a32a3a;margin:20px 24px 0}
.p{display:flex;align-items:center;gap:13px;margin:0 24px;padding:14px 0;border-bottom:1px solid #e3c9ae}.p>i{font:400 19px/30px Instrument;width:30px;height:30px;border-radius:50%;background:#a32a3a;color:#fff8ea;text-align:center;flex:none}
.p div{flex:1}.p b{display:block;font-weight:700;font-size:16px}.p span{font-size:13px;color:#7a5e52}.p strong{font:400 27px/.9 Instrument;text-align:center}.p small{display:block;font:500 9px "DM Sans";color:#7a5e52;margin-top:3px}`,
  `<div class="t"><small>From our concierge</small><h1>Around <i>Mayfair</i></h1></div>
  <svg class="map" width="390" height="270" viewBox="0 0 390 270"><rect width="390" height="270" fill="#ecd8bd"/><path d="M0 0H100Q112 130 98 270H0Z" fill="#b9d2a0"/><path d="M8 260Q60 190 34 120T86 6" fill="none" stroke="#f2ead2" stroke-width="5"/><ellipse cx="62" cy="196" rx="24" ry="14" fill="#9cc6cf" stroke="#6b9ba5"/>${trees}${blocks}<path d="M259 226V131H292V120" fill="none" stroke="#a32a3a" stroke-width="2.5" stroke-dasharray="5 5"/>
  <g transform="translate(226 232)"><rect x="-33" y="-13" width="66" height="25" rx="12.5" fill="#0b1628"/><text y="4.5" text-anchor="middle" font-family="DM Sans" font-weight="700" font-size="10.5" fill="#e8cf9a">Marlowe</text></g>${pin(1, 292, 116)}${pin(2, 156, 178)}${pin(3, 66, 104)}${pin(4, 354, 194)}</svg>
  <h2>To eat</h2>${p(1, "A quiet supper", "Seasonal British cooking, book ahead", 6)}${p(2, "Late night", "Small plates until midnight", 4)}
  <h2>To see</h2>${p(3, "The park at dusk", "Enter by the north gate", 8)}${p(4, "Galleries on Cork Street", "Most open until 18:00", 5)}`);
}

/** Maison Aurelia, Lake Como: the opening illustration of its directory (680 x 520 at 2x), lettering included. */
export function aurelia() {
  const cyp = (x, y, h) => `<path d="M${x} ${y}C${x - h * 0.13} ${y - h * 0.3} ${x - h * 0.08} ${y - h * 0.75} ${x} ${y - h}C${x + h * 0.08} ${y - h * 0.75} ${x + h * 0.13} ${y - h * 0.3} ${x} ${y}Z" fill="#23463c"/><path d="M${x} ${y - 4}C${x + h * 0.1} ${y - h * 0.3} ${x + h * 0.06} ${y - h * 0.7} ${x} ${y - h * 0.94}Z" fill="#3d6a55"/>`;
  const arches = (x, y, n, w, h, f) => Array.from({ length: n }, (_, i) => `<path d="M${x + i * (w + 6)} ${y + h}V${y + w / 2}a${w / 2} ${w / 2} 0 0 1 ${w} 0V${y + h}Z" fill="${f}"/>`).join("");
  return doc(`${fonts([["Playfair", "playfair-display", 500], ["Playfair", "playfair-display", 500, "italic"], ["Jost", "jost", 500]])}.page{background:#f6b98a}`,
  `<svg width="390" height="300" viewBox="0 0 390 300"><defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e0705c"/><stop offset=".5" stop-color="#f6a877"/><stop offset="1" stop-color="#fde0ae"/></linearGradient><linearGradient id="l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3b58c"/><stop offset=".3" stop-color="#4f8f98"/><stop offset="1" stop-color="#1d4f5e"/></linearGradient></defs>
  <rect width="390" height="190" fill="url(#s)"/><circle cx="118" cy="132" r="27" fill="#fff1c9"/>
  <path d="M0 150 60 92 104 130 170 74 236 128 300 86 390 140V200H0Z" fill="#b7788a" opacity=".75"/><path d="M0 172 80 128 150 164 240 118 330 160 390 134V200H0Z" fill="#7a6a8c" opacity=".85"/><path d="M0 184Q90 160 180 182T390 166V200H0Z" fill="#3f5f6b"/>
  <rect y="186" width="390" height="114" fill="url(#l)"/><g fill="#ffeabf" opacity=".75"><rect x="98" y="192" width="42" height="2.5" rx="1"/><rect x="104" y="200" width="30" height="2.5" rx="1"/><rect x="95" y="208" width="46" height="2" rx="1"/><rect x="110" y="217" width="18" height="2" rx="1"/></g>
  <path d="M206 206Q250 176 310 178T390 172V222Q300 214 206 206Z" fill="#31564a"/>
  <g stroke="#8b4a35" stroke-width="1"><path d="M248 118h104v76H248z" fill="#ffe3b8"/><path d="M242 118 254 104h92l12 14z" fill="#c4553c"/><path d="M280 104V86h40v18z" fill="#ffe3b8"/><path d="M275 86l25-13 25 13z" fill="#c4553c"/></g>${arches(256, 128, 5, 13, 21, "#5b8a86")}${arches(254, 160, 4, 18, 34, "#a44a38")}${arches(291, 90, 2, 7, 12, "#5b8a86")}
  ${cyp(234, 206, 92)}${cyp(222, 208, 66)}${cyp(366, 204, 100)}${cyp(380, 206, 70)}
  <path d="M240 194h122v5H240zM252 199h100v5H252zM262 204h84v5h-84z" fill="#f7e2c0"/>
  <g transform="translate(146 106) scale(.42)"><path d="M40 236h64q-6 15-18 15H56q-12 0-16-15Z" fill="#8a3f2c"/><path d="M46 240h52" stroke="#ffe3b8" stroke-width="1.5"/><path d="M70 236v-38l26 32z" fill="#fff4dc"/><path d="M68 236v-30l-17 25z" fill="#fbdcae"/><path d="M36 256h74" stroke="#ffeabf" stroke-width="1.5" opacity=".5"/></g>
  <text x="26" y="66" font-family="Playfair" font-style="italic" font-weight="500" font-size="34" fill="#fff8e8">Maison Aurelia</text><text x="28" y="85" font-family="Jost" font-weight="500" font-size="9.5" letter-spacing="3" fill="#fff1d6">LAGO DI COMO</text></svg>`, 300);
}
