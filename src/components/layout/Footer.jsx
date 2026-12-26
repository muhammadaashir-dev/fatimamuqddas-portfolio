import { Link, NavLink } from 'react-router-dom';
import Container from '../ui/Container';
import ScienceScene from '../visuals/ScienceScene';
import { navigation, profile } from '../../data/portfolio';

const COMPANY_URL = 'https://www.novaroxdigital.com';

const columns = [
  { title: 'Site', items: navigation.slice(0, 3) },
  { title: 'Work', items: navigation.slice(3) },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-header-soft bg-header-deep text-cream">
      <ScienceScene tone="dark" opacity={0.3} />

      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(80% 130% at 16% 0%, rgba(17,59,71,0.9) 0%, rgba(11,35,44,0.42) 48%, rgba(7,22,28,0) 76%), linear-gradient(180deg, #0b232c 0%, #07161c 72%)',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-copper-light/55 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-24 top-0 h-64 w-64 rounded-full bg-mint/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-20 bottom-[-4rem] h-64 w-64 rounded-full bg-copper/10 blur-3xl"
        aria-hidden="true"
      />

      <Container className="relative z-10">
        {/* ── Brand identity + grouped navigation columns ────────────────── */}
        <div className="grid gap-x-10 gap-y-7 py-7 sm:grid-cols-[1.05fr_1fr] sm:gap-y-8 lg:grid-cols-[1.35fr_1fr] lg:items-start lg:gap-x-16 lg:py-8">
          <div className="min-w-0">
            <Link
              to="/"
              className="group inline-flex w-fit rounded-lg focus-visible:outline-mint"
              aria-label="Fatima Muqddas — home"
            >
              <span className="font-display text-[2.05rem] font-semibold leading-none tracking-[-0.03em] text-cream transition-colors duration-300 group-hover:text-copper-light sm:text-[2.35rem]">
                {profile.name}
              </span>
            </Link>
            <p className="mt-2.5 text-[10px] font-bold uppercase tracking-[0.25em] text-mint/70 sm:text-[11px]">
              {profile.shortTitle}
            </p>
            <a
              href={`mailto:${profile.email}`}
              className="mt-3 inline-flex items-center rounded-sm text-[13px] font-semibold text-cream/70 transition-colors duration-300 hover:text-cream focus-visible:outline-mint sm:text-sm"
            >
              <span className="break-all">{profile.email}</span>
            </a>
          </div>

          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-x-6 gap-y-6 sm:gap-x-8 lg:justify-self-end lg:gap-x-16"
          >
            {columns.map((column) => (
              <div key={column.title} className="min-w-0">
                <p className="text-[10px] font-extrabold uppercase tracking-[0.24em] text-mint/60">
                  {column.title}
                </p>
                <ul className="mt-2 flex flex-col items-start gap-0.5">
                  {column.items.map((item) => (
                    <li key={item.to}>
                      <NavLink
                        to={item.to}
                        end={item.to === '/'}
                        className="footer-link -ml-[0.6rem] focus-visible:outline-mint"
                      >
                        {item.label}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        {/* ── Bottom bar: copyright + simple NovaroX credit with hover tooltip ── */}
        <div className="flex flex-col gap-3 border-t border-cream/10 pt-4 pb-12 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:py-4">
          <p className="text-xs text-cream/45">
            © {year} {profile.name}. All rights reserved.
          </p>

          <a
            href={COMPANY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="credit-link w-fit self-end focus-visible:outline-mint sm:self-auto"
            aria-describedby="novarox-credit-tip"
          >
            <span>
              Powered by <strong className="font-extrabold text-cream/80">NovaroX Digital Company</strong>
            </span>
            <span className="sr-only"> (opens in a new tab)</span>
            <span id="novarox-credit-tip" role="tooltip" className="credit-tip">
              NovaroX Digital Company
            </span>
          </a>
        </div>
      </Container>
    </footer>
  );
}
