/*
# Create appointments table (single-tenant, no auth)

1. New Tables
- `appointments`
  - `id` (uuid, primary key, default generated)
  - `name` (text, not null) - patient's full name
  - `phone` (text, not null) - patient's contact phone number
  - `doctor` (text, not null) - doctor requested for the appointment
  - `notes` (text, nullable) - additional message from the patient
  - `created_at` (timestamptz, default now())

2. Security
- Enable RLS on `appointments`.
- Grant INSERT only to `anon` and `authenticated` (visitors submit requests; no reads allowed through the Data API).
- INSERT-only policy with length validation so empty submissions are rejected server-side.

3. Notes
- This is a public appointment-request form on a hospital website with no sign-in.
- The hospital staff read requests outside the Data API, so no SELECT/UPDATE/DELETE policies are granted.
- `notes` is optional and nullable by design.
*/

CREATE TABLE IF NOT EXISTS appointments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text NOT NULL,
  doctor text NOT NULL,
  notes text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;

GRANT INSERT (name, phone, doctor, notes) ON appointments TO anon, authenticated;

DROP POLICY IF EXISTS "Public can submit appointment requests" ON appointments;

CREATE POLICY "Public can submit appointment requests"
ON appointments FOR INSERT
TO anon, authenticated
WITH CHECK (
  length(name) BETWEEN 2 AND 120
  AND length(phone) BETWEEN 7 AND 20
  AND length(doctor) BETWEEN 2 AND 120
  AND (notes IS NULL OR length(notes) <= 1000)
);
