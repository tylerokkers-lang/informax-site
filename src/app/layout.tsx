import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { CONTACT_EMAIL, SITE_URL, SOCIAL_LINKS } from "@/lib/constants";

/** Tenor Sans (SIL Open Font Licence, src/fonts): the lettering of a hotel facade. Headings only. */
const display = localFont({ src: "../fonts/tenor-sans-latin-400-normal.woff2", variable: "--font-display", display: "swap", weight: "400" });

const DEFAULT_TITLE = "Informax | Guest information for hotels, restaurants and venues";
const DEFAULT_DESCRIPTION =
  "Informax Cloud helps hotels, restaurants and venues keep menus, directories and offers current. Update everything from one place, without reprinting a thing.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: "%s | Informax",
  },
  description: DEFAULT_DESCRIPTION,
  authors: [{ name: "Informax" }],
  applicationName: "Informax",
  openGraph: {
    type: "website",
    // No site-wide url: each page is shared under its own address.
    siteName: "Informax",
    locale: "en_GB",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    // The image comes from app/opengraph-image.jpg (and per-route files).
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
  },
};

const organizationLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: "Informax",
  url: SITE_URL,
  email: CONTACT_EMAIL,
  description:
    "Informax makes Informax Cloud, the platform hotels, restaurants and venues use to keep the menus and guest information behind their Scan Points up to date.",
  founder: { "@type": "Person", "@id": `${SITE_URL}/tyler-okkers#person`, name: "Tyler Okkers", jobTitle: "Founder" },
  logo: `${SITE_URL}/icon.png`,
  sameAs: Object.values(SOCIAL_LINKS).filter(Boolean),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en-GB"
      className={display.variable}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        {/* Entrances are only held back when JavaScript runs, and are released if the app has not started within 4s (see Reveal.tsx). */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(d){d.dataset.motion="";setTimeout(function(){if(!("motionReady" in d.dataset))delete d.dataset.motion},4000)})(document.documentElement)`,
          }}
        />
        {/* Cheap head start for the Informax Cloud sign-in; the full
            connection is warmed only when someone points at the link. */}
        <link rel="dns-prefetch" href="https://informax.cloud" />
      </head>
      <body className="bg-paper text-ink-soft antialiased flex flex-col min-h-screen">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[200] focus:rounded-[2px] focus:bg-charcoal-950 focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-cream"
        >
          Skip to content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationLd) }}
        />
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
