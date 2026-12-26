const PARTICLES = [
  { left: '4%', top: '16%', size: 7, kind: 'mint', delay: 0, duration: 9, dx: 16, dy: -26 },
  { left: '12%', top: '72%', size: 5, kind: 'copper', delay: 1.4, duration: 11, dx: -12, dy: -30 },
  { left: '21%', top: '34%', size: 10, kind: 'ring', delay: 2.2, duration: 12, dx: 18, dy: -18 },
  { left: '31%', top: '12%', size: 4, kind: 'mint', delay: 0.8, duration: 8, dx: -10, dy: 18 },
  { left: '38%', top: '78%', size: 6, kind: 'copper', delay: 2.8, duration: 10, dx: 14, dy: -24 },
  { left: '47%', top: '46%', size: 4, kind: 'mint', delay: 1.9, duration: 9.5, dx: -16, dy: -20 },
  { left: '56%', top: '18%', size: 8, kind: 'ring', delay: 0.4, duration: 13, dx: 12, dy: 22 },
  { left: '64%', top: '68%', size: 5, kind: 'mint', delay: 3.1, duration: 8.5, dx: 16, dy: -28 },
  { left: '73%', top: '30%', size: 7, kind: 'copper', delay: 1.2, duration: 11.5, dx: -14, dy: 20 },
  { left: '81%', top: '82%', size: 4, kind: 'mint', delay: 2.4, duration: 9, dx: 10, dy: -22 },
  { left: '88%', top: '14%', size: 9, kind: 'ring', delay: 0.9, duration: 12.5, dx: -18, dy: 16 },
  { left: '95%', top: '56%', size: 5, kind: 'copper', delay: 3.4, duration: 10.5, dx: -12, dy: -26 },
];

export default function FloatingParticles({ tone = 'light', count = 10, className = '' }) {
  return (
    <div className={`particle-field ${className}`} aria-hidden="true">
      {PARTICLES.slice(0, count).map((particle, index) => (
        <span
          key={index}
          className={`particle particle-${tone} particle-${particle.kind}`}
          style={{
            left: particle.left,
            top: particle.top,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            '--particle-delay': `${particle.delay}s`,
            '--particle-duration': `${particle.duration}s`,
            '--particle-dx': `${particle.dx}px`,
            '--particle-dy': `${particle.dy}px`,
          }}
        />
      ))}
    </div>
  );
}
