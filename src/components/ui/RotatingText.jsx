import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export function RotatingText({ items, interval = 2400, className = '' }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!items.length) return undefined;
    const id = setInterval(() => setIndex((i) => (i + 1) % items.length), interval);
    return () => clearInterval(id);
  }, [items, interval]);

  return (
    <span className={`relative inline-flex h-[1.2em] overflow-hidden align-baseline ${className}`}>
      <AnimatePresence mode="wait">
        <motion.span
          key={items[index]}
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '-100%', opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block whitespace-nowrap text-gradient"
        >
          {items[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
