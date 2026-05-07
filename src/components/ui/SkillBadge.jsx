import { motion } from 'framer-motion';

export function SkillBadge({ label, index = 0 }) {
  return (
    <motion.span
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.35, delay: index * 0.04, ease: 'easeOut' }}
      whileHover={{ y: -2, scale: 1.04 }}
      className="inline-flex items-center rounded-full border border-border-subtle bg-white/[0.04] px-3 py-1.5 font-mono text-xs text-text-primary backdrop-blur-md transition-colors duration-300 hover:border-accent-violet/50 hover:bg-white/[0.08] hover:shadow-glow"
    >
      {label}
    </motion.span>
  );
}
