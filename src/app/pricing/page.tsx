import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Container, DemoBand, Faq, Heading, Section } from "@/components/x/ui";
import { PRICE, planAction } from "@/lib/cloud-plans";

export const metadata: Metadata = {
  title: "Informax Cloud pricing | Plans for your property",
  description: `Informax Cloud per property: ${PRICE.monthly} a month, or ${PRICE.annual} paid annually upfront, equivalent to ${PRICE.annualMonthlyEquivalent} a month and ${PRICE.annualSaving} less than paying monthly for a year. No VAT is added.`,
  alternates: { canonical: "/pricing" },
};

const INCLUDED = [
  "Your property, Spaces and Scan Points",
  "PDF and website content",
  "Scan Points you can print as often as you need",
  "Temporary menus and offers, scheduled in advance if you like",
  "The current PDF and two earlier versions to restore",
  "Your logo on the screen guests see first",
  "A main administrator and personal team sign-ins",
];

const QUESTIONS = [
  { q: "Should I pay monthly or yearly?", a: `Either. Monthly is ${PRICE.monthly} a month per property, ${PRICE.monthlyYear} over a year. The annual payment is ${PRICE.annual}, equivalent to ${PRICE.annualMonthlyEquivalent} a month, so it saves ${PRICE.annualSaving}.` },
  { q: "Are design services included?", a: "You can upload your own PDFs or link your existing website. If you would like Informax to design your menus, directories or other materials, that is an optional service, quoted separately." },
  { q: "Can I see it before choosing?", a: "Yes. A demo uses our own sample menus and directories, so you can see the guest experience and how your team would work in Informax Cloud." },
];

function Plan({
  id,
  dark,
  badge,
  name,
  price,
  per,
  line,
  note,
  href,
  cta,
}: {
  id: string;
  dark: boolean;
  badge: string;
  name: string;
  price: string;
  per: string;
  line: string;
  note: string;
  href: string;
  cta: string;
}) {
  return (
    <article
      aria-labelledby={id}
      className={`flex flex-col rounded-[32px] p-8 sm:p-10 ${dark ? "bg-charcoal-950 text-cream" : "bg-white shadow-[0_0_0_1px_rgba(11,21,36,0.07)]"}`}
    >
      <p className={`text-[13.5px] font-semibold ${dark ? "text-brass-light" : "text-brass-deep"}`}>{badge}</p>
      <h2 id={id} className={`x-title mt-3 text-[30px] ${dark ? "text-white" : "text-ink"}`}>
        {name}
      </h2>
      <p className="mt-8 flex items-baseline gap-2">
        <span className={`x-num text-[64px] font-semibold leading-none tracking-[-0.04em] ${dark ? "text-white" : "text-ink"}`}>{price}</span>
        <span className={`text-[16px] ${dark ? "text-cream-mute" : "text-ink-mute"}`}>{per}</span>
      </p>
      <p className={`mt-4 text-[17px] font-semibold ${dark ? "text-white" : "text-ink"}`}>{line}</p>
      <p className={`mt-3 text-[15.5px] leading-relaxed ${dark ? "text-white/70" : "text-ink-mute"}`}>{note}</p>
      <Link href={href} className={`ix-btn mt-10 w-full ${dark ? "ix-btn-primary" : "bg-ink text-white hover:bg-charcoal-800"}`}>
        {cta} <ArrowRight size={17} aria-hidden />
      </Link>
    </article>
  );
}

export default function PricingPage() {
  return (
    <>
      <section aria-labelledby="pricing-h" className="bg-paper pb-12 pt-[120px] md:pb-16 md:pt-[160px]">
        <Container>
          <div className="mx-auto max-w-[900px] text-center">
            <p className="ix-hero-rise text-[14px] font-semibold text-brass-deep">Pricing</p>
            <h1 id="pricing-h" className="ix-hero-rise x-display mt-6 text-balance text-[clamp(46px,7vw,96px)] text-ink" style={{ ["--rise-delay" as string]: "0.08s" }}>
              One price per property. <span className="text-ink-quiet">Everything included.</span>
            </h1>
            <p className="ix-hero-rise mx-auto mt-7 max-w-[36rem] text-[19px] leading-relaxed text-ink-soft" style={{ ["--rise-delay" as string]: "0.18s" }}>
              Every Space, Scan Point, update and team sign-in for your property. Pay monthly, or pay yearly upfront and save {PRICE.annualSaving}.
            </p>
            <p className="ix-hero-rise mx-auto mt-4 max-w-[36rem] text-[15px] leading-relaxed text-ink-mute" style={{ ["--rise-delay" as string]: "0.24s" }} data-testid="pricing-status">
              Total prices, with no VAT added: Informax is not currently VAT registered. Online subscriptions are being prepared for launch, and no payment is taken on this website.
            </p>
          </div>
        </Container>
      </section>

      <section aria-label="Compare subscription plans" className="bg-paper pb-20 md:pb-28">
        <Container>
          <div className="mx-auto grid max-w-[980px] grid-cols-1 gap-4 md:grid-cols-2">
            <Plan
              id="annual-h"
              dark
              badge="Best value"
              name="Annual"
              price={PRICE.annualMonthlyEquivalent}
              per="a month, billed yearly"
              line={`${PRICE.annual} billed upfront per year`}
              note={`That is ${PRICE.annualMonthlyEquivalent} a month, ${PRICE.annualSaving} less than paying monthly for a year.`}
              href={planAction("annual").href}
              cta={planAction("annual").label}
            />
            <Plan
              id="monthly-h"
              dark={false}
              badge="Pay each month"
              name="Monthly"
              price={PRICE.monthly}
              per="a month"
              line="Billed monthly"
              note={`${PRICE.monthlyYear} over 12 months.`}
              href={planAction("monthly").href}
              cta={planAction("monthly").label}
            />
          </div>

          {/* CXO audit R19: the "A year, side by side" table repeated the cards' figures and is removed; the cards carry every price. */}
        </Container>
      </section>

      {/* The checklist and the three questions people ask, side by side. */}
      <Section tone="white" labelledBy="included-h" tight>
        <Container>
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-20">
            <div>
              <Heading
                id="included-h"
                title="What’s included in every property"
                lead="The same on both plans. Until online setup opens, we set your property up with you."
                size="md"
              />
              <ul className="mt-8 border-t border-line">
                {INCLUDED.map((text) => (
                  <li key={text} className="flex items-start gap-4 border-b border-line py-3.5 text-[16.5px] text-ink">
                    <Check size={19} aria-hidden className="mt-0.5 shrink-0 text-brass-deep" />
                    {text}
                  </li>
                ))}
              </ul>
            </div>
            <Faq id="pricing-faq-h" items={QUESTIONS} title="Before you choose" compact />
          </div>
        </Container>
      </Section>

      <DemoBand title="See it before you choose." lead="A personal walkthrough of Informax Cloud and the guest experience, using sample menus and directories." />
    </>
  );
}
