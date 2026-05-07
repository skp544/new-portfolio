import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, Download } from 'lucide-react';
import { navItems } from '../../data/navigation';
import { personal } from '../../data/personal';
import { useActiveSection } from '../../hooks/useActiveSection';
import { useScrollLock } from '../../hooks/useScrollLock';
import { smoothScrollTo } from '../../utils/motion';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(navItems.map((n) => n.id));
  useScrollLock(open);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (id) => {
    setOpen(false);
    smoothScrollTo(id);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'border-b border-border-subtle bg-bg-base/70 backdrop-blur-xl'
            : 'bg-transparent'
        }`}
      >
        <div className="container-page flex h-16 items-center justify-between sm:h-20">
          <button
            onClick={() => handleNav('home')}
            className="group flex items-center gap-2"
            data-cursor="hover"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-grad-primary font-display text-sm font-bold text-white shadow-glow">
              S
            </span>
            <span className="hidden font-display text-sm font-semibold text-text-primary sm:inline">
              Shubham<span className="text-text-muted">.dev</span>
            </span>
          </button>

          <nav className="hidden md:flex">
            <ul className="flex items-center gap-1 rounded-full border border-border-subtle bg-white/[0.03] px-2 py-1.5 backdrop-blur-md">
              {navItems.map((item) => {
                const isActive = active === item.id;
                return (
                  <li key={item.id} className="relative">
                    <button
                      onClick={() => handleNav(item.id)}
                      className={`relative rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-300 ${
                        isActive ? 'text-white' : 'text-text-muted hover:text-text-primary'
                      }`}
                      data-cursor="hover"
                    >
                      {isActive ? (
                        <motion.span
                          layoutId="nav-pill"
                          className="absolute inset-0 -z-10 rounded-full bg-grad-primary opacity-90 shadow-glow"
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        />
                      ) : null}
                      {item.label}
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <a
              href={personal.resumeUrl}
              download
              className="inline-flex items-center gap-2 rounded-full border border-border-strong px-4 py-2 text-xs font-medium text-text-primary transition-all duration-300 hover:border-accent-cyan/60 hover:bg-white/[0.04]"
              data-cursor="hover"
            >
              <Download size={14} /> Resume
            </a>
          </div>

          <button
            className="rounded-lg border border-border-subtle p-2 text-text-primary md:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            data-cursor="hover"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-bg-base/90 backdrop-blur-xl md:hidden"
            onClick={() => setOpen(false)}
          >
            <motion.nav
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ delay: 0.05 }}
              className="container-page pt-24"
              onClick={(e) => e.stopPropagation()}
            >
              <ul className="flex flex-col gap-2">
                {navItems.map((item, i) => (
                  <motion.li
                    key={item.id}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.06 * i }}
                  >
                    <button
                      onClick={() => handleNav(item.id)}
                      className={`flex w-full items-center justify-between rounded-2xl border border-border-subtle bg-white/[0.03] px-5 py-4 text-left font-display text-lg font-semibold transition-colors ${
                        active === item.id ? 'text-gradient' : 'text-text-primary'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="font-mono text-xs text-text-muted">
                        0{i + 1}
                      </span>
                    </button>
                  </motion.li>
                ))}
              </ul>

              <a
                href={personal.resumeUrl}
                download
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-grad-primary px-6 py-3 text-sm font-medium text-white shadow-glow"
              >
                <Download size={16} /> Download Resume
              </a>
            </motion.nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
