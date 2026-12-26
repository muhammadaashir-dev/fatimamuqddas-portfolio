import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { FileText, Info, Mail, X } from 'lucide-react';
import Button from '../ui/Button';
import { cv, profile } from '../../data/portfolio';

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

export default function CvModal({ open, onClose }) {
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;

    const previouslyFocused = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => closeButtonRef.current?.focus(), 30);

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== 'Tab') return;

      const dialog = dialogRef.current;
      if (!dialog) return;

      const focusable = Array.from(dialog.querySelectorAll(FOCUSABLE)).filter(
        (element) => element.getClientRects().length > 0,
      );

      if (focusable.length === 0) {
        event.preventDefault();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey) {
        if (active === first || !dialog.contains(active)) {
          event.preventDefault();
          last.focus();
        }
      } else if (active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[80] flex items-end justify-center bg-ink-deep/65 p-4 backdrop-blur-sm sm:items-center"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cv-modal-title"
        aria-describedby="cv-modal-description"
        className="relative w-full max-w-lg overflow-hidden rounded-[2rem] border border-line bg-cream p-6 text-ink shadow-[0_40px_100px_-30px_rgba(0,0,0,0.7)] sm:p-8"
      >
        <div
          className="pointer-events-none absolute -right-16 -top-20 h-48 w-48 rounded-full bg-sand/80 blur-2xl"
          aria-hidden="true"
        />

        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close CV placeholder dialog"
          className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full border border-ink/10 bg-cream/80 text-ink/65 transition hover:bg-paper hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper focus-visible:ring-offset-2 sm:right-5 sm:top-5"
        >
          <X className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
        </button>

        <div className="relative">
          <div className="flex items-center gap-3">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-ink text-copper-light shadow-card">
              <FileText className="h-6 w-6" strokeWidth={1.8} aria-hidden="true" />
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-copper/25 bg-sand/70 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.18em] text-copper-dark">
              <span className="h-1.5 w-1.5 rounded-full bg-copper" aria-hidden="true" />
              CV placeholder
            </span>
          </div>

          <h2
            id="cv-modal-title"
            className="mt-6 pr-8 font-display text-[2rem] font-semibold leading-[1.05] tracking-[-0.03em] text-ink sm:text-[2.25rem]"
          >
            CV not added yet
          </h2>
          <p id="cv-modal-description" className="mt-3 text-[15px] leading-7 text-ink/65">
            Fatima’s downloadable CV has not been uploaded to this site yet. To keep this portfolio accurate, no
            sample or invented CV has been generated.
          </p>

          <div className="mt-6 rounded-[1.5rem] border border-line bg-paper/70 p-5">
            <div className="flex items-center gap-2.5">
              <Info className="h-4 w-4 shrink-0 text-copper-dark" strokeWidth={2} aria-hidden="true" />
              <p className="text-sm font-extrabold text-ink">To publish the real CV</p>
            </div>
            <ol className="mt-4 space-y-3 text-sm leading-6 text-ink/70">
              <li className="flex gap-3">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-ink text-[11px] font-extrabold text-cream">
                  1
                </span>
                <span>
                  Save the PDF as{' '}
                  <code className="break-all rounded-md bg-ink/[0.07] px-1.5 py-0.5 font-mono text-[12px] font-semibold text-ink">
                    {cv.targetPath}
                  </code>
                  .
                </span>
              </li>
              <li className="flex gap-3">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-ink text-[11px] font-extrabold text-cream">
                  2
                </span>
                <span>
                  Set{' '}
                  <code className="rounded-md bg-ink/[0.07] px-1.5 py-0.5 font-mono text-[12px] font-semibold text-ink">
                    cv.available
                  </code>{' '}
                  to{' '}
                  <code className="rounded-md bg-ink/[0.07] px-1.5 py-0.5 font-mono text-[12px] font-semibold text-ink">
                    true
                  </code>{' '}
                  in{' '}
                  <code className="rounded-md bg-ink/[0.07] px-1.5 py-0.5 font-mono text-[12px] font-semibold text-ink">
                    src/data/portfolio.js
                  </code>
                  .
                </span>
              </li>
              <li className="flex gap-3">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-ink text-[11px] font-extrabold text-cream">
                  3
                </span>
                <span>The Download CV button will then link directly to the real file.</span>
              </li>
            </ol>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
            <Button variant="outline" onClick={onClose}>
              Close
            </Button>
            <Button href={`mailto:${profile.email}?subject=CV%20request`} icon={Mail} onClick={onClose}>
              Email Fatima
            </Button>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
