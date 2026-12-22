// The Spa at Marlowe Grand: the everyday treatment menu. Botanical wellness: airy sage, hairline eucalyptus, fern and
// lotus line drawings, Tenor Sans and light Jost. Quiet on purpose: the afternoon offer (spa-offer.mjs) is its opposite.
import { fonts, sheet, rng } from "./common.mjs";

const SAGE = "#6b8b76";
const SAGE_LT = "#a9bfae";
const CLAY = "#b78a74";
const INK = "#2a372f";
const MIST = "#edf2ec";

/** A eucalyptus branch along a quadratic curve: round leaves in pairs, each with a midrib. */
function branch({ p0, p1, p2, n = 9, size = 4.6, seed = 3, flip = 1 }) {
  const r = rng(seed);
  const B = (t) => [(1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * p1[0] + t * t * p2[0], (1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * p1[1] + t * t * p2[1]];
  const T = (t) => { const d = [2 * (1 - t) * (p1[0] - p0[0]) + 2 * t * (p2[0] - p1[0]), 2 * (1 - t) * (p1[1] - p0[1]) + 2 * t * (p2[1] - p1[1])]; return Math.atan2(d[1], d[0]); };
  let s = `<path d="M${p0} Q${p1} ${p2}" fill="none" stroke="${SAGE}" stroke-width=".55"/>`;
  for (let i = 1; i <= n; i++) {
    const t = i / (n + 1), [x, y] = B(t), a = T(t);
    const sz = size * (1.05 - t * 0.5) * (0.9 + r() * 0.2);
    for (const side of [-1, 1]) {
      const ang = (a * 180) / Math.PI + side * (58 + r() * 8) * flip;
      s += `<g transform="translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${ang.toFixed(1)})"><path d="M0 0 L${(sz * 0.45).toFixed(2)} 0" stroke="${SAGE}" stroke-width=".4"/><g transform="translate(${(sz * 0.45).toFixed(2)} 0)"><ellipse cx="${(sz * 0.62).toFixed(2)}" cy="0" rx="${(sz * 0.62).toFixed(2)}" ry="${(sz * 0.5).toFixed(2)}" fill="${i % 2 ? "#e2ebe0" : "#d4e1d3"}" stroke="${SAGE}" stroke-width=".5" opacity=".95"/><path d="M0 0 H${(sz * 1.2).toFixed(2)}" stroke="${SAGE}" stroke-width=".3" opacity=".8"/></g></g>`;
    }
  }
  const [ex, ey] = B(1);
  s += `<ellipse cx="${ex}" cy="${ey}" rx="${size * 0.3}" ry="${size * 0.5}" fill="${SAGE_LT}" stroke="${SAGE}" stroke-width=".4" transform="rotate(${((T(1) * 180) / Math.PI).toFixed(0)} ${ex} ${ey})"/>`;
  return s;
}

/** A fern frond: a curved rachis with fine paired pinnae. */
function fern({ x, y, len = 60, rot = 0, n = 15, mirror = false }) {
  let s = `<g transform="translate(${x} ${y}) ${mirror ? "scale(-1 1) " : ""}rotate(${rot})" fill="none" stroke="${SAGE}" stroke-linecap="round"><path d="M0 0 Q${len * 0.18} ${-len * 0.55} ${len * 0.5} ${-len}" stroke-width=".6"/>`;
  for (let i = 1; i <= n; i++) {
    const t = i / (n + 1), px = len * 0.5 * t * (0.36 + 0.64 * t) * 1.0, py = -len * t, w = (1 - t * 0.85) * len * 0.2;
    s += `<path d="M${px.toFixed(1)} ${py.toFixed(1)} q${(w * 0.5).toFixed(1)} ${(-w * 0.35).toFixed(1)} ${w.toFixed(1)} ${(-w * 0.1).toFixed(1)} M${px.toFixed(1)} ${py.toFixed(1)} q${(-w * 0.5).toFixed(1)} ${(-w * 0.35).toFixed(1)} ${(-w).toFixed(1)} ${(-w * 0.1).toFixed(1)}" stroke-width=".42"/>`;
  }
  return s + "</g>";
}

/** A lotus in fine line, inside a thin ring. */
function lotus() {
  const petal = (rot, h, w) => `<path transform="rotate(${rot} 40 62)" d="M40 62 C${40 - w} ${62 - h * 0.45} ${40 - w * 0.5} ${62 - h * 0.85} 40 ${62 - h} C${40 + w * 0.5} ${62 - h * 0.85} ${40 + w} ${62 - h * 0.45} 40 62 Z" fill="#f4f7f2"/>`;
  return `<svg viewBox="0 0 80 80" width="34mm" height="34mm" aria-hidden="true" fill="none" stroke="${SAGE}" stroke-width=".55" stroke-linejoin="round">
    <circle cx="40" cy="40" r="38.6" stroke-width=".5"/><circle cx="40" cy="40" r="35" stroke-width=".25" opacity=".7"/>
    ${petal(-62, 26, 10)}${petal(62, 26, 10)}${petal(-34, 32, 10.5)}${petal(34, 32, 10.5)}${petal(0, 36, 11)}
    <path d="M18 66 Q40 74 62 66" stroke="${CLAY}"/><path d="M24 70 Q40 77 56 70" stroke="${CLAY}" opacity=".6"/>
    <circle cx="40" cy="30" r="1" fill="${CLAY}" stroke="none"/><g stroke="${CLAY}" stroke-width=".4" opacity=".8"><path d="M40 62 V50 M40 62 L34 52 M40 62 L46 52"/></g>
  </svg>`;
}

const item = (name, how, price) => `<div class="it"><div class="n">${name}</div><div class="p">${price}</div><div class="h">${how}</div></div>`;
const leaf = `<svg class="lf" viewBox="0 0 60 8" width="16mm" height="2.1mm" aria-hidden="true" fill="none" stroke="${SAGE}" stroke-width=".7" stroke-linecap="round"><path d="M0 4H22M38 4H60"/><path d="M30 6C25 5 25 2 30 1c5 1 5 4 0 5Z" fill="${SAGE_LT}"/><path d="M27 4h6" opacity=".7"/></svg>`;

export function spaTreatments() {
  const css = `${fonts([
    ["Tenor", "tenor-sans", 400],
    ["Jost", "jost", 300], ["Jost", "jost", 400], ["Jost", "jost", 500],
    ["Cormorant", "cormorant-garamond", 400, "italic"], ["Cormorant", "cormorant-garamond", 500, "italic"],
  ])}
body{background:${MIST};color:${INK};font-family:Jost,sans-serif;font-weight:300}
.page{background:linear-gradient(180deg,#f6f9f4 0%,${MIST} 46%,#e3ebe2 100%)}
.art{position:absolute;inset:0}
.head{position:absolute;left:0;right:0;top:13.4mm;text-align:center}
.head svg{margin:0 auto}
.ttl{font-family:Tenor;font-size:23pt;letter-spacing:.32em;margin:3mm 0 0 .32em;color:${INK}}
.at{font-weight:500;font-size:6.2pt;letter-spacing:.42em;text-transform:uppercase;color:${SAGE};margin-top:2mm}
.tag{font-family:Cormorant;font-style:italic;font-weight:500;font-size:11pt;line-height:1.3;margin:3.6mm 22mm 0;color:#455448;text-wrap:balance}
.menu{position:absolute;left:15mm;right:15mm;top:89mm}
.sec{font-family:Tenor;font-size:11pt;letter-spacing:.34em;text-transform:uppercase;color:${SAGE};margin:0 0 1.6mm;display:flex;align-items:center;gap:3mm}
.sec::after{content:"";flex:1;border-bottom:.25mm solid ${SAGE_LT}}
.it{display:grid;grid-template-columns:1fr auto;column-gap:3mm;padding:1.7mm 0}
.n{font-family:Tenor;font-size:11pt;color:${INK}}
.p{font-weight:400;font-size:10pt;color:${INK};font-variant-numeric:lining-nums}
.h{grid-column:1/2;font-weight:400;font-size:8.4pt;color:#4d5c51;margin-top:.5mm;letter-spacing:.02em}
.lf{margin:3.4mm auto 3.2mm}
.hours{margin-top:4.4mm;padding:3.4mm 4.6mm;background:rgba(255,255,255,.8);border:.25mm solid ${SAGE_LT};border-radius:3mm}
.hours .l{display:flex;justify-content:space-between;font-size:9pt;font-weight:400;padding:.9mm 0;color:${INK}}
.hours .l b{font-weight:400;font-variant-numeric:lining-nums;letter-spacing:.02em}
.hours .k{font-family:Tenor;font-size:8.2pt;letter-spacing:.3em;text-transform:uppercase;color:${SAGE};margin-bottom:1mm}
.foot{position:absolute;left:0;right:0;bottom:7.4mm;text-align:center;font-family:Cormorant;font-style:italic;font-weight:500;font-size:10.4pt;color:#455448}`;
  const art = `<svg class="art" viewBox="0 0 120 240" width="120mm" height="240mm" aria-hidden="true">
    ${branch({ p0: [-4, 6], p1: [14, 30], p2: [24, 74], n: 9, size: 5.2, seed: 5 })}
    ${branch({ p0: [124, 4], p1: [108, 26], p2: [98, 62], n: 8, size: 4.8, seed: 9, flip: -1 })}
    ${branch({ p0: [-4, 40], p1: [8, 50], p2: [12, 78], n: 6, size: 3.6, seed: 13 })}
    ${fern({ x: 3, y: 243, len: 40, rot: -18, n: 14 })}${fern({ x: 117, y: 243, len: 40, rot: -18, n: 14, mirror: true })}${fern({ x: 9, y: 244, len: 26, rot: 12, n: 10 })}${fern({ x: 111, y: 244, len: 26, rot: 12, n: 10, mirror: true })}
  </svg>`;
  const body = `${art}
  <div class="head">${lotus()}<div class="ttl">THE SPA</div><div class="at">At Marlowe Grand</div><div class="tag">A calm space on the lower ground floor. Open to hotel guests every day.</div></div>
  <div class="menu">
    <div class="sec">Massage</div>
    ${item("Signature massage", "Sixty minutes · warm oils · full body", "£120")}
    ${item("Deep tissue", "Sixty minutes · focused pressure", "£125")}
    ${item("Hot stone ritual", "Seventy-five minutes", "£140")}
    ${leaf}
    <div class="sec">Face</div>
    ${item("Radiance facial", "Fifty minutes", "£105")}
    ${item("Gentleman’s facial", "Forty minutes", "£85")}
    <div class="hours"><div class="k">Opening hours</div><div class="l"><span>Treatments</span><b>09:00 – 20:00</b></div><div class="l"><span>Pool &amp; thermal suite</span><b>07:00 – 21:00</b></div></div>
  </div>
  <div class="foot">To book, dial 5 from your room.</div>`;
  return sheet({ title: "Spa treatments", css, body });
}
