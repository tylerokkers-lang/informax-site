"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";
import { Pause, Play } from "lucide-react";
import { GUEST_SCALE, PhoneFrame } from "@/components/x/Devices";
import ScanPoint from "@/components/x/ScanPoint";
import { SCREENS } from "@/lib/screens";

/** Where the dinner row sits on the captured guest directory (fractions of the screen height; make-pdfs.mjs reports it). */
const DINNER = { top: 0.4657, height: 0.0385 };

/** A thing standing on polished stone: itself, and the same thing upside down beneath it, fading out. */
function Mirror({ children }: { children: ReactNode }) {
  return (
    <div className="x-mirror">
      {children}
      <div aria-hidden className="x-mirror-image">
        <div>{children}</div>
      </div>
    </div>
  );
}

/**
 * The homepage stage: a reception counter at night, with a Coffee Table Scan
 * Point and a guest's phone either side of Informax Cloud. Nothing stands in
 * front of anything else. The screens are captures of the application; the
 * laptop and the plate are drawn.
 *
 * Every 5.5 seconds a quiet pulse passes from Cloud to the Scan Point to the
 * phone, where dinner changes from 18:00 to 17:30. The motion is CSS (see
 * .x-stage in globals.css) and can be paused, which also holds the lights.
 * Paused, or with reduced motion, the stage rests on the finished state.
 */
export default function HeroProduct() {
  const [paused, setPaused] = useState(false);
  const cloud = SCREENS.deskDirectoryPublished;
  return (
    <div className="x-stage" data-paused={paused || undefined}>
      <div data-testid="hero-product" className="x-stage-grid">
        <div aria-hidden className="x-counter" />
        <div data-device="laptop" className="x-stage-laptop">
          <Mirror>
          <div className="x-pulse rounded-[10px] bg-[linear-gradient(160deg,#4a484a,#161618_45%)] p-[1.1%] shadow-[0_0_0_1px_rgba(255,255,255,0.1),0_40px_80px_-40px_rgba(0,0,0,0.9)] md:rounded-[16px]">
            <div className="relative aspect-[1415/610] overflow-hidden rounded-[6px] bg-[#f6f4f0] md:aspect-[1800/1070] md:rounded-[9px]">
              {/* Phones show the content column only (the sidebar is cropped away, never altered), so it can be read. */}
              <Image
                src={cloud.src}
                alt={cloud.alt}
                fill
                priority
                sizes="(min-width: 1280px) 800px, (min-width: 768px) 64vw, 125vw"
                className="object-cover object-top max-md:origin-top-right max-md:scale-[1.272]"
              />
            </div>
          </div>
          <div aria-hidden className="relative mx-[-1.6%] h-[7px] rounded-b-[10px] bg-[linear-gradient(180deg,#b5ada0,#3d3a38)] md:h-[11px] md:rounded-b-[14px]">
            <span className="absolute left-1/2 top-0 h-[45%] w-[14%] -translate-x-1/2 rounded-b-[6px] bg-[#1b1b1d]" />
          </div>
          </Mirror>
        </div>

        <p className="x-stage-change">
          <span className="block text-[12px] font-medium text-cream-mute md:text-[clamp(12px,1.15cqw,14px)]">Dinner is now</span>
          <span className="x-num mt-0.5 block whitespace-nowrap text-[clamp(14px,4.2vw,16px)] font-semibold tracking-[-0.02em] text-white md:text-[clamp(13px,1.9cqw,23px)]">17:30 – 22:30</span>
          <span className="x-num mt-0.5 block whitespace-nowrap text-[clamp(11px,3.1vw,12px)] text-cream-mute md:text-[clamp(11px,1.15cqw,14px)]">was 18:00 – 22:00</span>
        </p>

        <div data-device="standee" className="x-stage-standee">
          <Mirror>
          <div className="x-pulse rounded-[14%/10.5%]" style={{ ["--pulse-delay" as string]: "0.55s" }}>
            <ScanPoint place="Coffee Table" sub="Guest directory" finish="stone" standing={false} />
          </div>
          {/* The foot it stands on. */}
          <div aria-hidden className="mx-auto h-[6px] w-[72%] rounded-b-[5px] bg-[linear-gradient(180deg,#c9b48c,#6b5a3c)] md:h-[9px]" />
          </Mirror>
        </div>

        <div data-device="phone" className="x-stage-phone">
          <Mirror>
          <div className="x-pulse rounded-[15%/7%]" style={{ ["--pulse-delay" as string]: "1.1s" }}>
            <PhoneFrame screens={["guestDirectoryAfter"]} priority sizes="(min-width: 1280px) 220px, (min-width: 768px) 18vw, 110px" />
            <div aria-hidden className="x-stage-before absolute inset-0">
              <PhoneFrame screens={["guestDirectoryBefore"]} sizes="(min-width: 1280px) 220px, (min-width: 768px) 18vw, 110px" />
            </div>
            <span
              aria-hidden
              className="x-stage-row pointer-events-none absolute inset-x-[5%] rounded-[4px]"
              style={{ top: `calc(1.3% + ${DINNER.top * 97.4 * GUEST_SCALE}%)`, height: `${DINNER.height * 97.4 * GUEST_SCALE}%` }}
            />
          </div>
          </Mirror>
        </div>
      </div>

      <div className="relative mt-1 flex min-h-11 items-center justify-between gap-3">
        <p className="text-[12px] leading-snug text-cream-mute md:text-[13px]">Real Informax Cloud screens. Marlowe Grand is a fictional hotel.</p>
        <button
          type="button"
          onClick={() => setPaused((v) => !v)}
          aria-label={paused ? "Play the publishing animation" : "Pause the publishing animation"}
          className="-mr-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-[2px] text-white/80 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-brass-light motion-reduce:hidden"
        >
          {paused ? <Play size={16} aria-hidden /> : <Pause size={16} aria-hidden />}
        </button>
      </div>
    </div>
  );
}
