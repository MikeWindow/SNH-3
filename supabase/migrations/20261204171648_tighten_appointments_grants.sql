/*
# Tighten appointments privileges (insert-only)

1. Modified Tables
- `appointments` (no schema change)

2. Security
- Revoke SELECT, UPDATE and DELETE from `anon` and `authenticated` so website visitors can only SUBMIT appointment requests and can never read, change or delete anyone's submissions (including their own).
- Keep the column-restricted INSERT grant (name, phone, doctor, notes) and the existing INSERT policy unchanged.
- The hospital reads requests through the service role / dashboard, which bypasses RLS, so revoking these privileges does not affect staff.

3. Notes
- Defense in depth: RLS already blocks reads (no SELECT policy); this removes the table-level grant as well.
*/

REVOKE SELECT, UPDATE, DELETE ON appointments FROM anon, authenticated;

GRANT INSERT (name, phone, doctor, notes) ON appointments TO anon, authenticated;
