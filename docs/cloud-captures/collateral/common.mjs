// Shared helpers for the fictional demo documents (see ../make-pdfs.mjs).
// Every document is its own art-directed design: HTML, CSS and hand-drawn SVG, rendered to a 120 x 240 mm PDF by Chromium.
// All illustration is original and drawn in code; all fonts are SIL Open Font Licence (@fontsource).
export const ROOT = `${process.env.FONTS_DIR ?? "./node_modules"}/@fontsource`;

/** @font-face rules. spec: [family, package, weight, style?]  e.g. ["Cormorant", "cormorant-garamond", 500, "italic"] */
export function fonts(specs) {
  return specs
    .map(([family, pkg, weight, style = "normal"]) => `@font-face{font-family:"${family}";font-weight:${weight};font-style:${style};src:url(file://${ROOT}/${pkg}/files/${pkg}-latin-${weight}-${style}.woff2)}`)
    .join("\n");
}

/** One 120 x 240 mm page (a phone-shaped sheet). */
export function sheet({ title, css, body }) {
  return `<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><title>${title}</title><style>
@page{size:120mm 240mm;margin:0}
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:120mm;height:240mm}
body{-webkit-print-color-adjust:exact;print-color-adjust:exact;overflow:hidden}
.page{position:relative;width:120mm;height:240mm;overflow:hidden}
svg{display:block}
${css}
</style></head><body><div class="page">${body}</div></body></html>`;
}

/** Deterministic pseudo-random numbers, so every build of a document is identical. */
export function rng(seed = 7) {
  let s = seed;
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
}
