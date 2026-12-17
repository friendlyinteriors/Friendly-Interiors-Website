# Project memory

## Product intent & audience

- Project: "Friendly Interiors" — an imported static website for an interior design business.
- Pages: `index.html` (homepage), `services.html`, `projects.html`, `studio.html`, `contact.html`.
- Homepage sections: hero slideshow, services, projects, process.
- Owner treats the project as read-only during inspection; preservation of all existing files and images is a standing constraint.

## Brand personality & voice

- Inferred friendly, approachable tone consistent with the "Friendly Interiors" name; professional interior-design presentation.

## Visual design & UX direction

- Static multi-page site with one shared stylesheet (`style.css`) and one script (`script.js`).
- `images/` directory holds all referenced photography — no modifications allowed.
- Navigation: Services, Projects, Our Studio, Contact.
- Homepage includes a hero slideshow (script-driven), suggesting light JS interactions only.

## Decisions, constraints & rationale

- Plain static HTML/CSS/JS — no build step, no framework, no `package.json` needed.
- An "npm error ENOENT / package.json" message in the terminal is harmless and unrelated; no dependencies should be installed.
- Do not modify, delete, replace, or install anything in the project.

## Open questions & assumptions

- Assumed preview loads `index.html` as entry point automatically (Bolt Preview panel).
- No build tooling or CMS inferred; confirm if the owner later wants dynamic features.
- No authentication or secure storage involved in this project so far.