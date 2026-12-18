/*
# Create booking_requests table (lead capture, no sign-in)

1. Plain-English explanation
Visitors fill the consultation booking popup on the website. Until now the only
destination for that request was WhatsApp, so a visitor who abandoned the
WhatsApp step was lost. This migration adds a table that stores every booking
request directly from the website, so the studio never loses a lead.

2. New Tables
- `booking_requests`
  - `id` (uuid, primary key, auto-generated)
  - `name` (text, not null) — visitor's full name
  - `phone` (text, not null) — visitor's phone / WhatsApp number
  - `location` (text, not null) — project location
  - `service` (text, not null) — requested project type
  - `preferred_date` (date, not null) — requested appointment date
  - `preferred_time` (text, not null) — requested appointment window
  - `notes` (text) — optional extra detail from the visitor
  - `status` (text, not null, default 'new') — follow-up status: new / contacted / booked / closed
  - `created_at` (timestamptz, default now()) — when the request was submitted

3. Modified Tables
- None.

4. Security
- RLS is ENABLED on `booking_requests`.
- The website has no sign-in, so the client always runs as `anon`.
- `anon` may INSERT (visitors submit requests) and SELECT (needed for the
  confirmation step after insert). `anon` may NOT update or delete.
- `authenticated` (studio staff viewing through the Data API) may SELECT,
  UPDATE (change follow-up status) and DELETE (clear junk entries). No INSERT:
  bookings come from visitors, not staff.
- Column-level grants keep `anon` to exactly the fields the form submits;
  `status` is staff-managed and not insertable by visitors.

5. Important notes
- The table intentionally holds no user_id column: there is no auth in this app
  and the data is operational leads, not per-user private data.
*/

CREATE TABLE IF NOT EXISTS booking_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text NOT NULL,
  location text NOT NULL,
  service text NOT NULL,
  preferred_date date NOT NULL,
  preferred_time text NOT NULL,
  notes text,
  status text NOT NULL DEFAULT 'new',
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE booking_requests ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT (name, phone, location, service, preferred_date, preferred_time, notes)
  ON booking_requests TO anon;
GRANT SELECT, UPDATE, DELETE ON booking_requests TO authenticated;

DROP POLICY IF EXISTS "Anyone can submit a booking request" ON booking_requests;
CREATE POLICY "Anyone can submit a booking request"
ON booking_requests FOR INSERT
TO anon, authenticated
WITH CHECK (true);

DROP POLICY IF EXISTS "Staff can review booking requests" ON booking_requests;
CREATE POLICY "Staff can review booking requests"
ON booking_requests FOR SELECT
TO authenticated
USING (true);

DROP POLICY IF EXISTS "Staff can update booking request status" ON booking_requests;
CREATE POLICY "Staff can update booking request status"
ON booking_requests FOR UPDATE
TO authenticated
USING (true)
WITH CHECK (true);

DROP POLICY IF EXISTS "Staff can remove booking requests" ON booking_requests;
CREATE POLICY "Staff can remove booking requests"
ON booking_requests FOR DELETE
TO authenticated
USING (true);
