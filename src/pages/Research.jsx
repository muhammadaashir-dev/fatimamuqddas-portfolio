import { BookOpen, ExternalLink, Mail, Quote } from 'lucide-react';
import Container from '../components/ui/Container';
import Button from '../components/ui/Button';
import SectionHeading from '../components/ui/SectionHeading';
import Reveal from '../components/ui/Reveal';
import TiltCard from '../components/ui/TiltCard';
import PageIntro from '../components/ui/PageIntro';
import Icon from '../components/ui/Icon';
import AdsorptionSchematic from '../components/visuals/AdsorptionSchematic';
import FloatingParticles from '../components/visuals/FloatingParticles';
import { publication, researchInterests } from '../data/portfolio';

export default function Research() {
  return (
    <>
      <PageIntro
        eyebrow="Research"
        code="Research"
        icon="microscope"
        title={
          <>
            Research that meets <em className="font-medium italic text-copper-dark">real-world needs.</em>
          </>
        }
        description="From dye removal in textile wastewater to nanomaterials and sustainable processing, my research interests centre on chemistry that serves people and the environment."
      />

      {/* ── Featured publication ────────────────────────────────────────── */}
      <section className="relative overflow-hidden py-16 sm:py-20 lg:py-24">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="aura-drift absolute -right-28 top-10 h-96 w-96 rounded-full bg-mist/75 blur-3xl" />
          <div className="float-soft-delayed absolute -left-24 bottom-8 h-80 w-80 rounded-full bg-sand/65 blur-3xl" />
        </div>
        <FloatingParticles tone="light" count={9} />

        <Container className="relative z-10">
          <Reveal>
            <SectionHeading
              eyebrow="Featured publication"
              title={
                <>
                  Co-authored research, <em className="font-medium italic text-copper-dark">published in 2025.</em>
                </>
              }
              description="A co-authored study exploring dye adsorption with copper-doped iron oxide nanoparticles for wastewater treatment."
            />
          </Reveal>

          <Reveal delay={100}>
            <TiltCard
              as="article"
              max={3}
              className="relative mt-10 overflow-hidden rounded-[2.25rem] bg-ink p-6 text-cream shadow-lift sm:rounded-[2.75rem] sm:p-9 lg:p-11"
            >
              <div
                className="aura-drift pointer-events-none absolute -left-24 -top-28 h-80 w-80 rounded-full bg-sage/25 blur-3xl"
                aria-hidden="true"
              />
              <div
                className="aura-drift-slow pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-copper/20 blur-3xl"
                aria-hidden="true"
              />
              <FloatingParticles tone="dark" count={8} />

              <div className="relative grid gap-9 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-12">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-2 rounded-full border border-copper-light/20 bg-copper/20 px-3.5 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.18em] text-copper-light">
                      <BookOpen className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                      Journal publication
                    </span>
                    <span className="rounded-full border border-cream/10 bg-cream/[0.05] px-3.5 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.18em] text-cream/60">
                      {publication.year}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-[1.8rem] font-medium leading-[1.22] tracking-[-0.025em] text-cream sm:text-[2.25rem]">
                    {publication.title}
                  </h3>

                  <div className="mt-6 border-t border-cream/10 pt-5">
                    <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-cream/40">Authors</p>
                    <p className="mt-2 text-sm leading-7 text-cream/70">{publication.authors}</p>
                  </div>

                  <dl className="mt-6 grid gap-x-8 gap-y-5 border-t border-cream/10 pt-6 sm:grid-cols-2">
                    <div>
                      <dt className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-cream/40">
                        Journal
                      </dt>
                      <dd className="mt-1.5 text-[15px] font-bold leading-6 text-cream/90">{publication.journal}</dd>
                    </div>
                    <div>
                      <dt className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-cream/40">
                        Publication details
                      </dt>
                      <dd className="mt-1.5 text-sm font-semibold leading-6 text-cream/75">
                        Year {publication.year} · Volume {publication.volume}, Issue {publication.issue} · Pages{' '}
                        {publication.pages}
                      </dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-cream/40">DOI</dt>
                      <dd className="mt-1.5">
                        <a
                          href={publication.doiUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-start gap-2 rounded-sm text-sm font-bold text-copper-light transition-colors hover:text-cream"
                        >
                          <span className="break-all">{publication.doi}</span>
                          <ExternalLink className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                          <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                    <Button href={publication.doiUrl} external variant="light" icon={ExternalLink}>
                      Open via DOI
                    </Button>
                    <Button to="/contact" variant="outlineLight" icon={Mail}>
                      Discuss this research
                    </Button>
                  </div>
                </div>

                <AdsorptionSchematic />
              </div>
            </TiltCard>
          </Reveal>
        </Container>
      </section>

      {/* ── Research summary ────────────────────────────────────────────── */}
      <section className="relative overflow-hidden border-y border-line/70 bg-sand/35 py-16 sm:py-20 lg:py-24">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="aura-drift-slow absolute -left-24 top-10 h-80 w-80 rounded-full bg-mist/70 blur-3xl" />
          <div className="float-soft absolute -right-16 bottom-8 h-72 w-72 rounded-full bg-copper/10 blur-3xl" />
        </div>
        <FloatingParticles tone="light" count={8} />

        <Container className="relative z-10">
          <div className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
            <Reveal>
              <SectionHeading
                eyebrow="Research summary"
                title={
                  <>
                    A concise look at <em className="font-medium italic text-copper-dark">the study.</em>
                  </>
                }
                description="A short overview of the published work and the three ideas at its centre."
              />
            </Reveal>

            <Reveal delay={120}>
              <TiltCard max={4} className="rounded-[2rem] border border-line bg-cream p-7 shadow-card sm:p-9">
                <Quote className="h-8 w-8 text-copper" strokeWidth={1.6} aria-hidden="true" />
                <p className="mt-5 font-display text-[1.55rem] font-medium leading-[1.5] tracking-[-0.015em] text-ink sm:text-[1.85rem]">
                  {publication.summary}
                </p>

                <div className="mt-8 grid gap-4 border-t border-line pt-7 sm:grid-cols-3">
                  {publication.focus.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-2xl border border-line/70 bg-paper/75 p-4 transition duration-300 hover:-translate-y-0.5 hover:border-copper/30 hover:bg-paper"
                    >
                      <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-copper-dark">
                        {item.label}
                      </p>
                      <p className="mt-2 font-display text-[1.2rem] font-medium leading-snug text-ink">
                        {item.value}
                      </p>
                    </div>
                  ))}
                </div>
              </TiltCard>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ── Research interests ──────────────────────────────────────────── */}
      <section className="relative overflow-hidden py-16 sm:py-20 lg:py-24">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="aura-drift absolute -right-28 top-14 h-96 w-96 rounded-full bg-mist/75 blur-3xl" />
          <div className="float-soft-delayed absolute -left-24 bottom-10 h-80 w-80 rounded-full bg-sand/65 blur-3xl" />
        </div>
        <FloatingParticles tone="light" count={10} />

        <Container className="relative z-10">
          <Reveal>
            <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
              <SectionHeading
                eyebrow="Research interests"
                title={
                  <>
                    Seven areas shaping my <em className="font-medium italic text-copper-dark">next chapter.</em>
                  </>
                }
                description="Interests I want to deepen through graduate research, especially where materials, water and sustainability meet."
              />
              <span className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-ink/10 bg-cream px-4 py-2.5 text-xs font-extrabold uppercase tracking-[0.14em] text-ink/55 lg:self-auto">
                <span className="h-1.5 w-1.5 rounded-full bg-copper" aria-hidden="true" />
                07 focus areas
              </span>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:gap-5">
            {researchInterests.map((interest, index) => {
              const wide = index === researchInterests.length - 1;

              if (wide) {
                return (
                  <Reveal key={interest.id} delay={70} className="h-full sm:col-span-2 lg:col-span-12">
                    <TiltCard
                      as="article"
                      max={4}
                      className="group relative flex h-full flex-col gap-5 overflow-hidden rounded-[1.75rem] border border-line bg-cream p-6 shadow-card transition duration-300 hover:border-copper/30 hover:shadow-soft sm:p-7 lg:flex-row lg:items-center lg:gap-7 lg:p-8"
                    >
                      <div
                        className="aura-drift pointer-events-none absolute -right-10 -top-12 h-44 w-44 rounded-full bg-mist/80 blur-2xl"
                        aria-hidden="true"
                      />
                      <span className="relative grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-sage/10 text-sage transition duration-500 group-hover:-rotate-6 group-hover:bg-ink group-hover:text-copper-light">
                        <Icon name={interest.icon} className="h-5 w-5" strokeWidth={1.8} />
                      </span>
                      <div className="relative lg:flex-1">
                        <h3 className="font-display text-[1.5rem] font-medium leading-[1.25] tracking-[-0.015em] text-ink lg:text-[1.7rem]">
                          {interest.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-6 text-ink/60 sm:text-[15px]">{interest.blurb}</p>
                      </div>
                    </TiltCard>
                  </Reveal>
                );
              }

              return (
                <Reveal key={interest.id} delay={(index % 2) * 80} className="h-full lg:col-span-6">
                  <TiltCard
                    as="article"
                    max={4}
                    className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-line bg-cream p-6 shadow-card transition duration-300 hover:border-copper/30 hover:shadow-soft sm:p-7"
                  >
                    <div
                      className="pointer-events-none absolute -right-12 -top-14 h-44 w-44 rounded-full bg-mist/70 blur-2xl transition-opacity duration-300 group-hover:opacity-100 lg:opacity-0"
                      aria-hidden="true"
                    />
                    <span className="relative grid h-12 w-12 place-items-center rounded-2xl bg-sage/10 text-sage transition duration-500 group-hover:-rotate-6 group-hover:bg-ink group-hover:text-copper-light">
                      <Icon name={interest.icon} className="h-5 w-5" strokeWidth={1.8} />
                    </span>
                    <h3 className="relative mt-7 font-display text-[1.5rem] font-medium leading-[1.25] tracking-[-0.015em] text-ink">
                      {interest.title}
                    </h3>
                    <p className="relative mt-3 text-sm leading-6 text-ink/60 sm:text-[15px]">{interest.blurb}</p>
                  </TiltCard>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>
    </>
  );
}
