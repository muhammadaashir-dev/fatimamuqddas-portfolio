import { Link } from 'react-router-dom';
import { ChevronRight, Hexagon } from 'lucide-react';
import Container from './Container';
import Icon from './Icon';
import TiltCard from './TiltCard';
import FloatingParticles from '../visuals/FloatingParticles';

export default function PageIntro({ eyebrow, title, description, icon, code = eyebrow }) {
  return (
    <section className="relative overflow-hidden border-b border-line/70 bg-paper/55">
      <FloatingParticles tone="light" count={8} />
      <Container className="relative z-10 pb-14 pt-9 sm:pb-20 sm:pt-12">
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-xs font-semibold tracking-wide text-ink/50">
            <li>
              <Link to="/" className="rounded-sm transition-colors hover:text-copper-dark">
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5 text-ink/30" />
            </li>
            <li aria-current="page" className="text-ink/70">
              {eyebrow}
            </li>
          </ol>
        </nav>

        <div className="mt-9 grid items-end gap-10 lg:grid-cols-[1fr_auto] lg:gap-14">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <span className="flex items-center gap-3 text-[11px] font-extrabold uppercase tracking-[0.22em] text-copper-dark">
                <span className="h-px w-8 bg-copper/65" aria-hidden="true" />
                {eyebrow}
              </span>
            </div>

            <h1 className="mt-5 font-display text-[2.6rem] font-semibold leading-[0.98] tracking-[-0.04em] text-ink min-[380px]:text-5xl sm:text-6xl lg:text-[4.4rem]">
              {title}
            </h1>

            <p className="mt-6 max-w-2xl text-[15px] leading-7 text-ink/65 sm:text-lg sm:leading-8">{description}</p>
          </div>

          <div className="relative hidden w-[196px] shrink-0 lg:block" aria-hidden="true">
            <div className="aura-drift pointer-events-none absolute -inset-8 -z-10 rounded-full bg-mint/25 blur-3xl" />
            <div className="spin-slow absolute -left-8 top-1/2 h-44 w-44 -translate-y-1/2 rounded-full border border-dashed border-copper/35" />
            <div className="spin-slow-rev absolute -right-7 -bottom-7 h-24 w-24 rounded-full border border-dotted border-sage/45" />
            <div className="float-soft absolute -right-4 -top-5 h-16 w-16 rounded-full bg-sand" />
            <div
              className="float-soft-delayed absolute -left-10 top-10 h-3 w-3 rounded-full bg-mint"
              style={{ animationDelay: '1.2s' }}
            />
            <TiltCard
              max={9}
              className="relative flex h-[238px] flex-col justify-between overflow-hidden rounded-[2rem] border border-line bg-cream p-5 shadow-soft"
            >
              <div className="flex items-center justify-between text-[10px] font-extrabold uppercase tracking-[0.2em] text-ink/40">
                <span className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-1.5 w-1.5 rounded-full bg-copper" />
                  <span className="h-1.5 w-1.5 rounded-full bg-mint" />
                  <span className="h-1.5 w-1.5 rounded-full bg-sage/60" />
                </span>
                <Hexagon className="h-3.5 w-3.5 text-ink/30" strokeWidth={2} />
              </div>
              <div className="relative mx-auto grid h-24 w-24 place-items-center rounded-[1.7rem] bg-ink text-copper-light shadow-[0_20px_36px_-18px_rgba(16,43,41,0.8)]">
                <Icon name={icon} className="h-10 w-10" strokeWidth={1.5} />
                <span className="absolute -right-2 -top-2 h-4 w-4 rounded-full border-[3px] border-cream bg-copper" />
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="truncate text-[10px] font-extrabold uppercase tracking-[0.18em] text-ink/50">{code}</span>
                <Hexagon className="h-4 w-4 shrink-0 text-copper" strokeWidth={2} />
              </div>
            </TiltCard>
          </div>
        </div>
      </Container>
    </section>
  );
}
