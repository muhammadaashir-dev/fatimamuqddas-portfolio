import { useLayoutEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import ScienceScene from '../visuals/ScienceScene';
import { pageMeta } from '../../data/portfolio';

export default function Layout() {
  const location = useLocation();
  const mainRef = useRef(null);
  const previousPath = useRef(location.pathname);

  useLayoutEffect(() => {
    const meta = pageMeta[location.pathname] ?? pageMeta['/'];
    document.title = meta.title;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute('content', meta.description);

    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });

    if (previousPath.current !== location.pathname) {
      mainRef.current?.focus({ preventScroll: true });
      previousPath.current = location.pathname;
    }
  }, [location.pathname]);

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip">
      <ScienceScene fixed tone="light" opacity={0.5} />

      <div className="relative z-10 flex min-h-screen flex-col">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content" ref={mainRef} tabIndex={-1} className="flex-1 outline-none">
          <div key={location.pathname} className="page-enter">
            <Outlet />
          </div>
        </main>

        <Footer />
      </div>
    </div>
  );
}
