# Project memory

## Product intent & audience

- Project: "Friendly Interiors Limited" — static website for an interior design business, domain friendlyinteriors.co.ke.
- Six pages: Home (`index.html`, homepage), Services, Portfolio, Projects, Studio, Contact, plus a private booking-requests page excluded from search indexing.
- Homepage sections: hero slideshow, services, projects, process.
- Preservation of all existing files, images, styling, and pages is a standing constraint; only homepage modernized plus owner-requested changes.
- Full-site rebrand completed: all visible branding (header, footer, titles, studio wording, admin page, generated WhatsApp messages) reads "Friendly Interiors Limited"; social usernames/links deliberately unchanged.
- SEO setup added: sitemap listing all six pages at friendlyinteriors.co.ke, robots file excluding the private booking-requests page. Owner pending on verifying domain in Google Search Console and submitting the sitemap.
- Owner uploaded a QR code image for Google reviews; wants a "Leave us a Google review" scan-to-review section on homepage and contact page. QR image not yet present in project files.

## Brand personality & voice

- Friendly, approachable tone; refined, editorial, professional interior-design presentation.
- Photography is central — crisp and vibrant, never moody/darkened.

## Visual design & UX direction

- Base palette: warm ivory/gold with serif headings.
- Homepage typography: Fraunces (headings/numerals) + Inter (body), homepage-only, scoped via class/attribute.
- Homepage upgrades (scoped appended CSS + small scripts):
  - Cinematic near full-screen hero, centered copy, light graded overlay, slow Ken Burns zoom-pan.
  - Refined cards with hover lift, gold border glow, deeper shadow; gold underline on project titles.
  - Staggered scroll-in reveals; all animations respect `prefers-reduced-motion`.
- Photo treatment: legacy muted/darkened styling neutralized on homepage — full color/brightness, slight clarity boost, no darkening overlay, hover zoom retained.
- Shared `style.css` and `script.js`; `images/` holds photography — files unmodified.
- Navigation: Services, Projects, Our Studio, Contact; light JS interactions only.
- Review-QR section should follow the homepage-scoped appended-override pattern with ivory/gold aesthetic.

## Decisions, constraints & rationale

- Plain static HTML/CSS/JS — no build step, no framework; only `package.json` plus a preview server tool permitted.
- Never modify pre-existing content, images, styling, or pages beyond the homepage upgrade and owner-requested changes.
- All styling changes homepage-scoped as appended override passes; existing rules never edited directly.
- Rebrand done via text replacement while preserving unrelated content and social links.
- SEO files configured around the real domain; booking-requests page deliberately excluded from indexing.

## Open questions & assumptions

- Owner to verify friendlyinteriors.co.ke in Google Search Console and submit sitemap; may need step-by-step guidance.
- Final placement/heading of the Google-review QR section pending; QR image must be re-uploaded before embedding.
- Homepage modernization + photo clarity pass awaiting owner review; possible tuning of brightness or hero text contrast.
- No build tooling or CMS inferred; no authentication or secure storage involved so far.