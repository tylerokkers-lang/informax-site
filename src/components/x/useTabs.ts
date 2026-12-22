"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";

/**
 * Shared behaviour for the venue and hierarchy switchers: one pill that slides
 * to the chosen tab, and the WAI-ARIA tabs keys (arrows, Home, End), which move
 * the choice and the focus together.
 */
export function useTabs(count: number, active: number, choose: (n: number) => void) {
  const list = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const [pill, setPill] = useState<{ x: number; y: number; w: number; h: number } | null>(null);

  useEffect(() => {
    const measure = () => {
      const t = tabs.current[active];
      if (t) setPill({ x: t.offsetLeft, y: t.offsetTop, w: t.offsetWidth, h: t.offsetHeight });
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (list.current) ro.observe(list.current);
    // Keep the chosen tab in view inside its own strip, without moving the page.
    const l = list.current;
    const t = tabs.current[active];
    if (l && t && l.scrollWidth > l.clientWidth) {
      const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
      l.scrollTo({ left: t.offsetLeft - (l.clientWidth - t.offsetWidth) / 2, behavior: calm ? "auto" : "smooth" });
    }
    return () => ro.disconnect();
  }, [active]);

  const onKeyDown = (e: KeyboardEvent) => {
    const next = { ArrowRight: (active + 1) % count, ArrowLeft: (active + count - 1) % count, Home: 0, End: count - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    choose(next);
    tabs.current[next]?.focus({ preventScroll: true });
  };

  return {
    list,
    onKeyDown,
    tabRef: (n: number) => (el: HTMLButtonElement | null) => {
      tabs.current[n] = el;
    },
    pillStyle: pill ? { transform: `translate(${pill.x}px, ${pill.y}px)`, width: pill.w, height: pill.h } : undefined,
  };
}
