# Amrix Forde

The website for Amrix Forde — a humanitarian organization operating under the
philosophy "Humanity Through Actions. Serve Others."

Built as a plain static site: HTML, CSS, and vanilla JavaScript. No build
step, no framework, no dependencies — open `docs/index.html` directly or
serve the `docs/` folder with any static file server.

All site files live under `docs/` because this repository's GitHub Pages
source is configured to build from that folder on this branch (Settings →
Pages → Source). Everything else in this section assumes `docs/` as the
working directory.

## Running locally

```bash
cd docs
python3 -m http.server 8080
```

Then open [http://localhost:8080](http://localhost:8080).

## Project structure

All paths below are relative to `docs/`.

- `*.html` — one file per page (`index.html`, `about.html`, `our-work.html`,
  `orphan-care.html`, `medical-aid.html`, `impact.html`, `stories.html`,
  `gallery.html`, `volunteer.html`, `donate.html`, `contact.html`,
  `transparency.html`, `404.html`). Header and footer markup is duplicated
  across pages (no templating layer), with the active nav item marked via
  `aria-current="page"`.
- `css/styles.css` — the entire design system: CSS custom properties for
  color/type/spacing tokens, then components (header, nav, buttons, cards,
  forms, accordion, donation selector, etc).
- `js/main.js` — all interactivity: sticky header, mobile nav drawer,
  accordion, story/gallery filters, donation amount selector, and form
  validation. No dependencies.
- `assets/favicon.svg` — the site's icon/logomark.
- `sitemap.xml`, `robots.txt` — static SEO files (update the domain in both
  if deploying somewhere other than amrixforde.org).
- `.nojekyll` — tells GitHub Pages to serve these files as-is instead of
  running them through Jekyll.

## Forms: no backend

This is a static site with no server, so the volunteer and contact forms
validate client-side and then open the visitor's email client via a
`mailto:` link pre-filled with their message (see `js/main.js`,
`initMailtoForm`). This is intentional — it is more honest than pretending
to submit to a server that doesn't exist. If a real backend/CRM is added
later, swap the `mailto:` step for a `fetch()` call to that endpoint.

The donate page similarly does not process real payments (no payment
provider is integrated). Submitting shows a clear explanation and a
"Contact Us Directly" fallback rather than faking a transaction.

## Content policy: no fabricated data

Per the organization's transparency commitments, this site never invents
statistics, testimonials, reports, or donor activity. Where verified content
doesn't exist yet (impact figures, stories, gallery photography, reports),
the UI shows an explicit, honest empty state instead of a placeholder
number or fake quote. To publish real content:

- **Stories**: duplicate a story card block in `stories.html`, add a
  matching `data-category` value, and remove/replace the empty state once
  at least one story exists.
- **Gallery**: same pattern in `gallery.html`'s `#galleryGrid`.
- **Impact figures / reports**: replace the empty-state blocks in
  `impact.html` / `transparency.html` with real, verified figures or
  `report-card` entries.

## Photography

No real photography exists yet, so imagery is a consistent documentary-style
duotone placeholder (the `.photo` / `.photo-1`–`.photo-6` classes in
`css/styles.css`) rather than stock photos or AI-generated faces. Replace
these `<div class="photo ...">` blocks with real `<img>` elements once
consent-cleared field photography is available, keeping a consistent crop,
color grade, and contrast treatment across the site.
