# Project memory

## Product intent & audience

- Project: "Friendly Interiors" — imported static website for an interior design business.
- Pages: `index.html` (homepage), `services.html`, `projects.html`, `studio.html`, `contact.html`.
- Homepage sections: hero slideshow, services, projects, process.
- Owner wants the site viewable in Bolt Preview with `index.html` as the homepage; preservation of all existing files, images, styling, and pages is a standing constraint.
- Owner requested a modernized homepage only: new typography, cinematic hero, refined cards, scroll-in animations — other pages untouched.

## Brand personality & voice

- Friendly, approachable tone consistent with the name; refined, editorial, professional interior-design presentation.

## Visual design & UX direction

- Base palette: warm ivory/gold with serif headings.
- Homepage typography: Fraunces (headings/numerals) + Inter (body), loaded on the homepage only; homepage marked via class/attribute so all modernization CSS is homepage-scoped.
- Applied homepage upgrades (homepage-scoped CSS appended after existing styles + small script addition):
  - Cinematic hero: taller (near full-screen), centered copy, richer graded light overlay, slow Ken Burns zoom-pan on slideshow images.
  - Refined cards (service/project/process/metric): hover lift, gold border glow, deeper shadow; project titles draw a gold underline on hover.
  - Scroll-in reveals: sections/cards/photos rise into view with staggered delays for items in the same row.
  - All animations respect `prefers-reduced-motion` and run only on the homepage.
- Static multi-page site with shared `style.css` and `script.js`; `images/` holds all photography — no modifications allowed.
- Navigation: Services, Projects, Our Studio, Contact. Light JS interactions only.

## Decisions, constraints & rationale

- Plain static HTML/CSS/JS — no build step, no framework.
- Preview required a minimal `package.json` plus a preview server tool — the only two additions permitted.
- All five pages and images verified via a test render; temporary build output removed afterward.
- Do not modify, delete, overwrite, or redesign any pre-existing content, images, styling, or pages other than the homepage upgrade.
- Homepage upgrade was staged: fonts + homepage marker first, then hero/cards/animations appended as a homepage-scoped stylesheet section and script addition; site builds cleanly after both stages.
- Modernization CSS is appended as new layered passes rather than editing existing rules, minimizing risk to other pages.

## Open questions & assumptions

- Homepage modernization is complete pending owner review; possible follow-up tuning (hero height, animation subtlety/boldness).
- No build tooling or CMS inferred; confirm if the owner later wants dynamic features.
- No authentication or secure storage involved in this project so far.