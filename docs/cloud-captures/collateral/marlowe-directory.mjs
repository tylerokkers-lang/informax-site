// Marlowe Grand, Mayfair: the guest directory. A British hotel editorial: navy and brass, a bespoke crest,
// no picture: refined serif hierarchy and a concierge navigation strip.
// `updated` is the same document after the hotel changes its dinner hours (17:30 to 22:30, marked "New hours").
import { fonts, sheet } from "./common.mjs";

const BRASS = "#c9a96a";
const BRASS_DK = "#8f7440";
const NAVY = "#0b1628";
const IVORY = "#f2ead8";

/** The Marlowe Grand crest: coronet, shield with chevron, stars and monogram, laurel, ribbon. */
export function crest(w = 19) {
  const leaves = (side) => {
    const out = [];
    for (let i = 0; i < 9; i++) {
      const t = i / 8;
      const x = side === "l" ? 60 - 36 * Math.sin(t * 1.5 + 0.2) - 4 : 60 + 36 * Math.sin(t * 1.5 + 0.2) + 4;
      const y = 112 - t * 74;
      const rot = (side === "l" ? -1 : 1) * (28 + t * 38);
      out.push(`<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="3.1" ry="7.4" transform="rotate(${rot} ${x.toFixed(1)} ${y.toFixed(1)})" fill="${BRASS}" opacity="${(0.95 - t * 0.25).toFixed(2)}"/>`);
    }
    return out.join("");
  };
  return `<svg viewBox="0 0 120 150" width="${w}mm" height="${w * 1.25}mm" aria-hidden="true">
  <g>${leaves("l")}${leaves("r")}</g>
  <path d="M38 24 L42 9 L51 18 L60 5 L69 18 L78 9 L82 24 Z" fill="${BRASS}"/>
  <rect x="38" y="24" width="44" height="6" rx="1" fill="${BRASS}"/>
  <g fill="${BRASS}"><circle cx="42" cy="8" r="2"/><circle cx="60" cy="4" r="2.2"/><circle cx="78" cy="8" r="2"/></g>
  <path d="M34 37 H86 V82 C86 101 73 113 60 120 C47 113 34 101 34 82 Z" fill="${NAVY}" stroke="${BRASS}" stroke-width="2.4"/>
  <path d="M39 42 H81 V81 C81 97 70 107 60 113 C50 107 39 97 39 81 Z" fill="none" stroke="${BRASS}" stroke-width=".7" opacity=".7"/>
  <path d="M39 68 L60 54 L81 68" fill="none" stroke="${BRASS}" stroke-width="2.2" stroke-linejoin="round"/>
  <g fill="${BRASS}">
    <path d="M60 41 l1.6 3.6 3.8.4-2.9 2.6.9 3.8-3.4-2-3.4 2 .9-3.8-2.9-2.6 3.8-.4z" transform="translate(0 0)"/>
    <path d="M47 45 l1.2 2.7 2.9.3-2.2 2 .7 2.9-2.6-1.5-2.6 1.5.7-2.9-2.2-2 2.9-.3z" transform="scale(.9) translate(5 4)"/>
    <path d="M73 45 l1.2 2.7 2.9.3-2.2 2 .7 2.9-2.6-1.5-2.6 1.5.7-2.9-2.2-2 2.9-.3z" transform="scale(.9) translate(8 4)"/>
  </g>
  <text x="60" y="98" text-anchor="middle" font-family="Cormorant" font-weight="600" font-size="30" fill="${BRASS}">M</text>
  <path d="M10 132 Q60 146 110 132 L106 124 Q60 138 14 124 Z" fill="${BRASS_DK}"/>
  <text x="60" y="137" text-anchor="middle" font-family="Jost" font-weight="500" font-size="6.4" letter-spacing="2.4" fill="${NAVY}">HOSPITIUM</text>
</svg>`;
}

