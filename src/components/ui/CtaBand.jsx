import Container from './Container';

export default function CtaBand({ eyebrow = 'Next step', title, description, children }) {
  return (
    <section className="pb-20 pt-4 sm:pb-24">
      <Container>
        <div className="relative overflow-hidden rounded-[2.25rem] bg-ink px-6 py-11 text-cream shadow-lift sm:rounded-[2.75rem] sm:px-10 sm:py-14 lg:px-14 lg:py-16">
          <div
            className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full border border-cream/10"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -right-10 -top-14 h-48 w-48 rounded-full border border-cream/10"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -left-24 bottom-0 h-64 w-64 rounded-full bg-sage/25 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-12">
            <div className="max-w-2xl">
              <p className="flex items-center gap-3 text-[11px] font-extrabold uppercase tracking-[0.22em] text-copper-light">
                <span className="h-px w-8 bg-copper-light/60" aria-hidden="true" />
                {eyebrow}
              </p>
              <h2 className="mt-4 font-display text-[2rem] font-semibold leading-[1.08] tracking-[-0.03em] sm:text-[2.4rem] lg:text-[2.7rem]">
                {title}
              </h2>
              {description ? (
                <p className="mt-4 text-[15px] leading-7 text-cream/65 sm:text-base sm:leading-8">{description}</p>
              ) : null}
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">{children}</div>
          </div>
        </div>
      </Container>
    </section>
  );
}
