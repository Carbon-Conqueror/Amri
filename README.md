# Amrix Forde

The website for Amrix Forde — a humanitarian organization operating under the
philosophy "Humanity Through Actions. Serve Others."

Built with Next.js 16 (App Router), TypeScript, and Tailwind CSS.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

- `src/app` — routes (App Router), one folder per page, plus `sitemap.ts`,
  `robots.ts`, `not-found.tsx`, and `error.tsx`.
- `src/app/api` — form-submission route handlers (`/api/contact`,
  `/api/volunteer`). Both validate input, rate-limit, and include an
  integration point where a real CRM/email service should be wired in.
- `src/components` — the shared design-system component library (Header,
  Footer, Hero, Button, forms, cards, etc.).
- `src/lib/content.ts` — all site copy and structured content in one place.
  Program pages, values, and nav are generated from here.
- `src/lib/fonts.ts` — Libre Baskerville (serif) + Manrope (sans) via
  `next/font`.

## Content policy: no fabricated data

Per the organization's transparency commitments, this site never invents
statistics, testimonials, reports, or donor activity. Where verified content
doesn't exist yet (impact figures, stories, gallery photography, reports),
the UI shows an explicit, honest empty state instead of a placeholder
number or fake quote. Populate `src/lib/content.ts` (`impactMetrics`,
`stories`, `galleryItems`, `reports`) as real, verified content becomes
available — the UI will render it automatically.

## Photography

No real photography exists yet, so imagery is a consistent documentary-style
duotone placeholder (`PhotoPlaceholder` component) rather than stock photos
or AI-generated faces. Replace these with real, consent-cleared field
photography as it becomes available — see Photography Direction in the
brand brief for treatment guidelines (consistent crop, color grading,
contrast).

## Scripts

- `npm run dev` — start the dev server
- `npm run build` — production build
- `npm run start` — run the production build
- `npm run lint` — ESLint
