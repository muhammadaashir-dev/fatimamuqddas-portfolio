import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  GraduationCap,
  Mail,
  MapPin,
} from 'lucide-react';
import Container from '../components/ui/Container';
import Button from '../components/ui/Button';
import SectionHeading from '../components/ui/SectionHeading';
import Reveal from '../components/ui/Reveal';
import TiltCard from '../components/ui/TiltCard';
import Icon from '../components/ui/Icon';
import HeroScienceVisual from '../components/visuals/HeroPortrait';
import ScienceScene from '../components/visuals/ScienceScene';
import FloatingParticles from '../components/visuals/FloatingParticles';
import {
  achievements,
  education,
  profile,
  publication,
  researchInterests,
} from '../data/portfolio';

const featuredInterests = researchInterests.filter((interest) => interest.featured);

export default function Home() {
  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="aura-drift absolute -right-40 -top-32 h-[38rem] w-[38rem] rounded-full bg-mist/85 blur-3xl" />
          <div className="float-soft absolute right-0 top-1/2 h-[30rem] w-[30rem] -translate-y-1/2 rounded-full bg-mint/20 blur-3xl" />
          <div className="aura-drift-slow absolute -left-32 bottom-0 h-[26rem] w-[26rem] rounded-full bg-sand/75 blur-3xl" />
        </div>
        <FloatingParticles tone="light" count={12} />

        <Container className="relative z-10 grid items-center gap-12 pb-14 pt-10 sm:pb-16 sm:pt-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10 lg:pb-20 lg:pt-16 xl:gap-14">
          <div className="relative z-10 max-w-2xl">
            <h1
              className="rise-in font-display text-[4rem] font-semibold leading-[0.88] tracking-[-0.045em] text-ink min-[380px]:text-[4.5rem] sm:text-[5.6rem] lg:text-[5.4rem] xl:text-[6.2rem]"
              style={{ animationDelay: '80ms' }}
            >
              <span className="block">Fatima</span>
              <span className="block pb-1 font-medium italic text-copper-dark">Muqddas</span>
            </h1>

            <p
              className="rise-in mt-7 flex flex-wrap items-center gap-x-2.5 gap-y-2 text-[12px] font-extrabold uppercase tracking-[0.13em] text-ink/70 sm:text-[13px]"
              style={{ animationDelay: '240ms' }}
            >
              <span>Chemistry Graduate</span>
              <span className="text-copper" aria-hidden="true">
                |
              </span>
              <span>Researcher</span>
              <span className="text-copper" aria-hidden="true">
                |
              </span>
              <span>Laboratory Professional</span>
            </p>

            <p
              className="rise-in mt-6 max-w-xl text-[15px] leading-8 text-ink/65 sm:text-[17px]"
              style={{ animationDelay: '320ms' }}
            >
              {profile.heroIntro}
            </p>

            <div
              className="rise-in mt-8 flex flex-col gap-3 min-[420px]:flex-row"
              style={{ animationDelay: '400ms' }}
            >
              <Button to="/research" size="lg" iconRight={ArrowRight}>
                Explore Research
              </Button>
              <Button to="/contact" size="lg" variant="outline" icon={Mail}>
                Contact Me
              </Button>
            </div>

            <div
              className="rise-in mt-8 flex flex-col gap-2.5 text-sm font-semibold text-ink/55 min-[480px]:flex-row min-[480px]:flex-wrap min-[480px]:items-center min-[480px]:gap-x-5"
              style={{ animationDelay: '480ms' }}
            >
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-copper-dark" strokeWidth={2} aria-hidden="true" />
                {profile.location}
              </span>
              <span className="hidden h-4 w-px bg-ink/15 min-[480px]:block" aria-hidden="true" />
              <span className="inline-flex items-center gap-2">
                <GraduationCap className="h-4 w-4 shrink-0 text-copper-dark" strokeWidth={2} aria-hidden="true" />
                BSc Chemistry, University of Okara
              </span>
            </div>
          </div>

          <div className="rise-in relative z-10 w-full lg:justify-self-end" style={{ animationDelay: '260ms' }}>
            <HeroScienceVisual />
          </div>
        </Container>
      </section>

      {/* ── Academic highlights ─────────────────────────────────────────── */}
      <section className="relative overflow-hidden py-16 sm:py-20 lg:py-24">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="aura-drift absolute -right-28 top-10 h-80 w-80 rounded-full bg-mist/70 blur-3xl" />
          <div className="float-soft-delayed absolute -left-24 bottom-6 h-72 w-72 rounded-full bg-sand/60 blur-3xl" />
        </div>
        <FloatingParticles tone="light" count={7} />

        <Container className="relative z-10">
          <Reveal>
            <SectionHeading
              eyebrow="Academic highlights"
              title={
                <>
                  A foundation built on <em className="font-medium italic text-copper-dark">chemistry</em> — and
                  applied with purpose.
                </>
              }
              description="Three milestones that define my journey so far: a rigorous degree, a journal publication and academic recognition."
            />
          </Reveal>

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {/* Education */}
            <Reveal className="h-full">
              <TiltCard
                as="article"
                className="group flex h-full flex-col rounded-[2rem] border border-line bg-cream p-7 shadow-card transition duration-300 hover:border-copper/25 hover:shadow-soft sm:p-8"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-sage/10 text-sage transition duration-500 group-hover:-rotate-6 group-hover:bg-sage group-hover:text-cream">
                    <GraduationCap className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />
                  </span>
                  <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-ink/40">
                    Education
                  </span>
                </div>

                <h3 className="mt-7 font-display text-[1.7rem] font-semibold leading-tight tracking-[-0.02em] text-ink">
                  {education.degree}
                </h3>
                <p className="mt-2 text-sm font-bold text-ink/70">
                  {education.institution}, {education.location}
                </p>

                <dl className="mt-6 space-y-3.5 border-t border-line pt-5 text-sm">
                  <div className="flex items-start justify-between gap-4">
                    <dt className="shrink-0 text-ink/50">Duration</dt>
                    <dd className="text-right font-bold text-ink/80">{education.period}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-ink/50">CGPA</dt>
                    <dd className="font-bold text-ink">{education.cgpa}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-ink/50">Major</dt>
                    <dd className="text-right font-bold text-ink/80">{education.major}</dd>
                  </div>
                </dl>

                <Link
                  to="/about"
                  className="mt-auto inline-flex items-center gap-2 self-start pt-7 text-sm font-extrabold text-copper-dark transition-colors hover:text-ink"
                >
                  Explore education
                  <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
                </Link>
              </TiltCard>
            </Reveal>

            {/* Publication */}
            <Reveal className="h-full" delay={90}>
              <TiltCard
                as="article"
                className="group relative flex h-full flex-col overflow-hidden rounded-[2rem] bg-ink p-7 text-cream shadow-lift transition duration-300 sm:p-8"
              >
                <div
                  className="aura-drift pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full bg-copper/20 blur-2xl"
                  aria-hidden="true"
                />
                <div
                  className="aura-drift-slow pointer-events-none absolute -bottom-20 -left-16 h-48 w-48 rounded-full bg-sage/20 blur-2xl"
                  aria-hidden="true"
                />

                <div className="relative flex items-center justify-between gap-3">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-copper/20 text-copper-light transition duration-500 group-hover:-rotate-6 group-hover:bg-copper/35">
                    <BookOpen className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />
                  </span>
                  <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-copper-light/80">
                    Publication · {publication.year}
                  </span>
                </div>

                <h3 className="relative mt-7 font-display text-[1.45rem] font-medium leading-[1.3] tracking-[-0.015em] text-cream">
                  {publication.title}
                </h3>
                <p className="relative mt-4 text-sm leading-6 text-cream/60">
                  {publication.journal} · Volume {publication.volume}, Issue {publication.issue}
                </p>

                <div className="relative mt-6 border-t border-cream/10 pt-5">
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-cream/40">DOI</p>
                  <a
                    href={publication.doiUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-flex items-start gap-2 rounded-sm text-[13px] font-bold text-copper-light transition-colors hover:text-cream"
                  >
                    <span className="break-all">{publication.doi}</span>
                    <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={2.2} aria-hidden="true" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </div>

                <Link
                  to="/research"
                  className="relative mt-auto inline-flex items-center gap-2 self-start pt-7 text-sm font-extrabold text-cream transition-colors hover:text-copper-light"
                >
                  Explore the research
                  <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
                </Link>
              </TiltCard>
            </Reveal>

            {/* Achievements */}
            <Reveal className="h-full" delay={180}>
              <TiltCard
                as="article"
                className="group flex h-full flex-col rounded-[2rem] border border-line bg-cream p-7 shadow-card transition duration-300 hover:border-copper/25 hover:shadow-soft sm:p-8"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-copper/10 text-copper-dark transition duration-500 group-hover:-rotate-6 group-hover:bg-copper group-hover:text-cream">
                    <Award className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />
                  </span>
                  <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-ink/40">
                    Recognition
                  </span>
                </div>

                <p className="mt-7 text-[10px] font-extrabold uppercase tracking-[0.18em] text-copper-dark">
                  Scholarships &amp; achievements
                </p>
                <h3 className="mt-2.5 font-display text-[1.65rem] font-semibold leading-[1.15] tracking-[-0.02em] text-ink">
                  Recognised for academic merit.
                </h3>

                <ul className="mt-6 space-y-2.5 border-t border-line pt-5 text-sm leading-6 text-ink/65">
                  {achievements.map((item) => (
                    <li key={item.title} className="flex gap-2.5">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-copper" aria-hidden="true" />
                      <span>{item.title}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  to="/skills"
                  className="mt-auto inline-flex items-center gap-2 self-start pt-7 text-sm font-extrabold text-copper-dark transition-colors hover:text-ink"
                >
                  View achievements
                  <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
                </Link>
              </TiltCard>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ── Research interests preview ──────────────────────────────────── */}
      <section className="relative overflow-hidden bg-ink py-16 text-cream sm:py-20 lg:py-24">
        <ScienceScene tone="dark" opacity={0.56} />
        <div
          className="aura-drift pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-sage/20 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="aura-drift-slow pointer-events-none absolute -right-28 top-6 h-96 w-96 rounded-full bg-copper/15 blur-3xl"
          aria-hidden="true"
        />
        <FloatingParticles tone="dark" count={10} />

        <Container className="relative z-10">
          <Reveal>
            <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
              <SectionHeading
                light
                eyebrow="Research interests"
                title={
                  <>
                    Questions I want to <em className="font-medium italic text-copper-light">help answer.</em>
                  </>
                }
                description="My research curiosity sits where nanomaterials, water quality and sustainable textile processing meet."
              />
              <Button
                to="/research"
                variant="outlineLight"
                iconRight={ArrowRight}
                className="shrink-0 self-start lg:self-auto"
              >
                Explore all interests
              </Button>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {featuredInterests.map((interest, index) => (
              <Reveal key={interest.id} delay={index * 80} className="h-full">
                <TiltCard
                  as="article"
                  className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-cream/10 bg-cream/[0.045] p-6 transition duration-300 hover:border-copper-light/30 hover:bg-cream/[0.075]"
                >
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-copper/20 text-copper-light transition duration-500 group-hover:-rotate-6 group-hover:bg-copper/35">
                    <Icon name={interest.icon} className="h-5 w-5" strokeWidth={1.8} />
                  </span>
                  <h3 className="mt-7 font-display text-[1.4rem] font-medium leading-[1.2] tracking-[-0.015em] text-cream">
                    {interest.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-cream/60">{interest.blurb}</p>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
