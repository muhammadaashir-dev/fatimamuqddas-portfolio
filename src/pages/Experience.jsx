import { CalendarDays } from 'lucide-react';
import Container from '../components/ui/Container';
import SectionHeading from '../components/ui/SectionHeading';
import Reveal from '../components/ui/Reveal';
import TiltCard from '../components/ui/TiltCard';
import PageIntro from '../components/ui/PageIntro';
import Icon from '../components/ui/Icon';
import ScienceScene from '../components/visuals/ScienceScene';
import ProjectVisual from '../components/visuals/ProjectVisual';
import FloatingParticles from '../components/visuals/FloatingParticles';
import { projects } from '../data/portfolio';

const VISUAL_VARIANTS = ['ester', 'iodine', 'fingerprint', 'soxhlet', 'conductometry'];

export default function Experience() {
  return (
    <>
      <PageIntro
        eyebrow="Experience"
        code="Experience"
        icon="briefcase"
        title={
          <>
            Professional practice, <em className="font-medium italic text-copper-dark">grounded in precision.</em>
          </>
        }
        description="A background shaped by laboratory accuracy, safety and clear documentation."
      />

      {/* ── Projects ────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-header-deep py-16 text-cream sm:py-20 lg:py-24">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(90% 60% at 12% 0%, rgba(17,59,71,0.9) 0%, rgba(11,35,44,0.35) 48%, rgba(7,22,28,0) 75%), radial-gradient(70% 55% at 92% 100%, rgba(105,189,178,0.16) 0%, rgba(7,22,28,0) 70%)',
          }}
          aria-hidden="true"
        />
        <ScienceScene tone="dark" opacity={0.5} />
        <div
          className="aura-drift pointer-events-none absolute -left-24 top-24 h-80 w-80 rounded-full bg-sage/20 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="aura-drift-slow pointer-events-none absolute -right-24 bottom-10 h-96 w-96 rounded-full bg-copper/15 blur-3xl"
          aria-hidden="true"
        />
        <FloatingParticles tone="dark" count={12} />

        <Container className="relative z-10">
          <Reveal>
            <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
              <SectionHeading
                light
                eyebrow="Projects"
                title={
                  <>
                    Five investigations <em className="font-medium italic text-copper-light">from the bench.</em>
                  </>
                }
                description="Hands-on BSc Chemistry projects spanning oil analysis, fingerprint detection, extraction and electrochemical measurement."
              />

              <div className="inline-flex w-fit shrink-0 items-center gap-3.5 rounded-2xl border border-cream/12 bg-cream/[0.05] px-4 py-3 shadow-[0_20px_45px_-32px_rgba(0,0,0,0.9)] backdrop-blur-sm">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-copper/20 text-copper-light">
                  <CalendarDays className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />
                </span>
                <span className="flex flex-col">
                  <span className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-cream/45">
                    Project date
                  </span>
                  <span className="mt-1 whitespace-nowrap text-[13px] font-extrabold tracking-[-0.005em] text-cream">
                    {projects.date}
                  </span>
                </span>
              </div>
            </div>
          </Reveal>

          <div className="mt-11 flex flex-col gap-5 sm:mt-12 sm:gap-6 lg:gap-7">
            {projects.items.map((project, index) => {
              const flip = index % 2 === 1;

              return (
                <Reveal key={project.id} delay={(index % 2) * 70}>
                  <TiltCard
                    as="article"
                    max={4}
                    className="project-card group relative overflow-hidden rounded-[2rem] border border-cream/10 bg-cream/[0.04] p-4 shadow-[0_36px_75px_-44px_rgba(0,0,0,0.85)] backdrop-blur-[2px] transition-colors duration-500 hover:border-mint/30 hover:bg-cream/[0.065] sm:rounded-[2.25rem] sm:p-6"
                  >
                    <span
                      className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-cream/15 to-transparent transition-colors duration-500 group-hover:via-mint/55"
                      aria-hidden="true"
                    />
                    <span
                      className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-mint/10 opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-100"
                      aria-hidden="true"
                    />
                    <span
                      className="pointer-events-none absolute -bottom-24 -left-20 h-56 w-56 rounded-full bg-copper/10 opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-100"
                      aria-hidden="true"
                    />

                    <div className="relative grid items-center gap-6 lg:grid-cols-12 lg:gap-10">
                      <div className={`lg:col-span-5 ${flip ? 'lg:order-2' : ''}`}>
                        <div className="transition-transform duration-700 ease-out group-hover:scale-[1.02]">
                          <ProjectVisual variant={VISUAL_VARIANTS[index]} />
                        </div>
                      </div>

                      <div
                        className={`px-1.5 pb-2 sm:px-2 lg:col-span-7 lg:py-4 ${
                          flip ? 'lg:order-1 lg:pl-4 lg:pr-2' : 'lg:pl-2 lg:pr-6'
                        }`}
                      >
                        <div className="flex items-center gap-4">
                          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-copper/15 text-copper-light ring-1 ring-copper-light/15 transition duration-500 group-hover:-rotate-6 group-hover:bg-copper/25">
                            <Icon name={project.icon} className="h-5 w-5" strokeWidth={1.8} />
                          </span>
                          <span
                            className="h-px flex-1 bg-gradient-to-r from-copper-light/50 via-cream/15 to-transparent"
                            aria-hidden="true"
                          />
                        </div>

                        <p className="mt-6 text-[10px] font-extrabold uppercase tracking-[0.24em] text-copper-light/80">
                          Project {index + 1}
                        </p>
                        <h3 className="mt-2.5 font-display text-[1.65rem] font-medium leading-[1.18] tracking-[-0.02em] text-cream sm:text-[2rem] lg:text-[2.05rem]">
                          {project.title}
                        </h3>

                        {project.items ? (
                          <ul
                            className="mt-5 flex flex-wrap gap-2"
                            aria-label={`${project.title} — experiments`}
                          >
                            {project.items.map((item) => (
                              <li
                                key={item}
                                className="inline-flex items-center gap-2 rounded-full border border-cream/12 bg-cream/[0.055] px-3.5 py-2 text-xs font-bold text-cream/80 transition duration-300 hover:-translate-y-0.5 hover:border-copper-light/40 hover:bg-cream/[0.09] hover:text-cream"
                              >
                                <span className="h-1.5 w-1.5 rounded-full bg-copper-light" aria-hidden="true" />
                                {item}
                              </li>
                            ))}
                          </ul>
                        ) : null}
                      </div>
                    </div>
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
