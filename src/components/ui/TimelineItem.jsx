import { motion } from 'framer-motion';
import { Briefcase, MapPin, Calendar } from 'lucide-react';

export function TimelineItem({ entry, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="relative pl-12 sm:pl-16"
    >
      {/* Connector dot */}
      <div className="absolute left-0 top-2 flex h-10 w-10 items-center justify-center sm:h-12 sm:w-12">
        <span className="absolute inset-0 rounded-full bg-grad-primary opacity-20 blur-md" />
        <span className="relative flex h-10 w-10 items-center justify-center rounded-full border border-accent-violet/40 bg-bg-elevated sm:h-12 sm:w-12">
          <Briefcase size={18} className="text-accent-cyan" strokeWidth={2} />
        </span>
      </div>

      <div className="rounded-2xl glass bg-grad-card p-6 sm:p-8">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="font-display text-xl font-semibold sm:text-2xl">{entry.role}</h3>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-text-muted">
            <Calendar size={12} /> {entry.duration}
          </span>
        </div>
        <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
          <span className="text-gradient font-medium">{entry.company}</span>
          <span className="inline-flex items-center gap-1.5 text-text-muted">
            <MapPin size={12} /> {entry.location}
          </span>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-text-muted sm:text-base">
          {entry.summary}
        </p>

        <ul className="mt-6 grid gap-2 sm:grid-cols-2">
          {entry.highlights.map((h) => (
            <li key={h} className="flex gap-2.5 text-sm text-text-primary/90">
              <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-grad-primary" />
              <span>{h}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}
