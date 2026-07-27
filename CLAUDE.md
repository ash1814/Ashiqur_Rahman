# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

Ashiqur Rahman's personal portfolio site, deployed via **GitHub Pages** at
`https://ash1814.github.io/Ashiqur_Rahman/`.

The site is a **hand-built static single-page portfolio** (`index.html` + `assets/`).
A `.nojekyll` file disables the GitHub Pages Jekyll build, so files are served
exactly as they are in the repo — there is no build step. There is no framework,
bundler, or dependencies; open `index.html` and it runs.

## Running locally

No build. Serve the folder over HTTP (needed so relative `assets/` paths and
`fetch`-free features resolve the same way GitHub Pages serves them):

```bash
python3 -m http.server 8000   # then open http://localhost:8000/
```

Opening `index.html` via `file://` mostly works too, but a local server matches production.

## Structure

- **`index.html`** — the entire single-page site. Sections in order, each an
  `id` target for the sticky nav: `#home` (hero), `#about`, `#work` (projects),
  `#experience`, `#contact`, plus footer. Content (bio, skills, projects,
  timeline, education/honors) is hard-coded here — edit the markup directly.
- **`assets/css/styles.css`** — all styling. The design system lives in the
  `:root` token block at the top (obsidian-navy surfaces, azure accent, type
  scale, spacing, radii). Change the palette/spacing there, not in individual
  rules. Fonts are Archivo (headings) + Space Grotesk (body), loaded from Google
  Fonts in the `<head>`.
- **`assets/js/main.js`** — vanilla JS (IIFE, no deps): sticky-nav shadow,
  mobile hamburger menu, hero role typewriter, `IntersectionObserver` scroll
  reveals (`.reveal` → `.in`), project category filters, and the contact form.
- **`404.html`** — standalone styled 404 (reuses `styles.css`). Because
  `.nojekyll` is present it must be plain HTML — do NOT re-add Jekyll front matter.
- **`my-photo.jpg`**, **`favicon.ico`** — referenced by relative path from `index.html`.

## Conventions that matter

- **Design tokens first.** Colors, spacing, radii, and fonts are CSS custom
  properties in `:root`. Reuse `var(--…)`; avoid raw hex in component rules so
  the theme stays consistent.
- **Icons are inline SVG**, not an icon font or emoji. Match the existing stroke
  style (`stroke-width="2"`, `stroke-linecap="round"`) when adding new ones.
- **Scroll-reveal:** any element given class `reveal` starts hidden and animates
  in when scrolled into view. New content that should animate needs that class;
  content that must always be visible must not.
- **Accessibility/motion:** the CSS honors `prefers-reduced-motion` (disables
  animations and the typewriter). Keep new animations behind the same guard and
  preserve visible `:focus-visible` outlines.
- **Contact form has no backend.** On submit, `main.js` validates the fields and
  opens a `mailto:` to `talk2ashiq@gmail.com` with the message pre-filled — no
  data is sent or stored. To switch to a hosted handler (e.g. Formspree), replace
  the submit handler's `mailto` construction with a `fetch` POST to the endpoint.
- **The X/Twitter social link** in the contact section is a placeholder
  (`https://twitter.com/`) marked with a `TODO` comment — update the `href` with
  the real handle.
- **Responsive breakpoints** (see bottom of `styles.css`): 900px (stack two-column
  grids) and 720px (mobile nav → hamburger). Test changes at ~390px and desktop.

## Legacy Jekyll files (inactive)

`_config.yml`, `_layouts/`, `_includes/`, `css/`, and `index.md` are the previous
Jekyll "Remple" resume template. With `.nojekyll` in place **they are no longer
built or served** — `index.html` is the live front page. They remain in git
history/README as reference. Don't edit them expecting site changes; edit
`index.html` and `assets/` instead. `index.md` still holds the source résumé text
that the portfolio content was derived from.
