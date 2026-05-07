import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

export function StatCounter({ value, suffix = '', label, sub, index = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return undefined;
    const duration = 1400;
    const start = performance.now();
    let raf = 0;
    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(eased * value));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: 'easeOut' }}
      className="group relative overflow-hidden rounded-2xl glass bg-grad-card p-6 text-left transition-all duration-300 hover:border-accent-cyan/40 hover:shadow-glow-cyan"
    >
      <div className="font-display text-5xl font-bold leading-none">
        <span className="text-gradient-secondary">{display}</span>
        <span className="text-text-primary">{suffix}</span>
      </div>
      <div className="mt-3 text-sm font-medium text-text-primary">{label}</div>
      <div className="mt-1 text-xs text-text-muted">{sub}</div>
    </motion.div>
  );
}
