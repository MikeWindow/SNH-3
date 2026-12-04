import { useState, type FormEvent } from 'react';
import { Phone, MapPin, Clock, CheckCircle2, AlertCircle, ChevronDown } from 'lucide-react';
import { PageHero } from '@/components/ui';
import { DOCTORS, HOSPITAL } from '@/data/site';
import { getSupabase } from '@/lib/supabase';

const DOCTOR_OPTIONS = [
  'Dr. Sham Sunder (General Physician & Chest Specialist)',
  'Dr. (Mrs.) Anju Singla (Obstetrician & Gynaecologist)',
  'Either doctor / not sure',
];

type Status = 'idle' | 'sending' | 'success' | 'error';

export function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', doctor: DOCTOR_OPTIONS[0], notes: '' });
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const update = (key: keyof typeof form, value: string) =>
    setForm((f) => ({ ...f, [key]: value }));

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (form.name.trim().length < 2 || form.phone.trim().length < 7) {
      setStatus('error');
      setErrorMsg('Please enter your full name and a valid phone number.');
      return;
    }
    setStatus('sending');
    setErrorMsg('');
    const { error } = await getSupabase()
      .from('appointments')
      .insert({
        name: form.name.trim(),
        phone: form.phone.trim(),
        doctor: form.doctor,
        notes: form.notes.trim() || null,
      });
    if (error) {
      setStatus('error');
      setErrorMsg('Your request could not be sent right now. Please call the hospital instead.');
      return;
    }
    setStatus('success');
    setForm({ name: '', phone: '', doctor: DOCTOR_OPTIONS[0], notes: '' });
  }

  return (
    <>
      <PageHero
        eyebrow="Contact & Appointment"
        title="Book an appointment"
        description="Send a request online and our team will call you back to confirm the time, or simply call the hospital directly."
        image="https://images.pexels.com/photos/12599544/pexels-photo-12599544.jpeg?auto=compress&cs=tinysrgb&h=800&w=1600"
        imageAlt="A doctor conducts a patient consultation in a bright, modern medical office"
      />

      <section className="container-x grid gap-14 py-20 lg:grid-cols-[1fr_1.2fr] lg:py-28">
        {/* DETAILS */}
        <div>
          <p className="eyebrow text-cobalt">
            <span className="h-px w-8 bg-cobalt" aria-hidden />
            Reach Us
          </p>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-charcoal">
            {HOSPITAL.name}
          </h2>

          <ul className="mt-9 space-y-7">
            <li className="flex gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center bg-cobalt text-white">
                <MapPin size={22} />
              </span>
              <div>
                <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-charcoal/50">
                  Address
                </h3>
                <p className="mt-1.5 leading-[160%] text-charcoal/80">
                  {HOSPITAL.address.line1},<br />
                  {HOSPITAL.address.line2}
                </p>
              </div>
            </li>
            <li className="flex gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center bg-cobalt text-white">
                <Phone size={22} />
              </span>
              <div>
                <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-charcoal/50">
                  Phone
                </h3>
                <p className="mt-1.5">
                  <a
                    href={`tel:${HOSPITAL.phones[0].replace(/[^+\d]/g, '')}`}
                    className="block font-semibold text-charcoal transition-colors hover:text-cobalt"
                  >
                    {HOSPITAL.phones[0]}
                  </a>
                  <a
                    href={`tel:${HOSPITAL.phones[1].replace(/[^+\d]/g, '')}`}
                    className="block font-semibold text-charcoal transition-colors hover:text-cobalt"
                  >
                    {HOSPITAL.phones[1]}
                  </a>
                </p>
              </div>
            </li>
            <li className="flex gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center bg-cobalt text-white">
                <Clock size={22} />
              </span>
              <div>
                <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-charcoal/50">
                  Consultations
                </h3>
                <p className="mt-1.5 leading-[160%] text-charcoal/80">
                  By appointment — please call ahead so we can reserve time with the right doctor.
                </p>
              </div>
            </li>
          </ul>

          <div className="mt-10 overflow-hidden">
            <iframe
              title="Map to Singla Nursing Home, Salem Tabri, Ludhiana"
              src="https://www.google.com/maps?q=G.T.%20Road%20Salem%20Tabri%20Ludhiana%20141008&output=embed"
              className="aspect-[16/9] w-full border-0"
              loading="lazy"
            />
          </div>
        </div>

        {/* FORM */}
        <div className="bg-charcoal p-8 sm:p-12">
          {status === 'success' ? (
            <div className="flex h-full flex-col items-center justify-center py-16 text-center">
              <span className="grid h-20 w-20 place-items-center rounded-full bg-cyan text-charcoal">
                <CheckCircle2 size={40} />
              </span>
              <h2 className="mt-7 font-display text-2xl font-extrabold text-white">
                Request received
              </h2>
              <p className="mt-3 max-w-sm text-white/65">
                Thank you. Our team will call you back to confirm your appointment time. For urgent
                concerns, please call {HOSPITAL.phones[0]}.
              </p>
              <button onClick={() => setStatus('idle')} className="btn-accent mt-8">
                Book Another Appointment
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <h2 className="font-display text-2xl font-extrabold text-white">
                Appointment Request
              </h2>
              <p className="mt-2 text-sm text-white/60">
                Fill in your details and our team will call you back to confirm.
              </p>

              <div className="mt-8 space-y-6">
                <div>
                  <label htmlFor="appt-name" className="text-xs font-bold uppercase tracking-[0.2em] text-white/60">
                    Full Name
                  </label>
                  <input
                    id="appt-name"
                    type="text"
                    required
                    maxLength={120}
                    value={form.name}
                    onChange={(e) => update('name', e.target.value)}
                    placeholder="Your full name"
                    className="mt-2 w-full border border-white/15 bg-white/5 px-4 py-3.5 text-white placeholder-white/30 outline-none transition-colors focus:border-cyan"
                  />
                </div>

                <div>
                  <label htmlFor="appt-phone" className="text-xs font-bold uppercase tracking-[0.2em] text-white/60">
                    Phone Number
                  </label>
                  <input
                    id="appt-phone"
                    type="tel"
                    required
                    maxLength={20}
                    value={form.phone}
                    onChange={(e) => update('phone', e.target.value)}
                    placeholder="e.g. 98765-43210"
                    className="mt-2 w-full border border-white/15 bg-white/5 px-4 py-3.5 text-white placeholder-white/30 outline-none transition-colors focus:border-cyan"
                  />
                </div>

                <div>
                  <label htmlFor="appt-doctor" className="text-xs font-bold uppercase tracking-[0.2em] text-white/60">
                    Doctor
                  </label>
                  <div className="relative mt-2">
                    <select
                      id="appt-doctor"
                      value={form.doctor}
                      onChange={(e) => update('doctor', e.target.value)}
                      className="w-full appearance-none border border-white/15 bg-white/5 px-4 py-3.5 text-white outline-none transition-colors focus:border-cyan"
                    >
                      {DOCTOR_OPTIONS.map((opt) => (
                        <option key={opt} value={opt} className="bg-charcoal text-white">
                          {opt}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      size={18}
                      className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-white/50"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="appt-notes" className="text-xs font-bold uppercase tracking-[0.2em] text-white/60">
                    Reason for Visit <span className="normal-case text-white/40">(optional)</span>
                  </label>
                  <textarea
                    id="appt-notes"
                    rows={4}
                    maxLength={1000}
                    value={form.notes}
                    onChange={(e) => update('notes', e.target.value)}
                    placeholder="Briefly describe your concern or the service you need"
                    className="mt-2 w-full resize-none border border-white/15 bg-white/5 px-4 py-3.5 text-white placeholder-white/30 outline-none transition-colors focus:border-cyan"
                  />
                </div>
              </div>

              {status === 'error' && (
                <p className="mt-6 flex items-start gap-2 bg-red-500/15 px-4 py-3 text-sm text-red-200">
                  <AlertCircle size={17} className="mt-0.5 shrink-0" />
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                disabled={status === 'sending'}
                className="btn-accent mt-8 w-full disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === 'sending' ? 'Sending Request...' : 'Send Appointment Request'}
              </button>

              <p className="mt-5 text-center text-xs leading-relaxed text-white/40">
                For medical emergencies, please call{' '}
                <a
                  href={`tel:${HOSPITAL.phones[1].replace(/[^+\d]/g, '')}`}
                  className="font-bold text-cyan"
                >
                  {HOSPITAL.phones[1]}
                </a>{' '}
                directly.
              </p>
            </form>
          )}
        </div>
      </section>

      {/* DOCTOR QUICK BOOK */}
      <section className="bg-mist py-16 lg:py-20">
        <div className="container-x">
          <div className="grid gap-6 sm:grid-cols-2">
            {DOCTORS.map((doc) => (
              <div key={doc.name} className="flex items-center gap-6 bg-white p-6 sm:p-8">
                <img
                  src={doc.photo}
                  alt={doc.name}
                  className="h-24 w-20 shrink-0 object-cover object-top"
                  loading="lazy"
                />
                <div>
                  <h3 className="font-display text-lg font-bold text-charcoal">{doc.name}</h3>
                  <p className="text-sm text-charcoal/60">
                    {doc.qualifications} — {doc.roles.join(' & ')}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
