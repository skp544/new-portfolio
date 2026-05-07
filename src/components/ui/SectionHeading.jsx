import { motion } from 'framer-motion';
import { fadeUp, viewportOnce } from '../../utils/motion';

export function SectionHeading({ eyebrow, title, accent, description, align = 'center' }) {
  const alignment =
    align === 'left' ? 'items-start text-left' : 'items-center text-center';

  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className={`flex flex-col gap-4 ${alignment} mb-16 sm:mb-20`}
    >
      {eyebrow ? (
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-accent-cyan/80">
          {eyebrow}
        </span>
      ) : null}
      <h2 className="font-display text-4xl font-bold leading-tight sm:text-5xl">
        {title}
        {accent ? <span className="text-gradient"> {accent}</span> : null}
      </h2>
      {description ? (
        <p className="max-w-2xl text-base text-text-muted sm:text-lg">{description}</p>
      ) : null}
    </motion.div>
  );
}
