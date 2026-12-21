"use client";

import { useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

/** Full-bleed hero film with a visible pause control. Landscape cut from 768px, portrait cut below. */
export default function HeroFilm() {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);

  return (
    <>
      <video
        ref={ref}
        aria-hidden="true"
        autoPlay
        muted
        loop
        playsInline
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="pointer-events-none absolute inset-0 h-full w-full object-cover motion-reduce:hidden"
      >
        <source src="/video/network-hero-desktop.mp4" type="video/mp4" media="(min-width: 768px)" />
        <source src="/video/network-hero.mp4" type="video/mp4" />
      </video>
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-charcoal-950/55" />
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(6,10,18,0.85),rgba(6,10,18,0)_65%)]" />
      <button
        type="button"
        onClick={() => {
          const v = ref.current;
          if (!v) return;
          if (v.paused) v.play().catch(() => {});
          else v.pause();
        }}
        className="absolute right-4 top-[84px] z-10 inline-flex min-h-11 items-center gap-2 rounded-full border border-white/25 bg-charcoal-950/40 px-4 text-[13px] font-semibold text-white backdrop-blur-sm transition-colors hover:border-white/60 focus-visible:outline-2 focus-visible:outline-white motion-reduce:hidden md:right-10 md:top-[96px]"
      >
        {playing ? <Pause size={14} aria-hidden /> : <Play size={14} aria-hidden />}
        {playing ? "Pause video" : "Play video"}
      </button>
    </>
  );
}
