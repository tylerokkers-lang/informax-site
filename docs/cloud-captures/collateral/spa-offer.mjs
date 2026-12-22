// The Spa at Marlowe Grand: this afternoon's offer, as its own campaign. Near-black and gold, high-contrast Bodoni,
// stacked hot stones over still water with candle glow and steam. The opposite of the quiet treatment menu on purpose:
// it is the temporary content guests see until 18:00.
import { fonts, sheet, rng } from "./common.mjs";

const GOLD = "#dcb96e";
const GOLD_HI = "#f4dd9f";
const BLACK = "#0b0710";
const EMBER = "#8a3a2e";

function scene() {
  const r = rng(21);
  const dust = Array.from({ length: 46 }, () => `<circle cx="${(r() * 104 + 8).toFixed(1)}" cy="${(r() * 112 + 6).toFixed(1)}" r="${(r() * 0.55 + 0.15).toFixed(2)}" fill="${GOLD_HI}" opacity="${(r() * 0.55 + 0.15).toFixed(2)}"/>`).join("");
  const stone = (cx, cy, rx, ry, rot, i) => `<g transform="rotate(${rot} ${cx} ${cy})">
    <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#st${i})"/>
    <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="${GOLD}" stroke-width=".35" opacity=".55"/>
    <path d="M${cx - rx * 0.74} ${cy - ry * 0.4} Q${cx - rx * 0.3} ${cy - ry * 0.98} ${cx + rx * 0.24} ${cy - ry * 0.8}" fill="none" stroke="${GOLD_HI}" stroke-width=".7" stroke-linecap="round" opacity=".85"/>
    <ellipse cx="${cx - rx * 0.32}" cy="${cy - ry * 0.42}" rx="${rx * 0.3}" ry="${ry * 0.14}" fill="#fff" opacity=".13"/></g>`;
  const ripples = [24, 32, 39, 46, 52].map((rx, i) => `<ellipse cx="60" cy="99" rx="${rx}" ry="${(rx * 0.2).toFixed(1)}" fill="none" stroke="${GOLD}" stroke-width=".4" opacity="${(0.75 - i * 0.13).toFixed(2)}"/>`).join("");
  // Steam: smooth S-curves that thin out as they rise.
  const steam = [[47, 58, 1], [73, 58, -1], [40, 68, 1], [80, 68, -1]].map(([x, y, m], i) => `<path d="M${x} ${y} C${x - 5 * m} ${y - 9} ${x + 5 * m} ${y - 15} ${x} ${y - 24} S${x - 3 * m} ${y - 34} ${x + 1.5 * m} ${y - 40}" fill="none" stroke="${GOLD_HI}" stroke-width="${i < 2 ? 0.7 : 0.45}" stroke-linecap="round" opacity="${i < 2 ? 0.3 : 0.18}"/>`).join("");
  return `<svg viewBox="0 0 120 120" width="120mm" height="120mm" style="position:absolute;left:0;top:67mm" aria-hidden="true">
  <defs>
    <radialGradient id="aura" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#f0c577" stop-opacity=".9"/><stop offset=".35" stop-color="${EMBER}" stop-opacity=".55"/><stop offset="1" stop-color="${BLACK}" stop-opacity="0"/></radialGradient>
    <radialGradient id="water" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#3a2a22"/><stop offset="1" stop-color="${BLACK}" stop-opacity="0"/></radialGradient>
    ${[0, 1, 2, 3].map((i) => `<radialGradient id="st${i}" cx=".32" cy=".28" r=".85"><stop offset="0" stop-color="#5a4f60"/><stop offset=".5" stop-color="#241d2a"/><stop offset="1" stop-color="#0c0810"/></radialGradient>`).join("")}
  </defs>
  <circle cx="60" cy="66" r="58" fill="url(#aura)"/>
  <ellipse cx="60" cy="99" rx="62" ry="16" fill="url(#water)"/>
  ${ripples}
  ${dust}
  ${steam}
  ${stone(60, 90, 30, 8.5, -2, 0)}${stone(58, 79, 23, 7.2, 3, 1)}${stone(62, 69, 16.5, 6, -4, 2)}${stone(60, 61, 10, 4.6, 6, 3)}
  <g><path d="M60 52 C57 47 58 43 60 39 C62 43 63 47 60 52 Z" fill="#ffe7a8"/><path d="M60 50 C59 47 59.5 44.5 60 42.5 C60.6 44.5 61 47 60 50 Z" fill="#fff6d8"/><circle cx="60" cy="47" r="9" fill="#ffd98a" opacity=".16"/><circle cx="60" cy="47" r="4.5" fill="#ffd98a" opacity=".22"/></g>
  <path d="M28 102 Q60 112 92 102" fill="none" stroke="${GOLD}" stroke-width=".3" opacity=".4"/>
</svg>`;
}

