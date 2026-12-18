/*
# Create portfolio_projects table (single-tenant, no auth)

1. Plain-English explanation
- Adds a table holding the interior design projects shown on the new public
  portfolio page (portfolio.html). The page loads the project list from this
  table at view time, so new completed projects can be added later without
  editing the website code.

2. New Tables
- `portfolio_projects`
  - `id` (uuid, primary key, auto-generated)
  - `title` (text, not null, unique) — the project's display name
  - `room_type` (text, not null) — room category used by the page filters,
    e.g. "Kitchens", "TV & media walls", "Commercial & offices"
  - `summary` (text, not null) — one or two sentences shown under the title
  - `image_path` (text, not null) — path to the photo inside the site's
    images folder, e.g. "images/kitchen design.jpg"
  - `orientation` (text, not null, default 'portrait') — 'portrait' or
    'landscape'; controls the photo's crop shape on the page
  - `sort_order` (integer, not null, default 0) — display order, lowest first
  - `is_published` (boolean, not null, default true) — only published rows
    appear on the public page
  - `created_at` (timestamp with time zone, default now())

3. Modified Tables
- None.

4. Security changes
- RLS enabled on `portfolio_projects`.
- SELECT granted to `anon` and `authenticated` with a public-read policy:
  the portfolio is intentionally public showcase content and the site has no
  sign-in. No write grants: the public must not be able to add or change
  showcase projects. Content is managed through migrations/service role.

5. Important notes
- Seeded with 12 recent Friendly Interiors Limited projects using photos that
  already exist in the site's images folder. The seed is idempotent via the
  unique `title` constraint (ON CONFLICT DO NOTHING), so re-running is safe.
- Do not reference auto-generated ids; rows are looked up by `title`.
*/

CREATE TABLE IF NOT EXISTS portfolio_projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL UNIQUE,
  room_type text NOT NULL,
  summary text NOT NULL,
  image_path text NOT NULL,
  orientation text NOT NULL DEFAULT 'portrait' CHECK (orientation IN ('portrait', 'landscape')),
  sort_order integer NOT NULL DEFAULT 0,
  is_published boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE portfolio_projects ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON portfolio_projects TO anon, authenticated;

DROP POLICY IF EXISTS "Public can view portfolio projects" ON portfolio_projects;
CREATE POLICY "Public can view portfolio projects"
ON portfolio_projects FOR SELECT
TO anon, authenticated
USING (is_published = true);

INSERT INTO portfolio_projects (title, room_type, summary, image_path, orientation, sort_order) VALUES
  ('All-white TV wall', 'TV & media walls', 'A clean white media wall with concealed detail, finished and ready for the room''s furniture layer.', 'images/tv area all white.jpg', 'portrait', 1),
  ('Timber TV wall, completed', 'TV & media walls', 'Warm timber panelling framing the television, installed and styled as the living room''s focal point.', 'images/tv area done.jpg', 'portrait', 2),
  ('TV wall design', 'TV & media walls', 'The design direction for a media wall, balancing proportion, storage and the placement of the screen.', 'images/tv wall design.jpg', 'portrait', 3),
  ('Feature TV area', 'TV & media walls', 'A family TV area brought together with layered finishes and considered lighting around the screen.', 'images/best tv area.jpg', 'portrait', 4),
  ('Grey kitchen cabinetry', 'Kitchens', 'Grey cabinetry beneath dark worktops, checked and finished by hand as the kitchen comes together.', 'images/kitchen cabinet done.jpg', 'portrait', 5),
  ('Kitchen design direction', 'Kitchens', 'The planned layout and material palette for a kitchen renovation, from cabinet runs to worktop choices.', 'images/kitchen design.jpg', 'portrait', 6),
  ('Cabinet installation, checked', 'Kitchens', 'Bespoke kitchen cabinets installed and inspected edge to edge before handover.', 'images/kitchen-cabinet-done.jpg', 'portrait', 7),
  ('Wood-effect flooring', 'Living spaces', 'Light wood-effect flooring fitted through a living space, from layout to final edge fitting.', 'images/residential image.jpg', 'portrait', 8),
  ('Office fit-out', 'Commercial & offices', 'A workspace combining a timber desk with feature walls, fitted out around the team''s daily routine.', 'images/office-fit-out.jpg', 'portrait', 9),
  ('Reception in PU stone', 'Commercial & offices', 'A reception counter finished in PU stone, installed to welcome visitors and withstand daily use.', 'images/pu stone installation in reception.jpg', 'portrait', 10),
  ('Bar fit-out in progress', 'Hospitality', 'Timber wall detailing, shelving and a planted feature wall forming the backdrop around an existing bar.', 'images/commercial space.jpg', 'landscape', 11),
  ('Lounge colour & texture', 'Hospitality', 'Blue-and-gold wall finishes, overhead greenery and upholstered seating layered into a hospitality lounge.', 'images/commercial space2.jpg', 'portrait', 12)
ON CONFLICT (title) DO NOTHING;
