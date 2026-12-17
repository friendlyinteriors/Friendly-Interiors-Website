# Project memory

## Product intent & audience

- Project: "Friendly Interiors" — imported static website for an interior design business.
- Pages: `index.html` (homepage), `services.html`, `projects.html`, `studio.html`, `contact.html`.
- Homepage sections: hero slideshow, services, projects, process.
- Site must be viewable in Bolt Preview with `index.html` as homepage; preservation of all existing files, images, styling, and pages is a standing constraint.
- Owner requested a modernized homepage only; other pages untouched.
- Owner's follow-up request: photos should look "very clear and modern" — i.e., bright, full-color, un-muted imagery.

## Brand personality & voice

- Friendly, approachable tone consistent with the name; refined, editorial, professional interior-design presentation.
- Photography is central to the brand feel — owner wants it crisp and vibrant, not moody/darkened.

## Visual design & UX direction

- Base palette: warm ivory/gold with serif headings.
- Homepage typography: Fraunces (headings/numerals) + Inter (body), homepage-only; homepage marked via class/attribute so all modernization CSS is homepage-scoped.
- Applied homepage upgrades (homepage-scoped CSS appended after existing styles + small script additions):
  - Cinematic hero: near full-screen, centered copy, graded light overlay, slow Ken Burns zoom-pan on slideshow images. Hero overlay since lightened so photos read bright while headline text stays legible.
  - Refined cards (service/project/process/metric): hover lift, gold border glow, deeper shadow; project titles draw a gold underline on hover.
  - Scroll-in reveals with staggered delays for same-row items.
  - All animations respect `prefers-reduced-motion` and run only on the homepage.
- Photo treatment (latest pass): legacy styling muted/desaturated photos and added a darkening wash on project/gallery images; neutralized for homepage via appended override pass — photos now full color/brightness with slight clarity boost, no darkening overlay. Hover zoom retained without dulling. Hero imagery no longer heavily shaded.
- Static multi-page site with shared `style.css` and `script.js`; `images/` holds all photography — no modifications to files themselves.
- Navigation: Services, Projects, Our Studio, Contact. Light JS interactions only.

## Decisions, constraints & rationale

- Plain static HTML/CSS/JS — no build step, no framework.
- Preview required a minimal `package.json` plus a preview server tool — the only two additions permitted.
- Do not modify, delete, overwrite, or redesign any pre-existing content, images, styling, or pages other than the homepage upgrade.
- All changes are homepage-scoped, layered as appended override passes rather than editing existing rules (minimizes risk to other pages).
- Prefer appending new override passes for each visual adjustment; never edit existing rules directly.

## Open questions & assumptions

- Homepage modernization + photo clarity pass complete pending owner review; possible tuning of photo brightness or hero text contrast.
- No build tooling or CMS inferred; confirm if the owner later wants dynamic features.
- No authentication or secure storage involved so far.