"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { CONTACT_EMAIL, DEMO_CTA, NAV_LINKS, SOLUTION_LINKS } from "@/lib/constants";
import CloudEntrance from "@/components/CloudEntrance";

const EASE = [0.16, 1, 0.3, 1] as const;

/** Solutions owns its own pages, so it is "active" on any of them. */
const SOLUTION_ROUTES = new Set(["/solutions", "/hospitality", "/restaurants"]);

/**
 * One header for every page: a light, translucent bar that firms up once
 * the page scrolls. Solutions opens a small menu (click, keyboard or hover);
 * below the xl breakpoint everything moves into a full-height sheet.
 */
export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  // "dark" while the header sits over a section marked data-header-tone="dark" (the older film heroes).
  const [onDark, setOnDark] = useState(false);
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const drawerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      const mid = 36;
      setOnDark(
        Array.from(document.querySelectorAll("[data-header-tone='dark']")).some((el) => {
          const r = el.getBoundingClientRect();
          return r.top <= mid && r.bottom >= mid;
        }),
      );
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);
  const dark = onDark || open; // the menu is an evening room of its own

  // Close everything on navigation (adjusting state during render, not in an effect).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
    setMenu(false);
  }

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open && !menu) return;
    const onKey = (e: KeyboardEvent) => {
      // While the menu is open, Tab stays within the close button and the menu.
      if (e.key === "Tab" && open && toggleRef.current && drawerRef.current) {
        const stops = [toggleRef.current, ...drawerRef.current.querySelectorAll<HTMLElement>("a[href]")];
        const at = stops.indexOf(document.activeElement as HTMLElement);
        const next = at < 0 ? 0 : at + (e.shiftKey ? -1 : 1);
        e.preventDefault();
        stops[(next + stops.length) % stops.length].focus();
        return;
      }
      if (e.key === "Escape") {
        if (open) toggleRef.current?.focus();
        setOpen(false);
        setMenu(false);
      }
    };
    const onDown = (e: PointerEvent) => {
      if (menu && menuRef.current && !menuRef.current.contains(e.target as Node)) setMenu(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [open, menu]);

  // A click that follows a hover-open (the pointer arrived, then pressed) keeps the menu open rather than toggling it shut.
  const hoverAt = useRef(0);
  const hoverOpen = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    if (closeTimer.current) clearTimeout(closeTimer.current);
    if (!menu) hoverAt.current = Date.now();
    setMenu(true);
  };
  const hoverClose = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    closeTimer.current = setTimeout(() => setMenu(false), 160);
  };

  const isActive = (href: string) => (href === "/solutions" ? SOLUTION_ROUTES.has(pathname) : pathname === href);

  return (
    <>
      <header
        data-tone={dark ? "dark" : "light"}
        className={`fixed inset-x-0 top-0 z-[100] transition-[background-color,box-shadow,backdrop-filter] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          open
            ? "bg-[#121214]"
            : dark
            ? scrolled
              ? "bg-charcoal-950/90 shadow-[0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-xl backdrop-saturate-150"
              : "bg-charcoal-950/0"
            : scrolled || menu
              ? "bg-white/95 shadow-[0_1px_0_rgba(11,21,36,0.07)] backdrop-blur-xl backdrop-saturate-150"
              : "bg-white/0"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-6 px-6 md:h-[72px] md:px-10">
          <Link href="/" className="flex min-h-11 shrink-0 items-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brass" aria-label="Informax home">
            <Image
              src="/brand/informax-logo-white-trim.png"
              alt="Informax"
              width={118}
              height={35}
              priority
              className={`h-auto w-[108px] transition-[filter] duration-300 md:w-[118px] ${dark ? "" : "brightness-0"}`}
            />
          </Link>

          <nav className="hidden items-center gap-1 xl:flex" aria-label="Primary">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              const base = `relative flex h-10 items-center gap-1 rounded-[2px] px-4 text-[14.5px] font-medium tracking-[-0.01em] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-brass ${
                dark ? (active ? "text-white" : "text-white/80 hover:text-white") : active ? "text-ink" : "text-ink-soft hover:text-ink"
              }`;
              if (link.href === "/solutions") {
                return (
                  <div key={link.href} ref={menuRef} className="relative" onPointerEnter={hoverOpen} onPointerLeave={hoverClose}>
                    <button
                      type="button"
                      className={base}
                      aria-expanded={menu}
                      aria-controls="solutions-menu"
                      onClick={() => setMenu((v) => (v && Date.now() - hoverAt.current < 600 ? true : !v))}
                    >
                      {link.label}
                      <ChevronDown size={15} aria-hidden className={`transition-transform duration-300 ${menu ? "rotate-180" : ""}`} />
                      {active ? <span aria-hidden className={`absolute inset-x-4 -bottom-0.5 h-px ${dark ? "bg-white" : "bg-ink"}`} /> : null}
                    </button>
                    {/* Positioned by a plain wrapper: the animated layer owns its own transform. */}
                    <div className="absolute left-1/2 top-[calc(100%+10px)] w-[440px] -translate-x-1/2">
                    <AnimatePresence>
                      {menu ? (
                        <motion.div
                          id="solutions-menu"
                          initial={{ opacity: 0, y: -6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.25, ease: EASE }}
                          className="rounded-[3px] bg-white p-2 shadow-[0_0_0_1px_rgba(11,21,36,0.07),0_30px_60px_-20px_rgba(11,21,36,0.3)]"
                        >
                          <ul className="grid grid-cols-1 gap-0.5">
                            {SOLUTION_LINKS.map((s) => (
                              <li key={s.href}>
                                <Link
                                  href={s.href}
                                  onClick={() => setMenu(false)}
                                  className="flex flex-col rounded-[2px] px-4 py-3 transition-colors hover:bg-paper-alt focus-visible:bg-paper-alt focus-visible:outline-none"
                                >
                                  <span className="text-[15px] font-semibold text-ink">{s.label}</span>
                                  <span className="text-[13.5px] text-ink-mute">{s.body}</span>
                                </Link>
                              </li>
                            ))}
                          </ul>
                          <Link
                            href="/solutions"
                            onClick={() => setMenu(false)}
                            className="mt-1.5 flex items-center justify-between rounded-[2px] bg-paper-alt px-4 py-3 text-[14px] font-semibold text-brass-deep transition-colors hover:text-ink"
                          >
                            See every solution <span aria-hidden>→</span>
                          </Link>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                    </div>
                  </div>
                );
              }
              return (
                <Link key={link.href} href={link.href} aria-current={active ? "page" : undefined} className={base}>
                  {link.label}
                  {active ? <span aria-hidden className={`absolute inset-x-4 -bottom-0.5 h-px ${dark ? "bg-white" : "bg-ink"}`} /> : null}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 md:gap-4">
            <CloudEntrance variant="header" tone={dark ? "dark" : "light"} />
            <Link href={DEMO_CTA.href} className="ix-btn ix-btn-primary hidden min-h-11! px-5! text-[14px]! sm:inline-flex">
              {DEMO_CTA.label}
            </Link>
            <button
              ref={toggleRef}
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-nav"
              onClick={() => setOpen((v) => !v)}
              className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-[2px] focus-visible:outline-2 focus-visible:outline-brass xl:hidden"
            >
              <span className="relative block h-[2px] w-[20px]">
                <span className={`absolute left-0 h-[2px] w-[20px] transition-transform duration-300 ${dark ? "bg-white" : "bg-ink"} ${open ? "top-0 rotate-45" : "-top-[4px]"}`} />
                <span className={`absolute left-0 h-[2px] w-[20px] transition-transform duration-300 ${dark ? "bg-white" : "bg-ink"} ${open ? "top-0 -rotate-45" : "top-[4px]"}`} />
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          // Below the header, so the header's own button is the visible close button.
          <motion.nav
            ref={drawerRef}
            id="mobile-nav"
            aria-label="Mobile"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="fixed inset-0 z-[90] x-night flex flex-col bg-paper pt-16 md:pt-[72px]"
          >
            {/* The pages scroll if they must; the two actions below are always on screen. */}
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 pb-6 pt-2 md:px-10 md:pt-6">
            <motion.ul
              initial="hidden"
              animate="show"
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.04, delayChildren: 0.05 } } }}
              className="mx-auto max-w-xl"
            >
              {[{ label: "Home", href: "/" }, ...NAV_LINKS.filter((l) => l.href !== "/solutions")].map((l) => (
                <motion.li key={l.href} variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE } } }}>
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    aria-current={pathname === l.href ? "page" : undefined}
                    className="x-title block border-b border-line py-3 text-[24px] text-ink md:py-4 md:text-[30px]"
                  >
                    {l.label}
                  </Link>
                </motion.li>
              ))}
              <motion.li variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE } } }} className="pt-5">
                <p className="text-[13px] font-semibold text-ink-mute">Solutions</p>
                <ul className="mt-2 grid grid-cols-1 gap-1 sm:grid-cols-2">
                  {[{ label: "All solutions", href: "/solutions" }, ...SOLUTION_LINKS].map((s) => (
                    <li key={s.href}>
                      <Link href={s.href} onClick={() => setOpen(false)} className="block py-2.5 text-[18px] font-medium text-ink">
                        {s.label}
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link href="/contact" onClick={() => setOpen(false)} className="block py-2.5 text-[18px] font-medium text-ink">
                      Contact
                    </Link>
                  </li>
                </ul>
              </motion.li>
              <li className="pt-4">
                <a href={`mailto:${CONTACT_EMAIL}`} className="inline-flex min-h-11 items-center text-[15px] text-ink-mute">
                  {CONTACT_EMAIL}
                </a>
              </li>
            </motion.ul>
            </div>
            <div className="shrink-0 border-t border-line bg-paper px-6 pb-[max(16px,env(safe-area-inset-bottom))] pt-3 md:px-10">
              <div className="mx-auto flex max-w-xl flex-col gap-2">
                <CloudEntrance variant="drawer" tone="dark" />
                <Link href={DEMO_CTA.href} onClick={() => setOpen(false)} className="ix-btn ix-btn-primary w-full">
                  {DEMO_CTA.label}
                </Link>
              </div>
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </>
  );
}
