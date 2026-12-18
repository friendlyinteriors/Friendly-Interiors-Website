# Project memory

## Product intent & audience

- Project: "Friendly Interiors Limited" (rebranded from "Friendly Interiors & Project Planners") — imported static website for an interior design business.
- Pages: `index.html` (homepage), `services.html`, `projects.html`, `studio.html`, `contact.html`.
- Homepage sections: hero slideshow, services, projects, process.
- Site must be viewable in Bolt Preview with `index.html` as homepage; preservation of all existing files, images, styling, and pages is a standing constraint.
- Owner modernized the homepage only; other pages untouched.
- Full-site rebrand completed: all visible branding (header, footer/copyright, page titles/descriptions, studio wording, decorative brand text, admin page, generated WhatsApp messages) now reads "Friendly Interiors Limited"; old "Project Planners" wording removed. Social usernames/links deliberately unchanged (existing account addresses).
- Owner uploaded a QR code image for their Google review link; wants a "Leave us a Google review" section (scan-to-review) on homepage and contact page, mobile-friendly. QR image not yet present in project files; awaiting re-upload.

## Brand personality & voice

- Friendly, approachable tone consistent with the name; refined, editorial, professional interior-design presentation.
- Photography is central to the brand feel — crisp and vibrant, not moody/darkened.

## Visual design & UX direction

- Base palette: warm ivory/gold with serif headings.
- Homepage typography: Fraunces (headings/numerals) + Inter (body), homepage-only; homepage marked via class/attribute so modernization CSS is homepage-scoped.
- Applied homepage upgrades (homepage-scoped appended CSS + small scripts):
  - Cinematic hero: near full-screen, centered copy, light graded overlay, slow Ken Burns zoom-pan; photos stay bright while headline remains legible.
  - Refined cards (service/project/process/metric): hover lift, gold border glow, deeper shadow; gold underline on project titles on hover.
  - Staggered scroll-in reveals for same-row items.
  - All animations respect `prefers-reduced-motion`, homepage only.
- Photo treatment: legacy muted/darkened photo styling neutralized on homepage via appended overrides — full color/brightness, slight clarity boost, no darkening overlay, hover zoom retained.
- Static multi-page site with shared `style.css` and `script.js`; `images/` holds all photography — files themselves unmodified.
- Navigation: Services, Projects, Our Studio, Contact. Light JS interactions only.
- Review-QR section should follow the same homepage-scoped appended-override pattern, ivory/gold aesthetic.

## Decisions, constraints & rationale

- Plain static HTML/CSS/JS — no build step, no framework.
- Preview required minimal `package.json` plus a preview server tool — only additions permitted.
- Do not modify, delete, overwrite, or redesign pre-existing content, images, styling, or pages beyond the homepage upgrade and owner-requested changes (e.g., rebrand).
- All styling changes are homepage-scoped, layered as appended override passes; never edit existing rules directly.
- Rebrand done via text replacement across pages while preserving unrelated content and social links.

## Open questions & assumptions

- Final placement/heading of the Google-review QR section (homepage + contact vs contact only) pending owner confirmation; QR image must be re-uploaded before embedding.
- Homepage modernization + photo clarity pass awaiting owner review; possible tuning of brightness or hero text contrast.
- No build tooling or CMS inferred; confirm if owner later wants dynamic features.
- No authentication or secure storage involved so far.