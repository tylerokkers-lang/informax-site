/** Full-bleed hero film. Landscape cut from 768px, portrait cut below. */
export default function HeroFilm() {
  return (
    <>
      <video
        aria-hidden="true"
        autoPlay
        muted
        loop
        playsInline
        className="pointer-events-none absolute inset-0 h-full w-full object-cover motion-reduce:hidden"
      >
        <source src="/video/network-hero-desktop.mp4" type="video/mp4" media="(min-width: 768px)" />
        <source src="/video/network-hero.mp4" type="video/mp4" />
      </video>
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-charcoal-950/55" />
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(6,10,18,0.85),rgba(6,10,18,0)_65%)]" />
    </>
  );
}
