# Golu Kumar — Minimalist Glassmorphism Portfolio

A modular React + TypeScript + Tailwind CSS v4 + Framer Motion portfolio designed first in Figma and built with frosted glassmorphism, blurred ambient mesh orbs, and clean editorial typography (`Geist` + `Instrument Serif`).

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## How to Manage & Update Content

Everything is separated into clean, easy-to-edit files:

- **`src/data/portfolio.ts`** — Single source of truth for your name, email, phone, GitHub URL, LinkedIn URL, metrics, projects, live links, internship experience, education, skills, leadership, and certifications.
- **`public/resumes/`** — Drop your exported PDF files here so the **Download Resume** button works immediately:
  - `public/resumes/Golu_Kumar_Software_Resume.pdf`
  - `public/resumes/Golu_Kumar_Robotics_Resume.pdf`
- **`src/components/ui/`** — Reusable glass primitives (`GlassCard`, `GlassTag`, `ActionButton`, `StatusBadge`, `ResumeDownloadButton`, `ProjectPreview`).
- **`src/components/layout/`** — `AmbientBackground`, `Navbar`, and `Footer`.
- **`src/components/sections/`** — `Hero`, `Projects`, `About`, `Skills`, and `Contact`.

### Adding a New Project or Live Demo Link

Open `src/data/portfolio.ts` and edit or append an item in `PROJECTS`:

```ts
{
  id: 'my-project',
  title: 'Project Name',
  year: '2026',
  badge: 'Live App',
  summary: 'Short 1–2 sentence description.',
  highlights: ['Key achievement 1', 'Key achievement 2'],
  category: 'Full-Stack',
  tags: ['React', 'TypeScript'],
  githubUrl: 'https://github.com/gooolu-git/repo-name',
  liveUrl: 'https://your-demo-link.vercel.app',
  liveLabel: 'Live Demo',
  featuredSpan: 'wide',
  previewType: 'placement',
}
```
