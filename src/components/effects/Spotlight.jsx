import { useEffect, useRef } from 'react';

export function Spotlight({ size = 600, color = 'rgba(139, 92, 246, 0.18)' }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    let raf = 0;
    const handler = (e) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const rect = el.parentElement.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        el.style.background = `radial-gradient(${size}px circle at ${x}px ${y}px, ${color}, transparent 60%)`;
      });
    };

    const parent = el.parentElement;
    parent.addEventListener('mousemove', handler);
    return () => {
      cancelAnimationFrame(raf);
      parent.removeEventListener('mousemove', handler);
    };
  }, [size, color]);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute inset-0 transition-[background] duration-300"
    />
  );
}