const ICONS = {
  Dine: `<path d="M4 16.5a8 8 0 0 1 16 0Z"/><path d="M2.5 19h19"/><circle cx="12" cy="6.4" r="1.2"/>`,
  Spa: `<path d="M12 4.5C9 8.5 9 13 12 17c3-4 3-8.5 0-12.5Z"/><path d="M12 17C7 17 4 14.2 3 10c5 0 8.4 2.2 9 7Z"/><path d="M12 17c5 0 8-2.8 9-7-5 0-8.4 2.2-9 7Z"/>`,
  Rooms: `<circle cx="7.5" cy="12" r="3.6"/><path d="M11.1 12H21"/><path d="M17.5 12v3.2M20.5 12v2.2"/>`,
  Concierge: `<path d="M5 17a7 7 0 0 1 14 0Z"/><path d="M3 19.5h18"/><path d="M12 7.5V10"/><circle cx="12" cy="6.4" r="1.1"/>`,
  Explore: `<circle cx="12" cy="12" r="9"/><path d="M15.7 8.3l-2 5.4-5.4 2 2-5.400Z"/>`,
};
const nav = Object.entries(ICONS)
  .map(([k, d]) => `<div class="nv"><svg viewBox="0 0 24 24" width="6.6mm" height="6.6mm" fill="none" stroke="${BRASS}" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg><span>${k}</span></div>`)
  .join("");

