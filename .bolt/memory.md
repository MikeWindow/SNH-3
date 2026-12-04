# Project memory

## Product intent & audience

- Multi-page corporate hospital website for Singla Nursing Home, Ludhiana, Punjab (7 pages: Home, About, Doctors, Services, Facilities, Maternity & Women's Care, Contact/Appointment).
- Audience: patients and hospital management; site is a presentation-ready deliverable to pitch to management.
- Real business info only — no invented stats, awards, testimonials, or facilities.
- Doctors: Dr. Sham Sunder (General Physician & Chest Specialist); Dr. (Mrs.) Anju Singla (Obstetrician & Gynaecologist).
- Services: GP consultation, chest specialist, OBG, normal delivery, C-section, infertility clinic, vaccination. Facilities: in-house lab, wards/indoor, medical store.
- Contact: Plot B-25/297, Near Amar Sweet, G T Road / Salem Tabri, Ludhiana 141008; 0161-5050500 / 98150-25040.

## Brand personality & voice

- Premium international hospital brand; bold, sophisticated, corporate — explicitly not a small-clinic feel.
- Avoid: pastels, sage green, beige, generic medical templates, cartoons, repetitive card layouts.
- Trustworthy, confident, professional tone; content strictly factual from supplied info.

## Visual design & UX direction

- Palette: Midnight Charcoal #172333, Royal Cobalt #2457D6, Electric Cyan #16C5D8, White, Cool Light Grey #F3F6FA. High-contrast color blocks, sharp hierarchy, elegant spacing.
- Bold typography; large professional healthcare photography (stock stand-ins for now — swap for real photos later).
- Router-based multi-page app with shared nav/footer; hero-driven homepage; alternating doctor profiles; category-filtered services page; numbered editorial layout for facilities; dedicated maternity journey page.
- Contact page: tap-to-call phones, embedded map, appointment form.
- Fully responsive mobile→desktop; hover animations and micro-interactions; consistent branding across pages.

## Decisions, constraints & rationale

- Vite React + Tailwind + lucide-react per `.bolt/prompt`; `@/` path alias for imports; no extra UI packages.
- Appointment form persists to Supabase (`appointments` table) with RLS: visitors can insert only, no read access; confirmation screen on submit. Minimal DB types added.
- Production build and typecheck pass.

## Open questions & assumptions

- Stock photography used as placeholders — real hospital/doctor photos to be swapped in later.
- No backend/CRM for appointment notifications — confirm how hospital staff receive requests.
- Confirm final service category groupings (Physician & Chest / Maternity & Women / Preventive) with management.