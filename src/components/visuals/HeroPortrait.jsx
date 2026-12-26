import TiltCard from '../ui/TiltCard';

export default function HeroScienceVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[540px] xl:max-w-[580px]">
      <div className="pointer-events-none absolute -inset-7 -z-10" aria-hidden="true">
        <div className="float-soft absolute -right-6 top-8 h-64 w-64 rounded-full bg-mint/30 blur-3xl" />
        <div className="float-soft-delayed absolute -left-8 bottom-10 h-64 w-64 rounded-full bg-navy-deep/20 blur-3xl" />
        <div className="spin-slow absolute inset-5 rounded-[3rem] border border-dashed border-mint/30" />
      </div>

      <span
        className="hero-atom right-[-10px] top-[14%] h-7 w-7 sm:right-[-18px] sm:h-9 sm:w-9"
        style={{ animationDelay: '0.3s' }}
        aria-hidden="true"
      />
      <span
        className="hero-atom hero-atom-copper -left-3 bottom-[17%] h-5 w-5 sm:-left-5 sm:h-7 sm:w-7"
        style={{ animationDelay: '1.6s', animationDuration: '7.8s' }}
        aria-hidden="true"
      />
      <span
        className="hero-atom left-[-8px] top-[26%] h-3 w-3 sm:h-3.5 sm:w-3.5"
        style={{ animationDelay: '2.7s', animationDuration: '6.2s' }}
        aria-hidden="true"
      />

      <figure className="relative m-0">
        <TiltCard
          max={8}
          className="relative overflow-hidden rounded-[2rem] border border-mint/25 bg-teal-deep shadow-[0_48px_100px_-40px_rgba(9,47,53,0.85)] sm:rounded-[2.5rem]"
        >
          <div className="relative aspect-[4/5] w-full overflow-hidden">
            <img
              src="/images/hero-chemistry-visual.png"
              alt="3D scientific illustration of a glowing ball-and-stick molecular structure, a faceted copper-doped nanoparticle cluster, laboratory glassware holding clean water and a hexagonal nanomaterial lattice in deep teal, navy and mint."
              width="1024"
              height="1280"
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="h-full w-full object-cover object-center"
            />

            <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
              <div className="hero-sweep absolute -inset-y-10 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/12 to-transparent" />
              <div className="aura-drift absolute -right-10 top-6 h-44 w-44 rounded-full bg-mint/20 blur-2xl" />
              <div className="aura-drift-slow absolute -left-12 bottom-10 h-48 w-48 rounded-full bg-copper/15 blur-2xl" />
            </div>

            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-teal-deep/55 via-transparent to-navy-deep/15"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-white/10"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-mint/70 to-transparent"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-teal-deep/70 to-transparent"
              aria-hidden="true"
            />
          </div>
        </TiltCard>

        <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-x-5 gap-y-1.5 px-1 text-[10px] font-extrabold uppercase tracking-[0.2em] text-ink/45">
          <span className="inline-flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-mint" aria-hidden="true" />
            Chemistry · Nanotechnology
          </span>
          <span>Analytical &amp; Environmental Research</span>
        </figcaption>
      </figure>
    </div>
  );
}
