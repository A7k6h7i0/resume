# RScard — Material Design Resume & CV Theme

A modern replica of the **RScard** ThemeForest resume/CV vCard theme, rebuilt with a modern stack:

- **Next.js 16** (App Router)
- **React 19** + **TypeScript**
- **Tailwind CSS 4**
- **Framer Motion** (animations & transitions)

## Features

- Fixed sidebar navigation with active section tracking
- Material Design UI (cyan primary, card shadows, clean typography)
- **About** — profile hover image swap, info grid, download CV
- **Skills** — animated progress bars
- **Interests** — icon grid
- **Services** — hover-animated service cards
- **Experience & Education** — vertical timelines
- **Portfolio** — category filter + lightbox popup
- **References** — auto-rotating testimonial slider
- **Statistics** — animated counters
- **Blog** — post cards with images
- **Clients** — logo grid
- **Pricing** — three-tier pricing cards
- **Calendar** — availability calendar with busy days
- **Contact** — validated form + OpenStreetMap embed
- Fully **responsive** (mobile drawer nav + desktop sidebar)
- Working images via **Unsplash** (no broken demo links)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

## Customize Content

Edit `src/data/content.ts` to update profile info, sections, portfolio items, blog posts, pricing, and more.

## Project Structure

```
src/
├── app/              # Next.js pages & global styles
├── components/
│   ├── layout/       # Sidebar, mobile header
│   ├── sections/     # All resume sections
│   └── ui/           # Reusable UI (progress bars, lightbox, etc.)
├── data/             # Content configuration
├── hooks/            # Active section scroll spy
└── lib/              # Utilities
```

## Note on Windows Paths

If your project folder contains `&` in the path (e.g. `Resume & CV Themes`), npm scripts use `node ./node_modules/next/dist/bin/next` directly to avoid shell parsing issues.
