# Project memory

## Product intent & audience

- Project: "Friendly Interiors" — an imported static website for an interior design business.
- Pages: `index.html` (homepage), `services.html`, `projects.html`, `studio.html`, `contact.html`.
- Homepage sections: hero slideshow, services, projects, process.
- Owner wants the existing site viewable in Bolt Preview with `index.html` as the homepage; preservation of all existing files, images, styling, and pages is a standing constraint.

## Brand personality & voice

- Inferred friendly, approachable tone consistent with the "Friendly Interiors" name; professional interior-design presentation.

## Visual design & UX direction

- Static multi-page site with one shared stylesheet (`style.css`) and one script (`script.js`).
- `images/` directory holds all referenced photography — no modifications allowed.
- Navigation: Services, Projects, Our Studio, Contact.
- Homepage includes a hero slideshow (script-driven), suggesting light JS interactions only.

## Decisions, constraints & rationale

- Plain static HTML/CSS/JS — no build step, no framework originally.
- Preview was unavailable because the project lacked `package.json` (source of earlier npm ENOENT errors). Resolution: added a minimal `package.json` defining a preview/static server with `index.html` as entry, plus a preview server tool — the only two additions permitted.
- All five pages and all images verified via a test render; temporary build output removed afterward.
- Do not modify, delete, overwrite, or redesign any pre-existing website content, images, styling, or pages.

## Open questions & assumptions

- No build tooling or CMS inferred; confirm if the owner later wants dynamic features.
- No authentication or secure storage involved in this project so far.