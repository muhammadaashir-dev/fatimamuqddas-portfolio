export default function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
  align = 'left',
  className = '',
}) {
  const centered = align === 'center';

  return (
    <div className={`${centered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'} ${className}`}>
      <p
        className={`flex items-center gap-3 text-[11px] font-extrabold uppercase tracking-[0.22em] ${
          centered ? 'justify-center' : ''
        } ${light ? 'text-copper-light' : 'text-copper-dark'}`}
      >
        <span className={`h-px w-8 ${light ? 'bg-copper-light/60' : 'bg-copper/65'}`} aria-hidden="true" />
        {eyebrow}
        {centered ? (
          <span className={`h-px w-8 ${light ? 'bg-copper-light/60' : 'bg-copper/65'}`} aria-hidden="true" />
        ) : null}
      </p>
      <h2
        className={`mt-4 font-display text-[2rem] font-semibold leading-[1.08] tracking-[-0.03em] sm:text-[2.4rem] lg:text-[2.75rem] ${
          light ? 'text-cream' : 'text-ink'
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p className={`mt-4 text-[15px] leading-7 sm:text-base sm:leading-8 ${light ? 'text-cream/65' : 'text-ink/65'}`}>
          {description}
        </p>
      ) : null}
    </div>
  );
}
