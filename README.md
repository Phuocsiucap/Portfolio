# Nguyen Van Phuoc — Backend Developer Portfolio

A bilingual (English and Vietnamese) portfolio built with React 18, TypeScript and Vite.

## What it shows

- Four projects: HotelSonar, AI Social Content, CinePass and Finance Core.
- A system flow, sample code and a small interactive demo for each project. The demos run in the browser and do not call the real services.
- Skills, work experience, education and awards.

## Project structure

- `src/data/portfolioData.ts`: profile, project and skill content in both languages.
- `src/App.tsx`: page layout, hero and contact copy, and the language switch.
- `src/components/ProjectShowcase.tsx`: system flows, sample code and demos.
- `src/components/CosmicHeroTitle.tsx`, `src/components/CosmicWaterBackdrop.tsx`: hero lettering and background.
- `src/styles.css`: colors, components and responsive layout.

## Development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```
