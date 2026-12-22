import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

/**
 * Websites page hero. Founder decision D11 (11 December 2026, CXO audit R27): the painted video of a fictional site is replaced by
 * real work, shown plainly: informax.co.uk itself, which Informax designed and built. No client site is shown without that client's
 * permission, and nothing here is invented.
 */
const SHOT = "/images/websites-informax-home-20261222.jpg";

export default function WebsitesHero() {
  return (
    <section aria-labelledby="websites-hero-h" className="bg-paper pb-14 pt-[110px] md:pb-20 md:pt-[150px]">
      <div className="mx-auto w-full max-w-8xl px-6 md:px-10">
        <div className="mx-auto max-w-[960px] text-center">
          <p className="ix-hero-rise text-[14px] font-semibold text-brass-deep">Websites by Informax</p>
          <h1 id="websites-hero-h" className="ix-hero-rise x-display mt-4 text-balance text-[clamp(40px,6.4vw,92px)] text-ink" style={{ ["--rise-delay" as string]: "0.08s" }}>
            A website that actually looks like it&apos;s yours.
          </h1>
          <p className="ix-hero-rise mx-auto mt-5 max-w-[36rem] text-pretty text-[17.5px] leading-[1.5] text-ink-soft md:text-[20px]" style={{ ["--rise-delay" as string]: "0.14s" }}>
            Custom-designed and built around your business, not a generic template. Part of the same studio behind your guest directory.
          </p>
          <div className="ix-hero-rise mt-7 flex flex-wrap justify-center gap-2.5 md:gap-3" style={{ ["--rise-delay" as string]: "0.22s" }}>
            <Link href="/enquire" className="ix-btn ix-btn-primary max-sm:px-5!">
              Talk to Informax <ArrowRight size={17} aria-hidden className="-mr-0.5 max-sm:hidden" />
            </Link>
            <Link href="#how-we-work" className="ix-btn ix-btn-secondary max-sm:px-5!">See how we work</Link>
          </div>
        </div>
        <figure className="ix-hero-rise mx-auto mt-10 max-w-[1040px] md:mt-14" style={{ ["--rise-delay" as string]: "0.34s", ["--rise-y" as string]: "32px" }}>
          <div className="overflow-hidden rounded-[18px] bg-white shadow-[0_0_0_1px_rgba(11,21,36,0.08),0_40px_80px_-40px_rgba(11,21,36,0.45)] md:rounded-[24px]">
            <div aria-hidden className="flex items-center gap-1.5 border-b border-line px-4 py-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" /><span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" /><span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
              <span className="mx-auto rounded-md bg-paper px-6 py-0.5 text-[12px] text-ink-mute">informax.co.uk</span>
            </div>
            <Image src={SHOT} alt="The informax.co.uk home page, designed and built by Informax" width={2160} height={1350} priority sizes="(min-width: 1100px) 1040px, 100vw" className="h-auto w-full" />
          </div>
          <figcaption className="mt-3 text-center text-[14px] text-ink-mute">informax.co.uk, designed and built by Informax.</figcaption>
        </figure>
      </div>
    </section>
  );
}
