import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { stats, pillars } from '../../data/stats';
import { SectionHeading } from '../ui/SectionHeading';
import { StatCounter } from '../ui/StatCounter';

export function Leadership() {
  return (
    <section id="leadership" className="section-spacing relative">
      <div className="container-page">
        <SectionHeading
          eyebrow="Leadership & Impact"
          title="Built by leading,"
          accent="shipped by doing."
          description="Numbers that anchor the experience — and the pillars that drive how I lead engineering work."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {stats.map((s, i) => (
            <StatCounter key={s.id} {...s} index={i} />
          ))}
        </div>

        <div className="mt-16 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {pillars.map((p, i) => (
            <motion.div
              key={p}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="flex items-center gap-3 rounded-xl glass bg-grad-card px-4 py-3"
            >
              <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-grad-secondary">
                <Check size={14} className="text-bg-base" strokeWidth={3} />
              </span>
              <span className="text-sm font-medium text-text-primary">{p}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
