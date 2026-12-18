/*
# Add recent Friendly Interiors portfolio projects

1. Plain-English explanation
- Adds three recently supplied project photographs to the public portfolio.
- The photos remain in the existing images folder and are referenced by path;
  this migration does not alter or replace the image files.

2. New Tables
- None.

3. Modified Tables
- `portfolio_projects`
  - Adds three published showcase rows for a living-room installation,
    kitchen/tiled-room installation, and feature-wall installation.
  - Uses the existing room categories and display ordering.

4. Security changes
- None. The existing public SELECT-only policy and revoked public write
  privileges remain unchanged.

5. Important notes
- The inserts are idempotent because each title is protected by the existing
  unique constraint and uses ON CONFLICT (title) DO NOTHING.
- The new rows reference `images/f8.jpg`, `images/f9.jpg`, and `images/f10.jpg`.
- No existing portfolio rows or image files are modified.
*/

INSERT INTO portfolio_projects (title, room_type, summary, image_path, orientation, sort_order, is_published) VALUES
  ('Living room installation in progress', 'Living spaces', 'A living room taking shape on site, with measured positioning, ceiling details and fitted elements coordinated for the final finish.', 'images/f8.jpg', 'portrait', 13, true),
  ('Kitchen installation in progress', 'Kitchens', 'A tiled kitchen installation being checked on site as the team brings the cabinetry, surfaces and final details together.', 'images/f9.jpg', 'portrait', 14, true),
  ('Feature wall installation', 'TV & media walls', 'A statement feature wall being installed with layered stone-look material and warm detailing to anchor the room.', 'images/f10.jpg', 'portrait', 15, true)
ON CONFLICT (title) DO NOTHING;
