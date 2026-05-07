# Shubham Kumar Prajapati — Portfolio

Personal portfolio for **Shubham Kumar Prajapati** — Full Stack Developer & Technical Team Lead.
Built with **Vite + React + Tailwind CSS + Framer Motion**.

## Quick start

```bash
npm install
npm run dev          # http://localhost:5173
npm run build        # production bundle into ./dist
npm run preview      # preview production bundle locally
npm run lint         # ESLint check
```

Node 18+ recommended.

## Project structure

```
src/
  components/
    layout/      Navbar, Footer, ScrollProgress, BackToTop
    sections/    Hero, About, Skills, Experience, Projects, Leadership, Contact
    ui/          Reusable primitives (GradientButton, GlassCard, ProjectCard, …)
    effects/     AnimatedGrid, Spotlight, CustomCursor
  data/          Content as plain JS objects (personal, skills, projects, …)
  hooks/         useActiveSection, useScrollLock, useReducedMotion
  utils/         Framer Motion variants + smooth-scroll helper
public/
  resume.pdf     Served at /resume.pdf for the Download CTA
  favicon.svg
  og-image.svg
```

## Editing content

All copy lives in `src/data/`. To update bio, projects, skills, or experience, edit the matching `.js` file — components re-render automatically.

| File | What it controls |
|---|---|
| `data/personal.js` | Name, tagline, intro, socials, resume URL |
| `data/skills.js` | Skill categories + items |
| `data/experience.js` | Roles for the timeline |
| `data/projects.js` | Featured project cards |
| `data/stats.js` | Animated stat counters + leadership pillars |
| `data/navigation.js` | Navbar anchor list |

## Contact form (EmailJS)

The contact form uses [EmailJS](https://www.emailjs.com/) so it works without a backend.
Set these env vars in a `.env` file at the repo root (Vite picks them up at build time):

```
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

Without these, the form gracefully falls back to a `mailto:` link.

## Deploy

This is a static SPA — `npm run build` outputs `./dist`, deployable anywhere.

- **Vercel** — import the repo, framework preset *Vite*. No config needed. Add EmailJS env vars in project settings.
- **Netlify** — build command `npm run build`, publish directory `dist`.
- **GitHub Pages** — use a workflow that runs `npm run build` and publishes `dist`.

## Design notes

- **Theme**: dark, with violet → fuchsia → cyan primary gradient and emerald → cyan secondary.
- **Typography**: Space Grotesk (display) · Inter (body) · JetBrains Mono (code/badges).
- **Motion**: Framer Motion. All on-scroll animations respect `prefers-reduced-motion`.
- **Custom cursor**: enabled on pointer-fine devices; auto-disables on touch and reduced-motion.
- **Performance**: vendor chunking for React + Framer; preconnected Google Fonts; one weight per family.
