import {
  Atom,
  CalendarDays,
  Check,
  Compass,
  GraduationCap,
  Languages,
  Mail,
  MapPin,
  Quote,
  Sparkles,
} from 'lucide-react';
import Container from '../components/ui/Container';
import SectionHeading from '../components/ui/SectionHeading';
import Reveal from '../components/ui/Reveal';
import TiltCard from '../components/ui/TiltCard';
import PageIntro from '../components/ui/PageIntro';
import GpaGauge from '../components/ui/GpaGauge';
import FloatingParticles from '../components/visuals/FloatingParticles';
import { education, profile } from '../data/portfolio';

const profileInterestTags = [
  'Nanomaterials',
  'Environmental chemistry',
  'Wastewater treatment',
  'Analytical chemistry',
  'Sustainable textile processing',
];

export default function About() {
  return (
    <>
      <PageIntro
        eyebrow="About"
        code="About"
        icon="user-round"
        title={
          <>
            A chemist shaped by <em className="font-medium italic text-copper-dark">curiosity</em> and precision.
          </>
        }
        description="Get to know the background, education and direction behind the research — and what I hope to explore next."
      />

      {/* ── Professional profile ────────────────────────────────────────── */}
      <section className="relative overflow-hidden py-16 sm:py-20 lg:py-24">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="aura-drift absolute -right-28 top-12 h-96 w-96 rounded-full bg-mist/75 blur-3xl" />
          <div className="float-soft-delayed absolute -left-24 bottom-8 h-80 w-80 rounded-full bg-sand/65 blur-3xl" />
        </div>
        <FloatingParticles tone="light" count={9} />

        <Container className="relative z-10">
          <div className="grid gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:gap-14 xl:gap-20">
            <Reveal>
              <SectionHeading eyebrow="Professional profile" title="Science with a practical lens." />

              <p className="mt-7 font-display text-[1.5rem] font-medium leading-[1.5] tracking-[-0.015em] text-ink sm:text-[1.7rem]">
                {profile.professionalProfile}
              </p>
              <p className="mt-6 text-[15px] leading-8 text-ink/65 sm:text-base">{profile.profileSupport}</p>

              <div className="mt-8">
                <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-ink/45">
                  Research interests
                </p>
                <div className="mt-3.5 flex flex-wrap gap-2.5">
                  {profileInterestTags.map((tag, index) => (
                    <span
                      key={tag}
                      className="rounded-full border border-line bg-cream px-4 py-2 text-[13px] font-bold text-ink/70 transition duration-300 hover:-translate-y-0.5 hover:border-copper/35 hover:text-ink"
                      style={{ transitionDelay: `${(index % 5) * 20}ms` }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={120} className="h-full">
              <TiltCard
                as="aside"
                max={4}
                className="relative h-full overflow-hidden rounded-[2rem] bg-ink p-7 text-cream shadow-lift sm:p-8"
              >
                <div
                  className="aura-drift pointer-events-none absolute -right-20 -top-24 h-56 w-56 rounded-full bg-copper/25 blur-3xl"
                  aria-hidden="true"
                />
                <div
                  className="aura-drift-slow pointer-events-none absolute -bottom-20 -left-16 h-56 w-56 rounded-full bg-sage/20 blur-3xl"
                  aria-hidden="true"
                />
                <FloatingParticles tone="dark" count={6} />

                <div className="relative flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-copper-light">
                      At a glance
                    </p>
                    <h2 className="mt-2 font-display text-[2rem] font-medium leading-tight tracking-[-0.025em]">
                      {profile.name}
                    </h2>
                    <p className="mt-2 text-sm leading-6 text-cream/60">{profile.shortTitle}</p>
                  </div>
                  <span className="relative grid h-14 w-14 shrink-0 place-items-center" aria-hidden="true">
                    <svg viewBox="0 0 64 64" className="absolute inset-0 h-full w-full" fill="none" aria-hidden="true">
                      <g className="orbit-ring" style={{ '--orbit-duration': '16s' }}>
                        <ellipse cx="32" cy="32" rx="27" ry="10.5" stroke="#f0b38b" strokeOpacity="0.6" strokeWidth="1.2" />
                        <circle cx="59" cy="32" r="2.4" fill="#f0b38b" />
                      </g>
                      <g className="orbit-ring orbit-ring-rev" style={{ '--orbit-duration': '22s' }}>
                        <ellipse
                          cx="32"
                          cy="32"
                          rx="27"
                          ry="10.5"
                          transform="rotate(60 32 32)"
                          stroke="#69bdb2"
                          strokeOpacity="0.65"
                          strokeWidth="1.2"
                        />
                        <circle cx="59" cy="32" r="2.2" fill="#69bdb2" transform="rotate(60 32 32)" />
                      </g>
                      <g className="orbit-ring" style={{ '--orbit-duration': '28s' }}>
                        <ellipse
                          cx="32"
                          cy="32"
                          rx="27"
                          ry="10.5"
                          transform="rotate(120 32 32)"
                          stroke="#f0b38b"
                          strokeOpacity="0.4"
                          strokeWidth="1.2"
                        />
                        <circle cx="59" cy="32" r="2" fill="#f0b38b" transform="rotate(120 32 32)" />
                      </g>
                    </svg>
                    <span className="float-soft relative grid h-9 w-9 place-items-center rounded-full bg-copper/25 text-copper-light ring-1 ring-copper-light/30">
                      <Atom className="h-5 w-5" strokeWidth={1.8} />
                    </span>
                  </span>
                </div>

                <dl className="relative mt-7 space-y-5 border-t border-cream/10 pt-6">
                  <div className="flex gap-4">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-cream/[0.06] text-copper-light">
                      <MapPin className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                    </span>
                    <div>
                      <dt className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-cream/40">
                        Location
                      </dt>
                      <dd className="mt-1 text-sm font-semibold text-cream/85">{profile.location}</dd>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-cream/[0.06] text-copper-light">
                      <Mail className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <dt className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-cream/40">
                        Email
                      </dt>
                      <dd className="mt-1 text-sm font-semibold">
                        <a
                          href={`mailto:${profile.email}`}
                          className="break-all rounded-sm text-cream/85 transition-colors hover:text-copper-light"
                        >
                          {profile.email}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-cream/[0.06] text-copper-light">
                      <Languages className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                    </span>
                    <div>
                      <dt className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-cream/40">
                        Languages
                      </dt>
                      <dd className="mt-1 text-sm font-semibold leading-6 text-cream/85">
                        {profile.languages.map((language) => `${language.name} (${language.level})`).join(' · ')}
                      </dd>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-cream/[0.06] text-copper-light">
                      <Sparkles className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                    </span>
                    <div>
                      <dt className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-cream/40">
                        Availability
                      </dt>
                      <dd className="mt-1 text-sm font-semibold text-cream/85">{profile.availability}</dd>
                    </div>
                  </div>
                </dl>
              </TiltCard>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ── Education ───────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden border-y border-line/70 bg-sand/35 py-16 sm:py-20 lg:py-24">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="aura-drift-slow absolute -left-24 top-10 h-80 w-80 rounded-full bg-mist/70 blur-3xl" />
          <div className="float-soft absolute -right-16 bottom-8 h-72 w-72 rounded-full bg-copper/10 blur-3xl" />
        </div>
        <FloatingParticles tone="light" count={8} />

        <Container className="relative z-10">
          <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-14">
            <Reveal>
              <SectionHeading
                eyebrow="Education"
                title={
                  <>
                    A rigorous foundation in <em className="font-medium italic text-copper-dark">chemistry.</em>
                  </>
                }
                description="My undergraduate degree combined core chemistry with specialised analytical coursework."
              />
            </Reveal>

            <Reveal delay={120}>
              <TiltCard
                as="article"
                max={4}
                className="rounded-[2rem] border border-line bg-cream p-6 shadow-soft sm:p-9"
              >
                <div className="flex flex-col gap-7 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-4 sm:gap-5">
                    <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-ink text-copper-light shadow-card">
                      <GraduationCap className="h-6 w-6" strokeWidth={1.8} aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-copper-dark">
                        Bachelor of Science
                      </p>
                      <h3 className="mt-2 font-display text-[2rem] font-semibold leading-none tracking-[-0.03em] text-ink sm:text-[2.35rem]">
                        {education.degree}
                      </h3>
                      <p className="mt-3 text-[15px] font-bold text-ink/75">
                        {education.institution}, {education.location}
                      </p>
                      <p className="mt-2 inline-flex items-start gap-2 text-sm font-semibold text-ink/50">
                        <CalendarDays className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                        {education.period}
                      </p>
                    </div>
                  </div>

                  <div className="self-start sm:self-center">
                    <GpaGauge value={education.cgpaValue} max={education.cgpaMax} />
                  </div>
                </div>

                <div className="mt-8 grid gap-7 border-t border-line pt-8 lg:grid-cols-[0.3fr_0.7fr] lg:gap-10">
                  <div>
                    <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-ink/45">Major</p>
                    <p className="mt-2.5 font-display text-[1.65rem] font-medium leading-tight text-ink">
                      {education.major}
                    </p>
                    <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-sage/10 px-3.5 py-2 text-xs font-extrabold text-sage">
                      <Check className="h-3.5 w-3.5" strokeWidth={2.4} aria-hidden="true" />
                      CGPA {education.cgpa}
                    </div>
                  </div>

                  <div>
                    <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-ink/45">
                      Relevant coursework
                    </p>
                    <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                      {education.coursework.map((course, index) => (
                        <li
                          key={course}
                          className={`flex items-center gap-3 rounded-2xl border border-line/80 bg-paper/70 px-4 py-3 text-sm font-bold leading-5 text-ink/75 transition duration-300 hover:-translate-y-0.5 hover:border-sage/35 hover:bg-paper ${
                            index === education.coursework.length - 1 ? 'sm:col-span-2' : ''
                          }`}
                        >
                          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-copper" aria-hidden="true" />
                          {course}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </TiltCard>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ── Career objective + future goals ─────────────────────────────── */}
      <section className="relative overflow-hidden py-16 sm:py-20 lg:py-24">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="aura-drift absolute -right-24 top-8 h-80 w-80 rounded-full bg-mist/75 blur-3xl" />
          <div className="float-soft-delayed absolute -left-20 bottom-6 h-72 w-72 rounded-full bg-sand/65 blur-3xl" />
        </div>
        <FloatingParticles tone="light" count={8} />

        <Container className="relative z-10">
          <Reveal>
            <SectionHeading
              eyebrow="Career objective"
              title={
                <>
                  Where research and <em className="font-medium italic text-copper-dark">purpose</em> meet.
                </>
              }
              description="A clear direction for graduate study, research and long-term contribution."
            />
          </Reveal>

          <Reveal delay={100}>
            <TiltCard
              max={3}
              className="relative mt-10 overflow-hidden rounded-[2.25rem] bg-ink px-6 py-9 text-cream shadow-lift sm:rounded-[2.5rem] sm:px-10 sm:py-11 lg:px-12 lg:py-12"
            >
              <div
                className="aura-drift pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-copper/20 blur-3xl"
                aria-hidden="true"
              />
              <div
                className="aura-drift-slow pointer-events-none absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-sage/20 blur-3xl"
                aria-hidden="true"
              />
              <FloatingParticles tone="dark" count={8} />

              <div className="relative grid gap-9 lg:grid-cols-[1.12fr_0.88fr] lg:gap-12">
                <div>
                  <Quote className="h-9 w-9 text-copper-light/70" strokeWidth={1.6} aria-hidden="true" />
                  <p className="mt-5 font-display text-[1.5rem] font-medium leading-[1.48] tracking-[-0.015em] text-cream sm:text-[1.8rem]">
                    {profile.careerObjective}
                  </p>

                  <div className="mt-8">
                    <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-cream/40">
                      Target fields
                    </p>
                    <div className="mt-3.5 flex flex-wrap gap-2">
                      {profile.targetFields.map((field) => (
                        <span
                          key={field}
                          className="rounded-full border border-cream/10 bg-cream/[0.05] px-3.5 py-2 text-xs font-bold text-cream/80 transition duration-300 hover:-translate-y-0.5 hover:border-copper-light/35 hover:text-cream"
                        >
                          {field}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-7 rounded-[1.75rem] border border-cream/10 bg-cream/[0.055] p-6 sm:p-7">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-copper/20 text-copper-light">
                        <Compass className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
                      </span>
                      <h3 className="font-display text-2xl font-medium tracking-[-0.02em] text-cream">
                        Future goals
                      </h3>
                    </div>
                    <p className="mt-4 text-[15px] leading-7 text-cream/70">{profile.futureGoals}</p>
                  </div>

                  <div className="border-t border-cream/10 pt-6">
                    <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-cream/40">
                      Driven by
                    </p>
                    <div className="mt-3.5 flex flex-wrap gap-2">
                      {profile.drivers.map((driver) => (
                        <span
                          key={driver}
                          className="rounded-full bg-cream/[0.07] px-3 py-1.5 text-xs font-semibold text-cream/70"
                        >
                          {driver}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </TiltCard>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
