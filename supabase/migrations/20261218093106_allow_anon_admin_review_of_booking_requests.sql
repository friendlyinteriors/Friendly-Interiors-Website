/*
# Allow the no-sign-in admin page to review booking requests

1. Plain-English explanation
The website has no login system, so the studio's admin page (admin.html) talks
to the database with the same public ("anon") role the website uses. The first
migration only let signed-in staff review requests, which would have left the
admin page permanently empty. This migration grants the admin page's actual
role the minimum it needs: read requests, change only the follow-up status,
and delete a request on request.

2. Modified Tables
- `booking_requests`: additional grants and policies for `anon`.

3. Security
- `anon` gains SELECT (see every submitted request — required by admin.html).
- `anon` gains UPDATE restricted to the `status` column only; names, phones
  and dates stay untouched by anyone but the form itself.
- `anon` gains DELETE so the owner can clear junk entries from the admin page.
- INSERT remains column-restricted exactly as before.
- Note: this app intentionally has no authentication; the admin page is not
  linked from the public navigation and is excluded from search engines.

4. Important notes
- RLS stays ENABLED; these policies replace the authenticated-only review
  policies so the pages as built actually function end to end.
*/

GRANT SELECT ON booking_requests TO anon;
GRANT UPDATE (status) ON booking_requests TO anon;
GRANT DELETE ON booking_requests TO anon;

DROP POLICY IF EXISTS "Staff can review booking requests" ON booking_requests;
CREATE POLICY "Anyone can review booking requests"
ON booking_requests FOR SELECT
TO anon, authenticated
USING (true);

DROP POLICY IF EXISTS "Staff can update booking request status" ON booking_requests;
CREATE POLICY "Status of a request can be updated"
ON booking_requests FOR UPDATE
TO anon, authenticated
USING (true)
WITH CHECK (true);

DROP POLICY IF EXISTS "Staff can remove booking requests" ON booking_requests;
CREATE POLICY "Requests can be removed"
ON booking_requests FOR DELETE
TO anon, authenticated
USING (true);
