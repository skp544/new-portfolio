import { motion } from 'framer-motion';
import { GraduationCap, Calendar, MapPin, Award } from 'lucide-react';
import { education } from '../../data/education';
import { SectionHeading } from '../ui/SectionHeading';

export function Education() {
  return (
    <section id="education" className="section-spacing relative">
      <div className="container-page">
        <SectionHeading
          eyebrow="Education"
          title="Academic"
          accent="foundation."
          description="The fundamentals that underpin production-grade engineering."
        />

        <div className="mx-auto max-w-4xl space-y-8">
          {education.map((entry, i) => (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="relative overflow-hidden rounded-2xl glass bg-grad-card p-6 sm:p-8 transition-shadow hover:shadow-glow"
            >
              <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

              <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex gap-4">
                  <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-grad-primary text-white shadow-glow">
                    <GraduationCap size={20} />
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-semibold leading-tight sm:text-2xl">
                      {entry.degree}
                    </h3>
                    <p className="mt-1 text-gradient font-medium">{entry.institution}</p>
                    {entry.university ? (
                      <p className="mt-0.5 text-sm text-text-muted">{entry.university}</p>
                    ) : null}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 sm:flex-col sm:items-end">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-text-muted">
                    <Calendar size={12} /> {entry.duration}
                  </span>
                  {entry.grade ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-accent-cyan/30 bg-accent-cyan/10 px-3 py-1 font-mono text-xs text-accent-cyan">
                      <Award size={12} /> {entry.grade}
                    </span>
                  ) : null}
                </div>
              </div>

              {entry.highlights?.length ? (
                <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                  {entry.highlights.map((h) => (
                    <li key={h} className="flex gap-2.5 text-sm text-text-primary/90">
                      <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-grad-secondary" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
