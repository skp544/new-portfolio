import { Github, Linkedin, Mail } from 'lucide-react';
import { personal } from '../../data/personal';
import { navItems } from '../../data/navigation';
import { smoothScrollTo } from '../../utils/motion';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-border-subtle bg-bg-elevated/40 backdrop-blur-md">
      <div className="container-page grid gap-10 py-16 sm:grid-cols-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-grad-primary font-display text-sm font-bold text-white">
              S
            </span>
            <span className="font-display text-base font-semibold text-text-primary">
              {personal.name}
            </span>
          </div>
          <p className="mt-4 max-w-xs text-sm text-text-muted">
            Building scalable, AI-powered, real-time systems for enterprise.
          </p>
        </div>

        <div>
          <h4 className="font-mono text-xs uppercase tracking-[0.3em] text-text-muted">
            Navigate
          </h4>
          <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
            {navItems.map((n) => (
              <li key={n.id}>
                <button
                  onClick={() => smoothScrollTo(n.id)}
                  className="text-text-muted transition-colors hover:text-text-primary"
                  data-cursor="hover"
                >
                  {n.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-mono text-xs uppercase tracking-[0.3em] text-text-muted">
            Connect
          </h4>
          <div className="mt-4 flex gap-3">
            <SocialIcon href={personal.socials.github} label="GitHub" Icon={Github} />
            <SocialIcon
              href={personal.socials.linkedin}
              label="LinkedIn"
              Icon={Linkedin}
            />
            <SocialIcon href={personal.socials.email} label="Email" Icon={Mail} />
          </div>
        </div>
      </div>

      <div className="border-t border-border-subtle">
        <div className="container-page flex flex-col items-center justify-between gap-3 py-6 text-xs text-text-muted sm:flex-row">
          <p>© {year} {personal.name}. All rights reserved.</p>
          <p className="font-mono">
            Crafted with React · Tailwind · Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
}

function SocialIcon({ href, label, Icon }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-border-subtle bg-white/[0.03] text-text-primary transition-all duration-300 hover:border-accent-violet/60 hover:bg-white/[0.06] hover:shadow-glow"
      data-cursor="hover"
    >
      <Icon size={16} />
    </a>
  );
}
