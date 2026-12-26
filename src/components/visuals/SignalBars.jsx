const BARS = [38, 64, 46, 82, 58, 94, 70, 52, 86, 44, 68, 34];

export default function SignalBars({ className = '' }) {
  return (
    <span className={`inline-flex h-7 items-end gap-[3px] ${className}`} aria-hidden="true">
      {BARS.map((height, index) => (
        <span
          key={index}
          className="signal-bar w-[3px] rounded-full bg-current"
          style={{
            height: `${height}%`,
            '--signal-delay': `${(index % 5) * 0.18}s`,
            '--signal-duration': `${1.4 + (index % 4) * 0.22}s`,
          }}
        />
      ))}
    </span>
  );
}
