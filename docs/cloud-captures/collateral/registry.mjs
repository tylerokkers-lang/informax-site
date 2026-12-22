// Every demo document: [PDF name in Informax Cloud, how to build it]. The two spa documents belong to one spa but look
// like different campaigns on purpose; the menu and directory pairs are the same document before and after one change.
export const EXTRA = [
  ["Dinner menu.pdf", () => import("./copper-menu.mjs").then((m) => m.copperMenu(false))],
  ["Dinner menu (hake tonight).pdf", () => import("./copper-menu.mjs").then((m) => m.copperMenu(true))],
  ["Sunday lunch.pdf", () => import("./sunday-lunch.mjs").then((m) => m.sundayLunch())],
  ["Spa treatments.pdf", () => import("./spa-treatments.mjs").then((m) => m.spaTreatments())],
  ["Spa this afternoon.pdf", () => import("./spa-offer.mjs").then((m) => m.spaOffer())],
];
