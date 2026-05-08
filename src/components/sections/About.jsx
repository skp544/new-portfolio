import { motion } from 'framer-motion';
import { Cpu, Network, Cloud, Brain } from 'lucide-react';
import { personal } from '../../data/personal';
import { SectionHeading } from '../ui/SectionHeading';
import { fadeUp, stagger, viewportOnce } from '../../utils/motion';

const pillars = [
  { Icon: Cpu, label: 'System Architecture' },
  { Icon: Network, label: 'Real-Time Systems' },
  { Icon: Brain, label: 'AI Integration' },
  { Icon: Cloud, label: 'Cloud Infrastructure' },
];

export function About() {
  return (
    <section id="about" className="section-spacing relative">
      <div className="container-page">
        <SectionHeading
          eyebrow="About"
          title="Engineer who"
          accent="ships systems."
          description="Senior-leaning full-stack engineer with hands-on architecture and team leadership across enterprise platforms."
        />

        <motion.div
          variants={stagger(0.1, 0.12)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]"
        >
          {/* LEFT: portrait photo */}
          <motion.div variants={fadeUp} className="flex justify-center lg:justify-start">
            <div className="relative">
              <div className="absolute -inset-4 rounded-full bg-grad-primary opacity-30 blur-2xl" />
              <div className="relative h-64 w-64 overflow-hidden rounded-full border-2 border-border-strong p-0 shadow-card sm:h-72 sm:w-72">
                <img
                  src="/skp.jpeg"
                  alt={personal.name}
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <div className="absolute -bottom-2 -right-2 rounded-full border border-border-strong bg-bg-elevated px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest text-accent-cyan">
                Available
              </div>
            </div>
          </motion.div>

          {/* RIGHT: copy + chips + pillars */}
          <motion.div variants={fadeUp} className="flex flex-col gap-6">
            <p className="text-base leading-relaxed text-text-primary sm:text-lg">
              I'm a Full Stack Developer and Acting Team Lead at{' '}
              <span className="text-gradient font-semibold">Systaldyn Consultancy</span>,
              where I architect and ship enterprise-grade platforms from the ground up. My
              work spans real-time monitoring pipelines, AI-powered analytics dashboards,
              and high-performance backend systems deployed on AWS.
            </p>
            <p className="text-base leading-relaxed text-text-muted sm:text-lg">
              I care about systems that survive production load, codebases that remain
              maintainable as teams scale, and shipping features that move the business
              forward. Comfortable owning the full lifecycle — requirements, architecture,
              backend, frontend, deployment, mentorship.
            </p>

            {/* Highlight chips */}
            <div className="flex flex-wrap gap-2 pt-2">
              {personal.highlights.map((h) => (
                <span
                  key={h}
                  className="inline-flex items-center rounded-full border border-border-subtle bg-white/[0.04] px-3 py-1.5 font-mono text-xs text-text-primary"
                >
                  {h}
                </span>
              ))}
            </div>

            {/* Pillars */}
            <div className="grid grid-cols-2 gap-3 pt-4 sm:grid-cols-4">
              {pillars.map(({ Icon, label }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                  className="flex flex-col items-start gap-2 rounded-xl glass bg-grad-card p-4 transition-colors hover:border-accent-violet/40"
                >
                  <Icon size={18} className="text-accent-cyan" />
                  <span className="text-xs font-medium text-text-primary">{label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
