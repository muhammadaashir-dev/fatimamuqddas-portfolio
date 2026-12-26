import { profile } from '../../data/portfolio';

export default function BrandMark({ tone = 'ink' }) {
  const isLight = tone === 'light';

  return (
    <span className="flex min-w-0 items-center gap-2.5 sm:gap-3">
      <span
        className={`relative grid h-9 w-9 shrink-0 place-items-center rounded-[0.85rem] shadow-sm transition-transform duration-300 group-hover:-rotate-6 sm:h-10 sm:w-10 sm:rounded-[0.95rem] ${
          isLight ? 'bg-cream text-ink' : 'bg-ink text-cream'
        }`}
      >
        <svg viewBox="0 0 40 40" className="h-7 w-7" fill="none" aria-hidden="true">
          <path
            d="M20 5.6 32.2 12.7v14L20 33.6 7.8 26.7v-14L20 5.6Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M20 12.2v7.2m0 0-6.3 3.6M20 19.4l6.3 3.6"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle cx="20" cy="19.6" r="2.7" fill="#f0b38b" />
          <circle cx="20" cy="11.4" r="2" fill="currentColor" />
          <circle cx="13.2" cy="23.6" r="2" fill="currentColor" />
          <circle cx="26.8" cy="23.6" r="2" fill="currentColor" />
        </svg>
      </span>
      <span className="min-w-0 leading-none">
        <span
          className={`block whitespace-nowrap font-display text-base font-semibold tracking-[-0.02em] min-[380px]:text-[17px] sm:text-lg ${
            isLight ? 'text-cream' : 'text-ink'
          }`}
        >
          {profile.name}
        </span>
        <span
          className={`mt-1.5 hidden text-[9px] font-bold uppercase tracking-[0.22em] min-[360px]:block ${
            isLight ? 'text-cream/50' : 'text-ink/48'
          }`}
        >
          Chemistry &amp; Research
        </span>
      </span>
    </span>
  );
}
