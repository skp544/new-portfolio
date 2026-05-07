import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Download, ArrowDown, Sparkles } from 'lucide-react';
import { personal } from '../../data/personal';
import { GradientButton } from '../ui/GradientButton';
import { RotatingText } from '../ui/RotatingText';
import { AnimatedGrid } from '../effects/AnimatedGrid';
import { Spotlight } from '../effects/Spotlight';
import { fadeUp, stagger, viewportOnce } from '../../utils/motion';
import { smoothScrollTo } from '../../utils/motion';

export function Hero() {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden pt-20"
    >
      <AnimatedGrid />
      <Spotlight />

      <div className="container-page relative z-10 grid items-center gap-16 py-16 lg:grid-cols-[1.3fr_1fr]">
        {/* LEFT: text */}
        <motion.div
          variants={stagger(0.1, 0.1)}
          initial="hidden"
          animate="visible"
          className="flex flex-col gap-8"
        >
          <motion.span
            variants={fadeUp}
            className="inline-flex w-fit items-center gap-2 rounded-full border border-border-subtle bg-white/[0.04] px-4 py-1.5 font-mono text-xs text-text-primary backdrop-blur-md"
          >
            <Sparkles size={12} className="text-accent-cyan" />
            Available for senior full-stack & tech-lead roles
          </motion.span>

          <motion.div variants={fadeUp} className="flex flex-col gap-3">
            <span className="font-mono text-sm uppercase tracking-[0.3em] text-text-muted">
              Hi, I'm
            </span>
            <h1 className="font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
              {personal.name.split(' ').map((word, i, arr) =>
                i === arr.length - 1 ? (
                  <span key={i} className="text-gradient">
                    {word}
                  </span>
                ) : (
                  <span key={i}>{word} </span>
                )
              )}
            </h1>
          </motion.div>

          <motion.h2
            variants={fadeUp}
            className="font-display text-2xl font-medium leading-tight sm:text-3xl lg:text-4xl"
          >
            <span className="text-text-muted">I'm a </span>
            <RotatingText items={personal.roles} />
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="max-w-2xl text-base leading-relaxed text-text-muted sm:text-lg"
          >
            {personal.intro}
          </motion.p>

          <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-3 pt-2">
            <GradientButton variant="primary" onClick={() => smoothScrollTo('projects')}>
              View Projects
            </GradientButton>
            <GradientButton
              as="a"
              href={personal.resumeUrl}
              download
              variant="outline"
              icon={Download}
            >
              Download Resume
            </GradientButton>
            <GradientButton variant="ghost" onClick={() => smoothScrollTo('contact')}>
              Contact Me
            </GradientButton>
          </motion.div>

          <motion.div variants={fadeUp} className="flex items-center gap-3 pt-2">
            <SocialPill href={personal.socials.github} label="GitHub" Icon={Github} />
            <SocialPill href={personal.socials.linkedin} label="LinkedIn" Icon={Linkedin} />
            <SocialPill href={personal.socials.email} label="Email" Icon={Mail} />
          </motion.div>
        </motion.div>

        {/* RIGHT: ambient orb / code-card */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="relative hidden lg:block"
        >
          <CodeCard />
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.button
        onClick={() => smoothScrollTo('about')}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-text-muted"
        aria-label="Scroll to about"
      >
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity }}
          className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em]"
        >
          Scroll <ArrowDown size={14} />
        </motion.span>
      </motion.button>
    </section>
  );
}

function SocialPill({ href, label, Icon }) {
  return (
    <a
      href={href}
      aria-label={label}
      target="_blank"
      rel="noreferrer"
      className="group flex h-11 w-11 items-center justify-center rounded-full border border-border-subtle bg-white/[0.04] text-text-primary backdrop-blur-md transition-all duration-300 hover:border-accent-violet/60 hover:bg-white/[0.08] hover:shadow-glow"
      data-cursor="hover"
    >
      <Icon size={16} />
    </a>
  );
}

function CodeCard() {
  return (
    <div className="relative">
      <div className="absolute -inset-6 rounded-3xl bg-grad-primary opacity-30 blur-3xl" />

      <div className="relative overflow-hidden rounded-3xl glass bg-grad-card p-1 shadow-glow">
        <div className="rounded-[20px] bg-bg-elevated p-5">
          <div className="flex items-center gap-2 border-b border-border-subtle pb-3">
            <span className="h-2.5 w-2.5 rounded-full bg-red-500/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-green-500/70" />
            <span className="ml-3 font-mono text-[11px] text-text-muted">
              shubham.profile.ts
            </span>
          </div>
          <pre className="mt-4 font-mono text-[12px] leading-relaxed text-text-muted">
{`const engineer = {
  name: `}<span className="text-accent-cyan">{`'Shubham K. Prajapati'`}</span>{`,
  role: `}<span className="text-accent-cyan">{`'Acting Team Lead'`}</span>{`,
  stack: [`}<span className="text-accent-violet">{`'React'`}</span>{`, `}<span className="text-accent-violet">{`'Node'`}</span>{`,
          `}<span className="text-accent-violet">{`'Python'`}</span>{`, `}<span className="text-accent-violet">{`'AWS'`}</span>{`],
  passions: [
    `}<span className="text-accent-emerald">{`'real-time systems'`}</span>{`,
    `}<span className="text-accent-emerald">{`'AI integration'`}</span>{`,
    `}<span className="text-accent-emerald">{`'blockchain'`}</span>{`,
  ],
  status: `}<span className="text-accent-fuchsia">{`'shipping'`}</span>{`,
};`}
          </pre>
        </div>
      </div>
    </div>
  );
}
