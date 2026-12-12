# Alejandro Arouesty — Portfolio

Personal portfolio at https://alejandroarouesty.com, built with Astro and Tailwind CSS v4. Zero client-side framework: only two small inline scripts (mobile menu, contact form).

## Editing content

All copy lives in `src/data/site.ts` (profile, experience, projects, skills, links). Components only render that data.

## Structure

```
src/
├── data/site.ts            # Single source of truth for content
├── layouts/Layout.astro    # HTML shell, meta tags, scroll reveal
├── styles/global.css       # Design tokens + shared utilities (btn, link, tag, eyebrow)
├── components/
│   ├── Section.astro       # Shared section shell (label + content grid)
│   ├── TagList.astro       # Reusable pill list
│   ├── Navigation.astro  Hero.astro  About.astro  Experience.astro
│   ├── Projects.astro    Skills.astro  Contact.astro  Footer.astro
└── pages/
    ├── index.astro
    └── play/quetzal.astro  # Browser build of Quetzal Engine
```

## Commands

| Command           | Action                         |
| ----------------- | ------------------------------ |
| `npm run dev`     | Dev server at `localhost:4321` |
| `npm run build`   | Production build to `./dist/`  |
| `npm run preview` | Preview the build              |
