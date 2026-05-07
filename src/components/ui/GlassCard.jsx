import { motion } from 'framer-motion';
import { fadeUp, viewportOnce } from '../../utils/motion';

export function GlassCard({ children, className = '', hover = true, animate = true, ...rest }) {
  const Comp = animate ? motion.div : 'div';
  const motionProps = animate
    ? {
        variants: fadeUp,
        initial: 'hidden',
        whileInView: 'visible',
        viewport: viewportOnce,
        whileHover: hover ? { y: -4 } : undefined,
      }
    : {};

  return (
    <Comp
      className={`group relative overflow-hidden rounded-2xl glass bg-grad-card p-6 transition-shadow duration-300 ${
        hover ? 'hover:shadow-glow hover:border-accent-violet/30' : ''
      } ${className}`}
      {...motionProps}
      {...rest}
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      {children}
    </Comp>
  );
}
