import { useEffect, useRef } from 'react';

const PALETTES = {
  light: {
    atoms: ['#3f7568', '#69bdb2', '#b85f31', '#102b29', '#7fa99d'],
    bond: '16, 43, 41',
    particles: ['63, 117, 104', '184, 95, 49', '105, 189, 178'],
  },
  dark: {
    atoms: ['#69bdb2', '#f0b38b', '#7fa99d', '#fdfbf7', '#b85f31'],
    bond: '253, 251, 247',
    particles: ['105, 189, 178', '240, 179, 139', '223, 236, 230'],
  },
};

const MOLECULES = [
  {
    atoms: [
      { p: [-0.62, 0.05, 0.0], r: 0.2, c: 0 },
      { p: [-0.22, -0.5, 0.22], r: 0.17, c: 1 },
      { p: [0.32, -0.38, -0.18], r: 0.21, c: 0 },
      { p: [0.6, 0.16, 0.14], r: 0.17, c: 4 },
      { p: [0.2, 0.6, -0.1], r: 0.18, c: 2 },
      { p: [-0.34, 0.48, 0.24], r: 0.16, c: 1 },
      { p: [0.84, -0.82, 0.28], r: 0.14, c: 3 },
    ],
    bonds: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [5, 0],
      [2, 6],
    ],
  },
  {
    atoms: [
      { p: [-0.7, -0.18, 0.1], r: 0.18, c: 1 },
      { p: [-0.25, 0.34, -0.2], r: 0.15, c: 0 },
      { p: [0.26, 0.05, 0.25], r: 0.2, c: 2 },
      { p: [0.66, -0.45, 0.0], r: 0.16, c: 1 },
      { p: [0.12, -0.66, 0.3], r: 0.13, c: 3 },
      { p: [-0.18, -0.62, -0.28], r: 0.14, c: 4 },
    ],
    bonds: [
      [0, 1],
      [1, 2],
      [2, 3],
      [2, 4],
      [4, 5],
      [5, 0],
    ],
  },
  {
    atoms: [
      { p: [-0.45, 0.0, 0.0], r: 0.22, c: 2 },
      { p: [0.35, 0.42, 0.2], r: 0.18, c: 0 },
      { p: [0.42, -0.38, -0.2], r: 0.16, c: 1 },
      { p: [0.0, -0.08, 0.4], r: 0.12, c: 3 },
    ],
    bonds: [
      [0, 1],
      [0, 2],
      [2, 3],
      [3, 1],
    ],
  },
  {
    atoms: [
      { p: [-0.35, -0.15, 0.1], r: 0.2, c: 0 },
      { p: [0.28, -0.3, -0.2], r: 0.16, c: 2 },
      { p: [0.45, 0.28, 0.15], r: 0.19, c: 1 },
      { p: [-0.15, 0.42, -0.05], r: 0.14, c: 4 },
    ],
    bonds: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 0],
    ],
  },
];

const DESKTOP_LAYOUT = [
  { template: 0, x: 0.11, y: 0.24, scale: 1.02, depth: 1, speed: 0.17, phase: 0.3, tiltX: -0.34, tiltY: 0.35 },
  { template: 1, x: 0.9, y: 0.16, scale: 0.9, depth: 0.78, speed: -0.13, phase: 1.5, tiltX: 0.3, tiltY: -0.5 },
  { template: 2, x: 0.87, y: 0.8, scale: 0.96, depth: 0.92, speed: 0.12, phase: 2.6, tiltX: 0.42, tiltY: 0.25 },
  { template: 3, x: 0.1, y: 0.84, scale: 0.78, depth: 0.68, speed: -0.15, phase: 3.9, tiltX: -0.3, tiltY: 0.55 },
];

const COMPACT_LAYOUT = [
  { template: 0, x: 0.05, y: 0.16, scale: 0.86, depth: 0.95, speed: 0.17, phase: 0.3, tiltX: -0.34, tiltY: 0.35 },
  { template: 2, x: 0.95, y: 0.84, scale: 0.8, depth: 0.85, speed: 0.12, phase: 2.6, tiltX: 0.42, tiltY: 0.25 },
];

function hexToRgb(hex) {
  const value = hex.replace('#', '');
  const full = value.length === 3 ? value.split('').map((char) => char + char).join('') : value;
  return [parseInt(full.slice(0, 2), 16), parseInt(full.slice(2, 4), 16), parseInt(full.slice(4, 6), 16)];
}

function mix(rgb, target, amount) {
  return rgb.map((channel, index) => Math.round(channel + (target[index] - channel) * amount));
}

