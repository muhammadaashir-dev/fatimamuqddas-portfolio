import { useEffect, useRef } from 'react';

export default function TiltCard({ as: Tag = 'div', children, className = '', max = 6, ...props }) {
  const ref = useRef(null);
  const frame = useRef(0);

  useEffect(
    () => () => {
      if (frame.current) cancelAnimationFrame(frame.current);
    },
    [],
  );

  const handlePointerMove = (event) => {
    if (event.pointerType === 'touch') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const element = ref.current;
    if (!element) return;

    const rect = element.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;

    if (frame.current) cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      element.style.setProperty('--tilt-x', `${(-py * max).toFixed(2)}deg`);
      element.style.setProperty('--tilt-y', `${(px * max).toFixed(2)}deg`);
      element.style.setProperty('--tilt-lift', '5px');
    });
  };

  const handlePointerLeave = () => {
    const element = ref.current;
    if (!element) return;

    if (frame.current) cancelAnimationFrame(frame.current);
    element.style.setProperty('--tilt-x', '0deg');
    element.style.setProperty('--tilt-y', '0deg');
    element.style.setProperty('--tilt-lift', '0px');
  };

  return (
    <Tag
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerCancel={handlePointerLeave}
      className={`tilt-card ${className}`}
      {...props}
    >
      {children}
    </Tag>
  );
}
