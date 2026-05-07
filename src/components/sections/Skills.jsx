import { motion } from 'framer-motion';
import { skillCategories } from '../../data/skills';
import { SectionHeading } from '../ui/SectionHeading';
import { GlassCard } from '../ui/GlassCard';
import { SkillBadge } from '../ui/SkillBadge';

export function Skills() {
  return (
    <section id="skills" className="section-spacing relative">
      <div className="container-page">
        <SectionHeading
          eyebrow="Skills"
          title="A stack built for"
          accent="production."
          description="Cross-domain depth — from React frontends and Node/Python services to AWS infrastructure, AI integration, and on-chain primitives."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {skillCategories.map((cat, i) => {
            const Icon = cat.icon;
            return (
              <GlassCard key={cat.id} className="flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${cat.accent}`}
                  >
                    <Icon size={18} className="text-white" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold leading-tight">
                      {cat.title}
                    </h3>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-text-muted">
                      0{i + 1} / {skillCategories.length}
                    </p>
                  </div>
                </div>

                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.3 }}
                  variants={{
                    hidden: {},
                    visible: { transition: { staggerChildren: 0.04 } },
                  }}
                  className="flex flex-wrap gap-1.5"
                >
                  {cat.skills.map((s, idx) => (
                    <SkillBadge key={s} label={s} index={idx} />
                  ))}
                </motion.div>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
