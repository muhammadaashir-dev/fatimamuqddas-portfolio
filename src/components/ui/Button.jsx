import { Link } from 'react-router-dom';

const variants = {
  primary:
    'bg-ink text-cream shadow-[0_16px_32px_-18px_rgba(16,43,41,0.75)] hover:bg-ink-soft hover:shadow-[0_20px_36px_-18px_rgba(16,43,41,0.65)]',
  outline: 'border border-ink/15 bg-transparent text-ink hover:border-ink/30 hover:bg-ink/[0.045]',
  subtle: 'bg-ink/[0.06] text-ink hover:bg-ink/[0.1]',
  light: 'bg-cream text-ink shadow-[0_16px_34px_-20px_rgba(0,0,0,0.6)] hover:bg-copper-light',
  outlineLight: 'border border-cream/20 bg-transparent text-cream hover:border-cream/40 hover:bg-cream/10',
};

const sizes = {
  sm: 'px-4 py-2.5 text-[13px]',
  md: 'px-5 py-3 text-sm',
  lg: 'px-6 py-3.5 text-[15px]',
};

export default function Button({
  to,
  href,
  external = false,
  variant = 'primary',
  size = 'md',
  icon: LeadingIcon,
  iconRight: TrailingIcon,
  className = '',
  children,
  ...rest
}) {
  const classes = [
    'group/btn inline-flex select-none items-center justify-center gap-2.5 rounded-full font-bold tracking-[-0.01em] transition-all duration-300',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper focus-visible:ring-offset-2',
    'disabled:pointer-events-none disabled:opacity-60',
    variants[variant] ?? variants.primary,
    sizes[size] ?? sizes.md,
    className,
  ].join(' ');

  const opensNewTab = external || (typeof href === 'string' && /^https?:\/\//.test(href));

  const content = (
    <>
      {LeadingIcon ? <LeadingIcon className="h-[1.1em] w-[1.1em] shrink-0" strokeWidth={2} aria-hidden="true" /> : null}
      <span>{children}</span>
      {opensNewTab ? <span className="sr-only"> (opens in a new tab)</span> : null}
      {TrailingIcon ? (
        <TrailingIcon
          className="h-[1.1em] w-[1.1em] shrink-0 transition-transform duration-300 group-hover/btn:translate-x-0.5"
          strokeWidth={2}
          aria-hidden="true"
        />
      ) : null}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        {...(opensNewTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...rest}
      >
        {content}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...rest}>
      {content}
    </button>
  );
}
