export default function GpaGauge({ value = 3.58, max = 4 }) {
  const radius = 48;
  const circumference = 2 * Math.PI * radius;
  const progress = Math.min(Math.max(value / max, 0), 1);
  const dashOffset = circumference * (1 - progress);

  return (
    <div
      className="flex shrink-0 flex-col items-center gap-2.5"
      role="img"
      aria-label={`CGPA ${value.toFixed(2)} out of ${max.toFixed(2)}`}
    >
      <div className="relative h-[124px] w-[124px]">
        <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90" fill="none" aria-hidden="true">
          <circle cx="60" cy="60" r={radius} stroke="#E8E0D3" strokeWidth="8" />
          <circle
            cx="60"
            cy="60"
            r={radius}
            className="gauge-arc"
            stroke="#B85F31"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            style={{ '--gauge-from': circumference, '--gauge-to': dashOffset }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-display text-[1.8rem] font-semibold leading-none tracking-[-0.03em] text-ink">
            {value.toFixed(2)}
          </span>
          <span className="mt-1.5 text-[10px] font-extrabold uppercase tracking-[0.15em] text-ink/45">
            / {max.toFixed(2)}
          </span>
        </div>
      </div>
      <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-ink/50">CGPA</span>
    </div>
  );
}