export function spaOffer() {
  const css = `${fonts([
    ["Bodoni", "bodoni-moda", 400], ["Bodoni", "bodoni-moda", 400, "italic"], ["Bodoni", "bodoni-moda", 600, "italic"], ["Bodoni", "bodoni-moda", 700],
    ["Jost", "jost", 400], ["Jost", "jost", 500],
  ])}
body{background:${BLACK};color:#f3ead7;font-family:Jost,sans-serif}
.page{background:radial-gradient(90% 55% at 50% 52%,#1c1220 0%,${BLACK} 70%)}
.frame{position:absolute;inset:4.2mm;border:.3mm solid rgba(220,185,110,.7);outline:.25mm solid rgba(220,185,110,.35);outline-offset:1.2mm}
.k{position:absolute;left:0;right:0;top:14.4mm;text-align:center;font-weight:500;font-size:6.2pt;letter-spacing:.46em;text-transform:uppercase;color:${GOLD}}
.k2{position:absolute;left:0;right:0;top:18.6mm;text-align:center;font-family:Bodoni;font-style:italic;font-size:11pt;color:#e9dcc0}
.h1{position:absolute;left:0;right:0;top:26mm;text-align:center;font-family:Bodoni;font-style:italic;font-weight:600;font-size:38pt;line-height:.92;color:${GOLD_HI}}
.h2{position:absolute;left:0;right:0;top:44.5mm;text-align:center;font-family:Bodoni;font-weight:700;font-size:37pt;letter-spacing:.14em;line-height:1;color:#fff;text-transform:uppercase;margin-left:.14em}
.sub{position:absolute;left:0;right:0;top:60.5mm;text-align:center;font-size:8pt;letter-spacing:.16em;text-transform:uppercase;color:#d8cbb0}
.when{position:absolute;left:50%;transform:translateX(-50%);top:174.5mm;white-space:nowrap;font-weight:500;font-size:7pt;letter-spacing:.34em;text-transform:uppercase;color:${BLACK};background:${GOLD};padding:1.6mm 5mm 1.3mm;border-radius:6mm}
.price{position:absolute;left:0;right:0;top:181.5mm;text-align:center;font-family:Bodoni;font-weight:700;font-size:46pt;line-height:1.05;color:${GOLD_HI};font-variant-numeric:lining-nums}
.price s{font-weight:400;font-size:17pt;color:#9d8f78;margin-left:3mm;text-decoration-thickness:.35mm}
.cta{position:absolute;left:14mm;right:14mm;top:202mm;text-align:center;text-wrap:balance;border:.35mm solid ${GOLD};border-radius:8mm;padding:2.5mm 4mm 2.1mm;font-size:8.4pt;letter-spacing:.05em;color:#f3ead7;line-height:1.35}
.cta b{font-weight:500;letter-spacing:.16em;text-transform:uppercase;font-size:7.4pt;color:${GOLD}}
.also{position:absolute;left:0;right:0;bottom:11mm;text-align:center;font-size:7.4pt;letter-spacing:.06em;line-height:1.7;color:#bdb095}
.also i{font-family:Bodoni;font-size:9.4pt;font-style:italic;color:#e5d7b6;letter-spacing:0}
.fine{position:absolute;left:0;right:0;bottom:6.4mm;text-align:center;font-size:5.9pt;letter-spacing:.18em;text-transform:uppercase;color:#8b8068}`;
  const body = `${scene()}<div class="frame"></div>
  <div class="k">The Spa at Marlowe Grand</div><div class="k2">This afternoon only</div>
  <div class="h1">Signature</div><div class="h2">Massage</div>
  <div class="sub">Sixty minutes · warm oils · full body</div>
  <div class="when">Today · 14:00 – 18:00</div>
  <div class="price">£95<s>£120</s></div>
  <div class="cta"><b>To book</b><br/>Dial 5 from your room, or visit spa reception on the lower ground floor.</div>
  <div class="also">Also available today: <i>Radiance facial</i> £105 · <i>Hot stone ritual</i> £140</div>
  <div class="fine">Subject to availability · Offer ends at 18:00 today</div>`;
  return sheet({ title: "Spa this afternoon", css, body });
}
