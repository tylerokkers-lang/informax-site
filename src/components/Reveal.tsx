"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

/*
 * Entrances: 16px, 420ms, 60ms between siblings (see [data-reveal] in globals.css).
 *
 * Nothing depends on JavaScript to be visible. The server sends the content
 * visible; it is only held back once the inline script in layout.tsx has set
 * data-motion on <html>, and that script removes it again if this code has not
 * started within four seconds. Reduced motion never holds anything back.
 */
function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    document.documentElement.dataset.motionReady = "";
    const show = () => el.setAttribute("data-shown", "");
    if (!("IntersectionObserver" in window)) return show();
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          show();
          io.disconnect();
        }
      },
      // The tall top margin counts everything above the screen as seen, so a fast scroll or a jump link never leaves a gap.
      { threshold: 0.05, rootMargin: "100000px 0px -24px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; /** Seconds. */ delay?: number }) {
  const ref = useReveal();
  return (
    <div ref={ref} data-reveal="" className={className} style={delay ? ({ "--reveal-delay": `${delay}s` } as CSSProperties) : undefined}>
      {children}
    </div>
  );
}

/** Its direct RevealStaggerItem children arrive one after another. */
export function RevealStagger({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useReveal();
  return (
    <div ref={ref} data-reveal-group="" className={className}>
      {children}
    </div>
  );
}

export function RevealStaggerItem({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div data-reveal-item="" className={className}>
      {children}
    </div>
  );
}
