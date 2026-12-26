import { Languages } from 'lucide-react';
import Container from '../components/ui/Container';
import SectionHeading from '../components/ui/SectionHeading';
import Reveal from '../components/ui/Reveal';
import TiltCard from '../components/ui/TiltCard';
import PageIntro from '../components/ui/PageIntro';
import Icon from '../components/ui/Icon';
import FloatingParticles from '../components/visuals/FloatingParticles';
import SignalBars from '../components/visuals/SignalBars';
import {
  achievements,
  activities,
  professionalSkills,
  profile,
  technicalSkills,
} from '../data/portfolio';

const activity = activities[0];

export default function Skills() {
  return (
    <>
      <PageIntro
        eyebrow="Skills & Achievements"
        code="Skills"
        icon="award"
        title={
          <>
            Capabilities that turn ideas into <em className="font-medium italic text-copper-dark">results.</em>
          </>
        }
        description="A practical mix of laboratory technique, research habits and professional skills — recognised through scholarships and academic achievements."
      />

      {/* ── Technical skills ────────────────────────────────────────────── */}
      <section className="relative overflow-hidden py-16 sm:py-20 lg:py-24">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="aura-drift absolute -right-24 top-8 h-96 w-96 rounded-full bg-mist/80 blur-3xl" />
          <div className="float-soft-delayed absolute -left-20 bottom-0 h-72 w-72 rounded-full bg-sand/70 blur-3xl" />
        </div>
        <FloatingParticles tone="light" count={9} />

        <Container className="relative z-10">
          <Reveal>
            <SectionHeading
              eyebrow="Technical skills"
              title={
                <>
                  Tools and techniques I <em className="font-medium italic text-copper-dark">work with.</em>
                </>
              }
              description="From analytical instruments and bench techniques to documentation and design software."
            />
          </Reveal>

          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            {technicalSkills.map((group, groupIndex) => {
              const isDark = group.theme === 'dark';

              return (
                <Reveal key={group.id} delay={groupIndex * 90} className="h-full">
                  <TiltCard
                    as="article"
                    max={4}
                    className={`relative flex h-full flex-col overflow-hidden rounded-[2rem] p-6 sm:p-8 lg:p-9 ${
                      isDark ? 'bg-ink text-cream shadow-lift' : 'border border-line bg-cream shadow-card'
                    }`}
                  >
                    <div
                      className={`pointer-events-none absolute -right-20 -top-24 h-56 w-56 rounded-full blur-3xl ${
                        isDark ? 'bg-copper/20' : 'bg-mist/80'
                      }`}
                      aria-hidden="true"
                    />

                    <div className="relative flex items-center gap-3.5">
                      <span
                        className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl ${
                          isDark ? 'bg-copper/20 text-copper-light' : 'bg-sage/10 text-sage'
                        }`}
                      >
                        <Icon name={group.icon} className="h-5 w-5" strokeWidth={1.8} />
                      </span>
                      <div>
                        <p
                          className={`text-[10px] font-extrabold uppercase tracking-[0.2em] ${
                            isDark ? 'text-copper-light/80' : 'text-copper-dark'
                          }`}
                        >
                          {group.countLabel}
                        </p>
                        <h3
                          className={`mt-1 font-display text-[1.6rem] font-medium leading-tight tracking-[-0.02em] ${
                            isDark ? 'text-cream' : 'text-ink'
                          }`}
                        >
                          {group.group}
                        </h3>
                      </div>
                      <SignalBars
                        className={`ml-auto hidden shrink-0 sm:inline-flex ${
                          isDark ? 'text-copper-light/80' : 'text-sage/70'
                        }`}
                      />
                    </div>

                    <ul className="relative mt-8 grid gap-3 sm:grid-cols-2">
                      {group.items.map((item, index) => (
                        <li
                          key={item.name}
                          className={`group/chip flex items-center gap-3 rounded-2xl px-4 py-3.5 text-sm font-bold leading-5 transition duration-300 hover:-translate-y-0.5 ${
                            isDark
                              ? 'border border-cream/10 bg-cream/[0.045] text-cream/85 hover:border-copper-light/35 hover:bg-cream/[0.075]'
                              : 'border border-line/80 bg-paper/70 text-ink/75 hover:border-sage/35 hover:bg-paper hover:text-ink'
                          } ${index === group.items.length - 1 ? 'sm:col-span-2' : ''}`}
                        >
                          <span
                            className={`grid h-8 w-8 shrink-0 place-items-center rounded-xl transition duration-300 group-hover/chip:scale-110 ${
                              isDark ? 'bg-cream/[0.07] text-copper-light' : 'bg-ink/[0.055] text-sage'
                            }`}
                          >
                            <Icon name={item.icon} className="h-4 w-4" strokeWidth={1.9} />
                          </span>
                          {item.name}
                        </li>
                      ))}
                    </ul>
                  </TiltCard>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* ── Professional skills ─────────────────────────────────────────── */}
      <section className="relative overflow-hidden border-y border-line/70 bg-sand/35 py-16 sm:py-20 lg:py-24">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="aura-drift-slow absolute -left-24 top-10 h-80 w-80 rounded-full bg-mist/70 blur-3xl" />
          <div className="float-soft pointer-events-none absolute right-10 top-10 h-40 w-40 rounded-full bg-copper/10 blur-2xl" />
        </div>
        <Container className="relative z-10">
          <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
            <Reveal>
              <SectionHeading
                eyebrow="Professional skills"
                title={
                  <>
                    How I work with <em className="font-medium italic text-copper-dark">people and problems.</em>
                  </>
                }
                description="Capabilities developed through research, teaching, laboratory work and quality inspection."
              />
            </Reveal>

            <ul className="grid border-t border-ink/10 sm:grid-cols-2 sm:gap-x-8">
              {professionalSkills.map((skill, index) => (
                <Reveal
                  as="li"
                  key={skill.name}
                  delay={(index % 4) * 65}
                  className="group relative flex items-center gap-4 overflow-hidden border-b border-ink/10 py-5 pl-1 pr-2 transition-colors duration-300 hover:border-copper/30"
                >
                  <span
                    className="pointer-events-none absolute inset-y-1 left-0 right-0 -z-10 rounded-2xl bg-cream/70 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    aria-hidden="true"
                  />
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-cream text-sage shadow-sm ring-1 ring-line/70 transition duration-500 group-hover:-rotate-6 group-hover:bg-sage group-hover:text-cream group-hover:ring-sage/40">
                    <Icon name={skill.icon} className="h-5 w-5" strokeWidth={1.8} />
                  </span>
                  <h3 className="text-[15px] font-extrabold leading-snug text-ink transition-transform duration-300 group-hover:translate-x-1">
                    {skill.name}
                  </h3>
                </Reveal>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* ── Scholarships, activities, languages ─────────────────────────── */}
      <section className="relative overflow-hidden py-16 sm:py-20 lg:py-24">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="aura-drift absolute -right-28 top-16 h-96 w-96 rounded-full bg-mist/75 blur-3xl" />
          <div className="float-soft-delayed absolute -left-24 bottom-10 h-80 w-80 rounded-full bg-sand/70 blur-3xl" />
        </div>
        <FloatingParticles tone="light" count={8} />

        <Container className="relative z-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-7">
              <Reveal>
                <SectionHeading
                  eyebrow="Scholarships & achievements"
                  title={
                    <>
                      Recognised along <em className="font-medium italic text-copper-dark">the way.</em>
                    </>
                  }
                  description="Scholarships and recognitions received during my academic journey."
                />
              </Reveal>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {achievements.map((item, index) => (
                  <Reveal key={item.title} delay={(index % 2) * 80} className="h-full">
                    <TiltCard
                      as="article"
                      max={4}
                      className="shine-hover group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-line bg-cream p-6 shadow-card transition duration-300 hover:border-copper/25 hover:shadow-soft"
                    >
                      <span
                        className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-copper/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                        aria-hidden="true"
                      />
                      <div className="relative flex items-center justify-between gap-3">
                        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-copper/10 text-copper-dark transition duration-500 group-hover:-rotate-6 group-hover:scale-105 group-hover:bg-copper group-hover:text-cream">
                          <Icon name={item.icon} className="h-5 w-5" strokeWidth={1.8} />
                        </span>
                        <span className="rounded-full border border-line bg-paper/70 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.13em] text-ink/45">
                          {item.type}
                        </span>
                      </div>
                      <h3 className="relative mt-7 font-display text-[1.45rem] font-medium leading-[1.25] tracking-[-0.015em] text-ink">
                        {item.title}
                      </h3>
                    </TiltCard>
                  </Reveal>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-5 lg:col-span-5">
              <Reveal delay={100} className="h-full">
                <TiltCard
                  as="article"
                  max={4}
                  className="relative h-full overflow-hidden rounded-[2rem] border border-line bg-mist/70 p-7 sm:p-8"
                >
                  <div
                    className="aura-drift pointer-events-none absolute -bottom-16 -left-12 h-52 w-52 rounded-full bg-sage/20 blur-3xl"
                    aria-hidden="true"
                  />
                  <div
                    className="float-soft pointer-events-none absolute -right-6 -top-8 h-36 w-36 rounded-full border border-sage/20"
                    aria-hidden="true"
                  />
                  <div className="relative flex items-start justify-between gap-4">
                    <div>
                      <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-sage">Activity</p>
                      <h3 className="mt-3 font-display text-[1.75rem] font-semibold leading-tight tracking-[-0.02em] text-ink">
                        {activity.title}
                      </h3>
                      <p className="mt-2.5 inline-flex items-center gap-2 text-sm font-bold text-ink/65">
                        <span className="status-dot h-1.5 w-1.5 rounded-full bg-sage" aria-hidden="true" />
                        {activity.organization}
                      </p>
                    </div>
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-cream text-sage shadow-sm transition duration-500 hover:-rotate-6">
                      <Icon name={activity.icon} className="h-5 w-5" strokeWidth={1.8} />
                    </span>
                  </div>
                </TiltCard>
              </Reveal>

              <Reveal delay={180} className="h-full">
                <TiltCard
                  as="article"
                  max={4}
                  className="relative h-full overflow-hidden rounded-[2rem] bg-ink p-7 text-cream shadow-lift sm:p-8"
                >
                  <div
                    className="aura-drift pointer-events-none absolute -right-16 -top-20 h-48 w-48 rounded-full bg-copper/20 blur-3xl"
                    aria-hidden="true"
                  />
                  <div
                    className="aura-drift-slow pointer-events-none absolute -bottom-20 -left-16 h-56 w-56 rounded-full bg-sage/20 blur-3xl"
                    aria-hidden="true"
                  />

                  <div className="relative flex items-center justify-between gap-3">
                    <h3 className="font-display text-[1.75rem] font-medium tracking-[-0.02em] text-cream">
                      Languages
                    </h3>
                    <span className="grid h-11 w-11 place-items-center rounded-2xl bg-copper/20 text-copper-light transition duration-500 hover:-rotate-6">
                      <Languages className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
                    </span>
                  </div>

                  <ul className="relative mt-5 divide-y divide-cream/10 border-t border-cream/10">
                    {profile.languages.map((language, index) => (
                      <li
                        key={language.name}
                        className="group/lang flex flex-wrap items-center justify-between gap-3 py-4 transition-transform duration-300 hover:translate-x-1"
                        style={{ transitionDelay: `${index * 30}ms` }}
                      >
                        <span className="flex items-center gap-3.5">
                          <span className="grid h-10 w-10 place-items-center rounded-full border border-copper-light/25 bg-copper/15 font-display text-sm font-medium italic text-copper-light transition duration-500 group-hover/lang:scale-110 group-hover/lang:bg-copper/30">
                            {language.code}
                          </span>
                          <span className="font-display text-[1.35rem] font-medium text-cream">
                            {language.name}
                          </span>
                        </span>
                        <span className="rounded-full border border-cream/10 bg-cream/[0.05] px-3 py-1.5 text-[11px] font-bold text-cream/70 transition-colors duration-300 group-hover/lang:border-copper-light/35 group-hover/lang:text-cream">
                          {language.level}
                        </span>
                      </li>
                    ))}
                  </ul>
                </TiltCard>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
