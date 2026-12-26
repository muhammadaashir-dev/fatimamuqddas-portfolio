import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronRight, Menu, X } from 'lucide-react';
import Container from '../ui/Container';
import BrandMark from '../ui/BrandMark';
import { navigation } from '../../data/portfolio';

export default function Navbar() {
  const location = useLocation();
  const [menu, setMenu] = useState({ open: false, path: location.pathname });
  const menuOpen = menu.open && menu.path === location.pathname;

  const menuRef = useRef(null);
  const toggleRef = useRef(null);

  const closeMenu = () => setMenu((current) => ({ ...current, open: false }));

  const toggleMenu = () => {
    setMenu({ open: !menuOpen, path: location.pathname });
  };

  useEffect(() => {
    if (!menuOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenu((current) => ({ ...current, open: false }));
        toggleRef.current?.focus();
      }
    };

    const handlePointerDown = (event) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target) &&
        toggleRef.current &&
        !toggleRef.current.contains(event.target)
      ) {
        setMenu((current) => ({ ...current, open: false }));
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('touchstart', handlePointerDown, { passive: true });

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('touchstart', handlePointerDown);
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-header-deep bg-header shadow-[0_18px_44px_-24px_rgba(7,22,28,0.92)]">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_170%_at_12%_0%,rgba(17,59,71,0.95)_0%,rgba(17,59,71,0)_58%),linear-gradient(180deg,rgba(17,59,71,0.5)_0%,rgba(11,35,44,0)_42%,rgba(7,22,28,0.55)_100%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-mint/40 to-transparent"
        aria-hidden="true"
      />

      <Container className="relative flex h-[72px] items-center justify-between gap-3 sm:h-20">
        <Link
          to="/"
          onClick={closeMenu}
          className="group flex min-w-0 shrink items-center rounded-xl focus-visible:outline-mint"
          aria-label="Fatima Muqddas — home"
        >
          <BrandMark tone="light" />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 xl:flex">
          {navigation.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `group relative rounded-full px-3.5 py-2 text-[13px] font-bold tracking-[-0.005em] transition-colors duration-300 focus-visible:outline-mint ${
                  isActive
                    ? 'bg-header-soft/80 text-cream shadow-[inset_0_1px_0_rgba(253,251,247,0.09)]'
                    : 'text-cream/65 hover:bg-cream/[0.055] hover:text-cream'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span className="relative z-10">{item.label}</span>
                  <span className={`nav-underline ${isActive ? 'is-active' : ''}`} aria-hidden="true" />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <button
          ref={toggleRef}
          type="button"
          onClick={toggleMenu}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-cream/15 bg-header-soft text-cream transition hover:border-mint/50 hover:bg-[#164a59] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint focus-visible:ring-offset-2 focus-visible:ring-offset-header xl:hidden"
        >
          {menuOpen ? (
            <X className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
          )}
        </button>

        {menuOpen ? (
          <div
            ref={menuRef}
            id="mobile-navigation"
            style={{ background: 'linear-gradient(180deg, #113b47 0%, #0b232c 46%, #07161c 100%)' }}
            className="menu-enter absolute inset-x-5 top-[calc(100%+0.55rem)] z-50 max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-[1.75rem] border border-header-soft p-3.5 shadow-[0_32px_75px_-20px_rgba(7,22,28,0.92)] sm:inset-x-8 sm:p-4 xl:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-col gap-1">
              {navigation.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `flex items-center justify-between rounded-2xl px-4 py-3.5 text-[15px] font-bold transition focus-visible:outline-mint ${
                      isActive
                        ? 'bg-header-soft text-cream shadow-[inset_0_1px_0_rgba(253,251,247,0.09)] ring-1 ring-mint/25'
                        : 'text-cream/72 hover:bg-cream/[0.06] hover:text-cream'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span className="relative flex items-center gap-3">
                        {isActive ? (
                          <span
                            className="h-5 w-[3px] rounded-full bg-gradient-to-b from-copper-light via-mint to-copper"
                            aria-hidden="true"
                          />
                        ) : null}
                        {item.label}
                      </span>
                      <ChevronRight className="h-4 w-4 text-cream/40" strokeWidth={2} aria-hidden="true" />
                    </>
                  )}
                </NavLink>
              ))}
            </nav>
          </div>
        ) : null}
      </Container>
    </header>
  );
}