function prepareAtoms(hexes) {
  return hexes.map((hex) => {
    const rgb = hexToRgb(hex);
    return {
      base: `rgb(${rgb.join(', ')})`,
      glow: `rgb(${rgb.join(', ')})`,
      light: `rgb(${mix(rgb, [255, 255, 255], 0.58).join(', ')})`,
      dark: `rgb(${mix(rgb, [6, 22, 21], 0.52).join(', ')})`,
    };
  });
}

const PREPARED = {
  light: prepareAtoms(PALETTES.light.atoms),
  dark: prepareAtoms(PALETTES.dark.atoms),
};

function makeParticles(seed, count) {
  let state = seed;
  const random = () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };

  return Array.from({ length: count }, () => ({
    x: random(),
    y: random(),
    z: 0.45 + random() * 0.55,
    size: 0.7 + random() * 1.5,
    color: Math.floor(random() * 3),
    phase: random() * Math.PI * 2,
    speed: 0.25 + random() * 0.5,
    twinkle: 0.6 + random() * 1.2,
  }));
}

const PARTICLES = makeParticles(20261225, 64);

export default function ScienceScene({ tone = 'light', opacity = 0.7, fixed = false, className = '' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    let width = 0;
    let height = 0;
    let raf = 0;
    let last = 0;
    let inView = true;
    let tabVisible = !document.hidden;

    const palette = PALETTES[tone];
    const atomPalette = PREPARED[tone];

    const draw = (timestamp) => {
      if (!width || !height) return;

      const t = reduced ? 1.7 : timestamp * 0.001;
      const mobile = width < 700;
      const layouts = mobile ? COMPACT_LAYOUT : DESKTOP_LAYOUT;
      const radius = Math.max(54, Math.min(106, Math.min(width, height) * 0.105));
      const alphaScale = opacity * (mobile ? 0.62 : 1);
      const scrollY = window.scrollY || 0;

      if (!reduced) {
        pointer.x += (pointer.targetX - pointer.x) * 0.055;
        pointer.y += (pointer.targetY - pointer.y) * 0.055;
      }

      ctx.clearRect(0, 0, width, height);

      const particleCount = Math.floor(PARTICLES.length * (mobile ? 0.42 : 1));
      const wrapHeight = height + 60;

      for (let i = 0; i < particleCount; i += 1) {
        const particle = PARTICLES[i];
        let y =
          (particle.y * height +
            Math.cos(t * particle.speed * 0.8 + particle.phase) * 10 +
            pointer.y * 8 * particle.z -
            scrollY * 0.035 * particle.z) %
          wrapHeight;
        if (y < 0) y += wrapHeight;
        y -= 30;

        const x =
          particle.x * width +
          Math.sin(t * particle.speed + particle.phase) * 12 +
          pointer.x * 10 * particle.z;
        const twinkle = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(t * particle.twinkle + particle.phase));
        const size = particle.size * (mobile ? 0.8 : 1);
        const color = palette.particles[particle.color];

        ctx.fillStyle = `rgba(${color}, 1)`;
        ctx.globalAlpha = alphaScale * twinkle * 0.1 * particle.z;
        ctx.beginPath();
        ctx.arc(x, y, size * 3.4, 0, Math.PI * 2);
        ctx.fill();

        ctx.globalAlpha = alphaScale * twinkle * 0.72 * particle.z;
        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fill();
      }

      const scrollWave = Math.sin(scrollY * 0.0012);

      for (const molecule of layouts) {
        const template = MOLECULES[molecule.template];
        const centerX =
          molecule.x * width +
          pointer.x * 20 * molecule.depth +
          Math.sin(t * 0.24 + molecule.phase) * 9;
        const centerY =
          molecule.y * height +
          pointer.y * 14 * molecule.depth +
          Math.cos(t * 0.2 + molecule.phase) * 11 +
          scrollWave * 16 * molecule.depth;

        const baseRadius = radius * molecule.scale;
        const rotateY = molecule.tiltY + t * molecule.speed;
        const rotateX = molecule.tiltX + Math.sin(t * 0.27 + molecule.phase) * 0.16;
        const cosY = Math.cos(rotateY);
        const sinY = Math.sin(rotateY);
        const cosX = Math.cos(rotateX);
        const sinX = Math.sin(rotateX);

        const projected = template.atoms.map((atom) => {
          const [ax, ay, az] = atom.p;
          const x1 = ax * cosY - az * sinY;
          const z1 = ax * sinY + az * cosY;
          const y1 = ay * cosX - z1 * sinX;
          const z2 = ay * sinX + z1 * cosX;
          const perspective = 1 / (1 + (z2 * baseRadius) / 760);

          return {
            x: centerX + x1 * baseRadius * perspective,
            y: centerY + y1 * baseRadius * perspective,
            z: z2,
            r: atom.r * baseRadius * perspective,
            c: atom.c,
            alpha: Math.max(0.34, Math.min(1, perspective)),
          };
        });

        ctx.lineCap = 'round';

        for (const [from, to] of template.bonds) {
          const a = projected[from];
          const b = projected[to];
          const bondAlpha = alphaScale * Math.min(a.alpha, b.alpha);

          ctx.strokeStyle = `rgba(${palette.bond}, 1)`;

          ctx.globalAlpha = bondAlpha * 0.12;
          ctx.lineWidth = Math.max(2.2, baseRadius * 0.055);
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();

          ctx.globalAlpha = bondAlpha * 0.44;
          ctx.lineWidth = Math.max(0.9, baseRadius * 0.018);
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }

        const order = projected.map((_, index) => index).sort((a, b) => projected[b].z - projected[a].z);

        for (const index of order) {
          const atom = projected[index];
          const colors = atomPalette[atom.c % atomPalette.length];
          const atomRadius = Math.max(2.2, atom.r);
          const atomAlpha = alphaScale * atom.alpha;

          ctx.globalAlpha = atomAlpha * 0.18;
          ctx.fillStyle = colors.glow;
          ctx.beginPath();
          ctx.arc(atom.x, atom.y, atomRadius * 1.85, 0, Math.PI * 2);
          ctx.fill();

          const gradient = ctx.createRadialGradient(
            atom.x - atomRadius * 0.34,
            atom.y - atomRadius * 0.36,
            atomRadius * 0.08,
            atom.x,
            atom.y,
            atomRadius,
          );
          gradient.addColorStop(0, colors.light);
          gradient.addColorStop(0.42, colors.base);
          gradient.addColorStop(1, colors.dark);

          ctx.globalAlpha = atomAlpha;
          ctx.fillStyle = gradient;
          ctx.beginPath();
          ctx.arc(atom.x, atom.y, atomRadius, 0, Math.PI * 2);
          ctx.fill();

          ctx.globalAlpha = atomAlpha * 0.55;
          ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
          ctx.beginPath();
          ctx.arc(
            atom.x - atomRadius * 0.32,
            atom.y - atomRadius * 0.34,
            Math.max(0.8, atomRadius * 0.18),
            0,
            Math.PI * 2,
          );
          ctx.fill();
        }
      }

      ctx.globalAlpha = 1;
      ctx.lineCap = 'butt';
    };

    const resize = () => {
      // clientWidth/Height ignore ancestor transforms from the page-enter animation, unlike getBoundingClientRect.
      width = Math.max(1, canvas.clientWidth || canvas.getBoundingClientRect().width);
      height = Math.max(1, canvas.clientHeight || canvas.getBoundingClientRect().height);

      const ratio = Math.min(window.devicePixelRatio || 1, width < 700 ? 2 : 1.5);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

      if (reduced) draw(1700);
    };

    const stop = () => {
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };

    const frameGap = 1000 / 30;

    const tick = (now) => {
      raf = 0;
      if (!inView || !tabVisible) return;

      if (now - last >= frameGap) {
        last = now;
        draw(now);
      }

      raf = requestAnimationFrame(tick);
    };

    const start = () => {
      if (reduced || raf || !inView || !tabVisible) return;
      raf = requestAnimationFrame(tick);
    };

    const handlePointerMove = (event) => {
      const rect = canvas.getBoundingClientRect();
      const inside =
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom;

      if (!inside) {
        pointer.targetX = 0;
        pointer.targetY = 0;
        return;
      }

      pointer.targetX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      pointer.targetY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    const handleVisibility = () => {
      tabVisible = !document.hidden;

      if (tabVisible) {
        if (reduced) draw(1700);
        else start();
      } else {
        stop();
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;

        if (inView) {
          if (reduced) draw(1700);
          else start();
        } else {
          stop();
        }
      },
      { threshold: 0.01 },
    );

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (!reduced && inView && tabVisible) start();
    });

    resize();
    observer.observe(canvas);
    resizeObserver.observe(canvas);

    if (!reduced) {
      window.addEventListener('pointermove', handlePointerMove, { passive: true });
    }
    document.addEventListener('visibilitychange', handleVisibility);

    if (!reduced) start();

    return () => {
      stop();
      observer.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [opacity, tone]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none ${
        fixed ? 'fixed inset-0 z-0 h-screen w-screen' : 'absolute inset-0 h-full w-full'
      } ${className}`}
    />
  );
}
