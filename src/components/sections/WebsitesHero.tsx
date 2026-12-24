import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

/**
 * Websites page hero. Founder decision D11 (11 December 2026, CXO audit R27): the painted video of a fictional site is replaced by
 * real work, shown plainly: informax.co.uk itself, which Informax designed and built. No client site is shown without that client's
 * permission, and nothing here is invented.
 */
const DESK = "/images/websites-informax-home-desk-charcoal-20261224.jpg";
const PHONE = "/images/websites-informax-home-phone-charcoal-20261224.jpg";

export default function WebsitesHero() {
  return (
    <section
      aria-labelledby="websites-hero-h"
      data-header-tone="dark"
      className="x-lobby flex items-center pb-10 pt-[88px] text-cream md:pb-20 md:pt-[130px] lg:min-h-[min(100svh,860px)]"
    >
      <div aria-hidden className="x-lobby-wall" />
      <div aria-hidden className="x-lobby-light">
        {[1, 2, 0, 3].map((n, i) => (
          <span key={n} style={{ ["--n" as string]: n, ["--i" as string]: i, ["--lit" as string]: n === 0 ? 0.5 : 1 }} />
        ))}
      </div>
      <div className="relative mx-auto grid w-full max-w-[1320px] grid-cols-1 items-center gap-8 px-6 md:gap-12 md:px-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
        <div>
          <p className="ix-hero-rise text-[14px] font-semibold text-brass-light">Websites by Informax</p>
          <h1 id="websites-hero-h" className="ix-hero-rise x-title mt-3 max-w-[13ch] text-[clamp(36px,5vw,72px)] text-white md:mt-5" style={{ ["--rise-delay" as string]: "0.06s" }}>
            A website that actually looks <span className="text-[#dfc79d]">like it&apos;s yours.</span>
          </h1>
          <p className="ix-hero-rise mt-4 max-w-[33rem] text-pretty text-[16px] leading-[1.5] text-white/80 md:mt-6 md:text-[19px]" style={{ ["--rise-delay" as string]: "0.12s" }}>
            Custom-designed and built around your business, not a generic template. Part of the same studio behind your guest directory.
          </p>
          <div className="ix-hero-rise mt-6 flex flex-wrap items-center gap-x-7 gap-y-1 md:mt-8" style={{ ["--rise-delay" as string]: "0.18s" }}>
            <Link href="/enquire" className="ix-btn ix-btn-primary max-sm:px-5!">
              Talk to Informax <ArrowRight size={17} aria-hidden className="-mr-0.5 max-sm:hidden!" />
            </Link>
            <Link href="#how-we-work" className="ix-btn ix-btn-secondary-dark max-sm:px-5!">See how we work</Link>
          </div>
        </div>
        <figure className="ix-hero-rise" style={{ ["--rise-delay" as string]: "0.24s" }}>
          <div className="flex items-end gap-[2.5%]">
            <div className="min-w-0 flex-1 overflow-hidden rounded-[14px] bg-white shadow-[0_0_0_1px_rgba(255,255,255,0.14),0_50px_90px_-40px_rgba(0,0,0,0.9)] md:rounded-[18px]">
              <div aria-hidden className="flex items-center gap-1.5 bg-[#eef0f4] px-3 py-2">
                <span className="h-2 w-2 rounded-full bg-[#ff5f57]" /><span className="h-2 w-2 rounded-full bg-[#febc2e]" /><span className="h-2 w-2 rounded-full bg-[#28c840]" />
                <span className="mx-auto rounded-md bg-white px-6 py-0.5 text-[11px] text-ink-soft">informax.co.uk</span>
              </div>
              <Image src={DESK} alt="The informax.co.uk home page on a computer, designed and built by Informax" width={2160} height={1350} priority sizes="(min-width: 1024px) 560px, 74vw" className="h-auto w-full" />
            </div>
            <div className="w-[21%] shrink-0 rounded-[15%/7%] bg-[linear-gradient(150deg,#3a414d,#0c1018_55%)] p-[0.7%] shadow-[0_0_0_1px_rgba(255,255,255,0.14),0_30px_60px_-20px_rgba(0,0,0,0.9)]">
              <Image src={PHONE} alt="The same home page on a phone" width={780} height={1688} priority sizes="(min-width: 1024px) 150px, 20vw" className="h-auto w-full rounded-[12.6%/5.9%]" />
            </div>
          </div>
          <figcaption className="mt-4 text-[13px] text-cream-mute">informax.co.uk, designed and built by Informax.</figcaption>
        </figure>
      </div>
    </section>
  );
}
