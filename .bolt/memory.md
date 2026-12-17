# Project memory

## Product intent & audience

- Project: "Friendly Interiors" — imported static website for an interior design business.
- Pages: `index.html` (homepage), `services.html`, `projects.html`, `studio.html`, `contact.html`.
- Homepage sections: hero slideshow, services, projects, process.
- Owner wants the site viewable in Bolt Preview with `index.html` as the homepage; preservation of all existing files, images, styling, and pages is a standing constraint.
- Current active request: modernize the homepage (new typography, cinematic hero, refined cards, scroll-in animations) without touching other pages.

## Brand personality & voice

- Friendly, approachable tone consistent with the name; professional interior-design presentation.

## Visual design & UX direction

- Existing palette: warm ivory/gold with serif headings; script-driven hero slideshow.
- Modernization direction (in progress): Fraunces (refined serif) for headings + Inter (sans) for body — already loaded on the homepage; homepage is marked (class/attribute) so homepage-specific styling can target it without affecting other pages.
- Planned but not yet applied: taller cinematic hero with smooth motion effects, refined service/project cards, gentle scroll-in animations.
- Static multi-page site with shared `style.css` and `script.js`; `images/` holds all photography — no modifications allowed.
- Navigation: Services, Projects, Our Studio, Contact. Light JS interactions only.

## Decisions, constraints & rationale

- Plain static HTML/CSS/JS — no build step, no framework originally.
- Preview required a minimal `package.json` (defining a preview/static server with `index.html` as entry) plus a preview server tool — the only two additions permitted; this fixed earlier npm ENOENT errors.
- All five pages and images verified via a test render; temporary build output removed afterward.
- Do not modify, delete, overwrite, or redesign any pre-existing website content, images, styling, or pages other than the homepage upgrade the owner requested.
- Homepage upgrade delivered in stages: fonts + homepage marker are in place; visual styles/animations deliberately deferred to a follow-up run so the site remains working.

## Open questions & assumptions

- Remaining homepage work: apply new hero treatment, refined cards, and scroll-in animations to stylesheet/script (owner told to ask for "continue the modern homepage").
- No build tooling or CMS inferred; confirm if the owner later wants dynamic features.
- No authentication or secure storage involved in this project so far.