export function marloweDirectory(updated) {
  const css = `${fonts([
    ["Cormorant", "cormorant-garamond", 400], ["Cormorant", "cormorant-garamond", 500], ["Cormorant", "cormorant-garamond", 600],
    ["Cormorant", "cormorant-garamond", 400, "italic"], ["Cormorant", "cormorant-garamond", 500, "italic"],
    ["Garamond", "eb-garamond", 400], ["Garamond", "eb-garamond", 500], ["Garamond", "eb-garamond", 400, "italic"],
    ["Jost", "jost", 400], ["Jost", "jost", 500],
  ])}
body{background:${NAVY};color:${IVORY};font-family:Garamond,serif}
.page{background:radial-gradient(120% 60% at 50% 0%,#14264a 0%,${NAVY} 60%)}
.head{text-align:center;padding-top:12.6mm} /* clear of a phone's camera cut-out */
.head svg{margin:0 auto}
.word{font-family:Cormorant;font-weight:600;font-size:31pt;letter-spacing:.02em;line-height:1;margin-top:2.4mm;color:${IVORY}}
.where{font-family:Jost;font-weight:500;font-size:6.8pt;letter-spacing:.42em;text-transform:uppercase;color:${BRASS};margin-top:2.6mm}
.welcome{text-wrap:balance;font-family:Cormorant;font-style:italic;font-weight:500;font-size:11.6pt;line-height:1.25;text-align:center;margin:4.6mm 9mm 0;color:#efe4c8}
.navs{display:flex;justify-content:space-between;margin:4.4mm 9mm 0;padding:2.2mm 3mm;border-top:.25mm solid rgba(201,169,106,.45);border-bottom:.25mm solid rgba(201,169,106,.45)}
.nv{display:flex;flex-direction:column;align-items:center;gap:1mm;width:19mm}
.nv span{font-family:Jost;font-weight:500;font-size:5.8pt;letter-spacing:.2em;text-transform:uppercase;color:#d9c79a}
.body{padding:0 12mm}
.sec{margin-top:4.7mm}
.sec h3{display:flex;align-items:baseline;gap:1.6mm;font-family:Cormorant;font-weight:600;font-size:16.4pt;letter-spacing:.02em;margin-bottom:1mm;color:${IVORY}}
.sec h3 em{font-style:normal;font-family:Jost;font-weight:500;font-size:7pt;letter-spacing:.1em;color:${BRASS};width:4.8mm;text-align:left}
.sec h3::after{content:"";flex:1;height:.25mm;background:rgba(201,169,106,.4);transform:translateY(-1mm)}
.r{display:flex;align-items:baseline;gap:1.6mm;padding:1.05mm 0;font-size:9pt;line-height:1.2}
.r .l{font-family:Garamond;font-weight:500;font-size:10.8pt;color:#efe6d0}
.r i{flex:1;border-bottom:.3mm dotted rgba(201,169,106,.55);transform:translateY(-.5mm)}
.r b{font-family:Cormorant;font-weight:600;font-size:12.8pt;letter-spacing:.01em;color:#f6efdc;white-space:nowrap;font-variant-numeric:lining-nums tabular-nums}
/* The dinner line takes the same space in both versions, so nothing else on the page moves when the hours change. */
.r.din{height:10mm;align-items:center;margin:.6mm -2mm;padding:0 2mm}
.r.din b{font-size:16.4pt}.r.din .l{font-size:11.8pt}
.r.new{background:linear-gradient(90deg,rgba(201,169,106,.22),rgba(201,169,106,.08));border-left:.8mm solid ${BRASS};border-radius:0 1.4mm 1.4mm 0}
.r.new .l{font-size:11.8pt;color:#fff}
.r.new b{font-size:16.4pt;color:#f3d894}
.pill{font-family:Jost;font-weight:500;font-size:5.4pt;letter-spacing:.2em;text-transform:uppercase;background:${BRASS};color:${NAVY};padding:.55mm 1.8mm;border-radius:3mm;margin-left:2mm;vertical-align:.4mm}
.note{font-family:Garamond;font-style:italic;font-size:8.2pt;color:#cdbf9b;margin:.8mm 0 0}
.card{margin:5mm 12mm 0;padding:1.9mm 4mm;text-align:center;border:.3mm solid ${BRASS};outline:.3mm solid rgba(201,169,106,.4);outline-offset:1mm;border-radius:1mm}
.card h4{font-family:Cormorant;font-style:italic;font-weight:500;font-size:12pt;color:#f1e3bd}
.card p{text-wrap:balance;font-size:8pt;line-height:1.3;color:#d7cbb0;margin-top:.7mm}
.foot{position:absolute;left:0;right:0;bottom:4mm;text-align:center;font-family:Jost;font-weight:400;font-size:5.9pt;letter-spacing:.2em;text-transform:uppercase;color:#b3a57f;line-height:1.6}
.foot::before{content:"";display:block;width:12mm;height:.25mm;background:${BRASS};opacity:.6;margin:0 auto 1.4mm}`;
  const dinner = updated
    ? `<div class="r din new" data-hl="dinner"><span class="l">Dinner<span class="pill">New hours</span></span><i></i><b>17:30 – 22:30</b></div>`
    : `<div class="r din" data-hl="dinner"><span class="l">Dinner</span><i></i><b>18:00 – 22:00</b></div>`;
  const row = (l, t) => `<div class="r"><span class="l">${l}</span><i></i><b>${t}</b></div>`;
  const body = `
  <div class="head">${crest(25)}<div class="word">Marlowe Grand</div><div class="where">Mayfair · London · Since 1893</div></div>
  <p class="welcome">Welcome. Everything for your stay is here, and always up to date.</p>
  <div class="navs">${nav}</div>
  <div class="body">
    <div class="sec"><h3><em>I</em>The Garden Room</h3>${row("Breakfast", "07:00 – 10:30")}${row("Lunch", "12:00 – 14:30")}${dinner}</div>
    <div class="sec"><h3><em>II</em>In-room dining</h3>${row("All-day menu", "11:00 – 23:00")}${row("Night menu", "23:00 – 06:30")}<p class="note">Dial 3 from your room telephone.</p></div>
    <div class="sec"><h3><em>III</em>The Spa</h3>${row("Treatments", "09:00 – 20:00")}${row("Pool &amp; thermal suite", "07:00 – 21:00")}</div>
  </div>
  <div class="card"><h4>Make your stay even more memorable</h4><p>Ask about a suite. Reception will check what is available for your dates. Dial&nbsp;0.</p></div>
  <div class="foot">Reception is open 24 hours · Dial 0<br/>Check-out is at 11:00</div>`;
  return sheet({ title: updated ? "Guest Directory (new dinner hours)" : "Guest Directory", css, body });
}
