"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Leans back 4 degrees at the top of the page and settles flat over the first 400px of scroll. Flat for reduced motion. */
export default function Untilt({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let frame = 0;
    const set = () => {
      frame = 0;
      const left = 1 - Math.min(1, Math.max(0, window.scrollY / 400));
      ref.current?.style.setProperty("--x-untilt", `${(4 * left).toFixed(2)}deg`);
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(set);
    };
    set();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <div ref={ref} className="x-untilt">
      {children}
    </div>
  );
}
