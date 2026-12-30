export const SITE_URL = "https://informax.co.uk";
export const CONTACT_EMAIL = "info@informax.co.uk";

/** From the incorporation confirmation, supplied by the owner on 22 December 2026. */
export const COMPANY = { name: "Informax Ltd", number: "17337593", jurisdiction: "England and Wales" } as const;

export const CLOUD_LOGIN_URL = "https://informax.cloud/login";

/*
 * Informax Cloud (V2) is in development and not publicly available. Its
 * Coming Soon page lives on this site (/informax-cloud). Do not link Coming
 * Soon calls to action to informax.cloud: that domain runs V1 and redirects
 * to its sign-in page. The only links there are the existing customers' log-in
 * (CLOUD_LOGIN_URL) and the public interactive demo (DEMO_CTA).
 */

/**
 * Official Informax social profiles, supplied by the owner. LinkedIn is still
 * to come: paste its full profile address here when it is available. An
 * empty entry shows its footer icon as inactive (never a guessed or dead
 * link) and is left out of the organisation's structured data.
 */
export const SOCIAL_LINKS = {
  linkedin: "",
  instagram: "https://www.instagram.com/informax_cloud/",
} as const;

/** The site's one primary action: the interactive demo, which anyone can use without signing in (owner, 30 December 2026). */
export const DEMO_CTA = { label: "Try the demo", href: "https://informax.cloud/demo" } as const;

/** Primary navigation. Solutions opens a small menu of its own pages. */
export const NAV_LINKS = [
  { label: "Informax Cloud", href: "/informax-cloud" },
  { label: "Solutions", href: "/solutions" },
  { label: "How it works", href: "/how-it-works" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
] as const;

export const SOLUTION_LINKS = [
  { label: "Hospitality", href: "/hospitality", body: "Hotels, resorts and spas" },
  { label: "Restaurants", href: "/restaurants", body: "Menus that change with the kitchen" },
  { label: "Galleries and exhibitions", href: "/solutions#galleries", body: "Guides for every room" },
  { label: "Events and venues", href: "/solutions#events", body: "Programmes that keep up" },
] as const;

export const FOOTER_PRODUCT_LINKS = [
  { label: "Informax Cloud", href: "/informax-cloud" },
  { label: "How it works", href: "/how-it-works" },
  { label: "Pricing", href: "/pricing" },
  { label: "Sign in", href: CLOUD_LOGIN_URL },
] as const;

export const FOOTER_SOLUTION_LINKS = [
  { label: "All solutions", href: "/solutions" },
  { label: "Hospitality", href: "/hospitality" },
  { label: "Restaurants", href: "/restaurants" },
  { label: "Galleries and exhibitions", href: "/solutions#galleries" },
  { label: "Events and venues", href: "/solutions#events" },
] as const;

export const FOOTER_ALSO_LINKS = [
  { label: "Digital Experiences", href: "/digital-experiences" },
  { label: "Websites", href: "/websites" },
  { label: "Digital Brochures & Directories", href: "/digital-information" },
] as const;

export const FOOTER_COMPANY_LINKS = [
  { label: "About Informax", href: "/about" },
  DEMO_CTA,
  { label: "Contact", href: "/contact" },
] as const;

export const FOOTER_LEGAL_LINKS = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
  { label: "Cookie Policy", href: "/cookie-policy" },
] as const;

export const ENQUIRY_INTERESTS = [
  // CXO audit R20: five choices at most. These are exactly the ones a link can preselect (/enquire?interest=…); anything else
  // goes in the message box.
  "Informax Cloud",
  "Book a demo",
  "Restaurant menus",
  "Hotel guest directory",
  "Content design",
] as const;
