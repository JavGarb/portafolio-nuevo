# JAVIER — BEYOND THE INTERFACE

Personal portfolio built as a static React application. Stage 2 establishes the visual system and the chapter-based interface structure. Project case studies, personal biography and verified experience data are not included yet.

## Requirements

- Node.js 22.12 or newer
- npm

## Development

```sh
npm install
npm run dev
```

## Checks

```sh
npm test
npm run typecheck
npm run lint
npm run build
```

## Current structure

```text
src/
├── App.tsx
├── App.css
├── App.test.tsx
├── index.css
├── main.tsx
├── components/
│   ├── ChapterSection.tsx
│   ├── SiteNavigation.tsx
│   ├── SiteNavigation.css
│   ├── ThresholdMembrane.tsx
│   └── ThresholdMembrane.css
├── sections/
│   ├── ExperienceSections.tsx
│   └── PortfolioSections.css
└── test/
    └── setup.ts
```

The stage is intentionally driven by CSS and React state. The threshold membrane is a decorative, pointer-reactive CSS silhouette; it does not block navigation. Three.js, React Three Fiber, Drei and GSAP are intentionally absent until their stages.

Font licenses are kept in `public/licenses/`. They are part of the distributed assets, not additional project documentation.

Add feature folders when those features are introduced; do not pre-create empty directories.
