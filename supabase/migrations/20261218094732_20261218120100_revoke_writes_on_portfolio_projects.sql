/*
# Revoke unintended write grants on portfolio_projects

1. Plain-English explanation
- The table creation grant step granted INSERT, UPDATE and DELETE to anon and
  authenticated, but the portfolio is public showcase content: visitors must
  only be able to read it. This migration removes those write grants so the
  public can only view published projects.

2. Modified Tables
- `portfolio_projects` — privilege changes only, no columns or rows changed.

3. Security changes
- REVOKE INSERT, UPDATE, DELETE from anon, authenticated and service_role.
- SELECT remains granted to anon and authenticated; RLS policy
  "Public can view portfolio projects" still limits reads to published rows.

4. Important notes
- No data is modified. Re-running is safe.
*/

REVOKE INSERT, UPDATE, DELETE ON portfolio_projects FROM anon, authenticated, service_role;
