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
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-charcoal-950/45" />
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(6,10,18,0.7),rgba(11,21,36,0.3)_70%)] lg:bg-[linear-gradient(90deg,rgba(6,10,18,0.82),rgba(11,21,36,0.5)_45%,rgba(11,21,36,0.05))]" />
    </>
  );
}
