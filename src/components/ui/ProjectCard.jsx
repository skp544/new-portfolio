import { useId } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, ArrowUpRight } from 'lucide-react';
import { SkillBadge } from './SkillBadge';

export function ProjectCard({ project, index = 0 }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      className="group relative flex flex-col overflow-hidden rounded-3xl glass bg-grad-card transition-all duration-500 hover:shadow-glow"
    >
      {/* Visual header — abstract gradient with architecture-inspired SVG */}
      <div className="relative h-48 overflow-hidden border-b border-border-subtle sm:h-56">
        <div className={`absolute inset-0 bg-gradient-to-br ${project.accent} opacity-30`} />
        <div className="absolute inset-0 grid-bg opacity-40 mask-radial" />
        <ProjectArt />

        <div className="absolute left-5 top-5 inline-flex items-center rounded-full border border-white/15 bg-black/30 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-white/80 backdrop-blur-md">
          {project.category}
        </div>

        <div className="absolute bottom-5 right-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/40 text-white backdrop-blur-md transition-transform duration-300 group-hover:rotate-45">
          <ArrowUpRight size={18} />
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-6 sm:p-8">
        <div>
          <h3 className="font-display text-2xl font-bold leading-tight">{project.title}</h3>
          <p className="mt-1 text-sm text-accent-cyan/90">{project.subtitle}</p>
        </div>

        <p className="text-sm leading-relaxed text-text-muted">{project.description}</p>

        <ul className="space-y-1.5 text-sm text-text-primary/90">
          {project.highlights.map((h) => (
            <li key={h} className="flex gap-2.5">
              <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-grad-primary" />
              <span>{h}</span>
            </li>
          ))}
        </ul>

        <div className="mt-2 flex flex-wrap gap-2">
          {project.stack.map((s, i) => (
            <SkillBadge key={s} label={s} index={i} />
          ))}
        </div>

        <div className="mt-auto flex items-center gap-3 pt-2">
          {project.links.demo ? (
            <a
              href={project.links.demo}
              className="inline-flex items-center gap-2 rounded-full bg-grad-primary px-4 py-2 text-xs font-medium text-white shadow-glow transition-transform duration-300 hover:scale-[1.03]"
              target="_blank"
              rel="noreferrer"
            >
              <ExternalLink size={14} /> Live
            </a>
          ) : null}
          {!project.links.demo && !project.links.github ? (
            <span className="inline-flex items-center rounded-full border border-border-subtle bg-white/[0.03] px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest text-text-muted">
              Enterprise · NDA
            </span>
          ) : null}
        </div>
      </div>
    </motion.article>
  );
}

/* Abstract architecture-inspired SVG art per card */
function ProjectArt() {
  const uid = useId();
  return (
    <svg
      className="absolute inset-0 h-full w-full opacity-70"
      viewBox="0 0 400 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <defs>
        <linearGradient id={`stroke-${uid}`} x1="0" y1="0" x2="400" y2="200">
          <stop offset="0" stopColor="#fff" stopOpacity="0.6" />
          <stop offset="1" stopColor="#fff" stopOpacity="0.05" />
        </linearGradient>
      </defs>

      {/* nodes */}
      <g stroke={`url(#stroke-${uid})`} strokeWidth="1.2" fill="none">
        <circle cx="80" cy="60" r="16" />
        <circle cx="200" cy="100" r="22" />
        <circle cx="320" cy="50" r="14" />
        <circle cx="120" cy="150" r="12" />
        <circle cx="290" cy="160" r="18" />
        <line x1="80" y1="60" x2="200" y2="100" />
        <line x1="200" y1="100" x2="320" y2="50" />
        <line x1="200" y1="100" x2="120" y2="150" />
        <line x1="200" y1="100" x2="290" y2="160" />
        <line x1="320" y1="50" x2="290" y2="160" />
      </g>

      {/* glowing center node */}
      <circle cx="200" cy="100" r="4" fill="#fff" opacity="0.9" />
    </svg>
  );
}
