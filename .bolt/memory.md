# Project memory

## Product intent & audience

- Project: "Friendly Interiors" — imported static website for an interior design business.
- Pages: `index.html` (homepage), `services.html`, `projects.html`, `studio.html`, `contact.html`.
- Homepage sections: hero slideshow, services, projects, process.
- Site must be viewable in Bolt Preview with `index.html` as homepage; preservation of all existing files, images, styling, and pages is a standing constraint.
- Owner modernized the homepage only; other pages untouched.
- Owner later uploaded a QR code image identified as their Google review link; wants a "Leave us a Google review" section so visitors can scan it, planned for homepage and contact page with mobile-friendly layout. QR image not yet present in project files; awaiting re-upload before adding.

## Brand personality & voice

- Friendly, approachable tone consistent with the name; refined, editorial, professional interior-design presentation.
- Photography is central to the brand feel — owner wants it crisp and vibrant, not moody/darkened.

## Visual design & UX direction

- Base palette: warm ivory/gold with serif headings.
- Homepage typography: Fraunces (headings/numerals) + Inter (body), homepage-only; homepage marked via class/attribute so all modernization CSS is homepage-scoped.
- Applied homepage upgrades (homepage-scoped CSS appended after existing styles + small script additions):
  - Cinematic hero: near full-screen, centered copy, graded light overlay, slow Ken Burns zoom-pan on slideshow images; overlay lightened so photos read bright while headline stays legible.
  - Refined cards (service/project/process/metric): hover lift, gold border glow, deeper shadow; project titles draw a gold underline on hover.
  - Scroll-in reveals with staggered delays for same-row items.
  - All animations respect `prefers-reduced-motion` and run only on the homepage.
- Photo treatment: legacy styling muted/desaturated photos with darkening wash; neutralized on homepage via appended override pass — full color/brightness, slight clarity boost, no darkening overlay, hover zoom retained, hero imagery no longer shaded.
- Static multi-page site with shared `style.css` and `script.js`; `images/` holds all photography — no modifications to files themselves.
- Navigation: Services, Projects, Our Studio, Contact. Light JS interactions only.
- Any review-QR section should follow the same homepage-scoped, appended-override pattern and match the ivory/gold aesthetic.

## Decisions, constraints & rationale

- Plain static HTML/CSS/JS — no build step, no framework.
- Preview required a minimal `package.json` plus a preview server tool — the only two additions permitted.
- Do not modify, delete, overwrite, or redesign any pre-existing content, images, styling, or pages other than the homepage upgrade.
- All changes are homepage-scoped, layered as appended override passes rather than editing existing rules (minimizes risk to other pages).
- Prefer appending new override passes for each visual adjustment; never edit existing rules directly.

## Open questions & assumptions

- Which page(s) should host the Google-review QR section — homepage plus contact, or contact only; exact placement/heading pending owner confirmation.
- QR image must be re-uploaded into project files before it can be embedded.
- Homepage modernization + photo clarity pass complete pending owner review; possible tuning of photo brightness or hero text contrast.
- No build tooling or CMS inferred; confirm if the owner later wants dynamic features.
- No authentication or secure storage involved so far.