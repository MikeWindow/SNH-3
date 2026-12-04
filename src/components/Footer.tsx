import { Phone, MapPin, Clock } from 'lucide-react';
import { Link } from '@/components/ui';
import { HOSPITAL } from '@/data/site';

const QUICK_LINKS = [
  { to: '/about', label: 'About Us' },
  { to: '/doctors', label: 'Our Doctors' },
  { to: '/services', label: 'Medical Services' },
  { to: '/facilities', label: 'Hospital Facilities' },
  { to: '/maternity', label: "Maternity & Women's Care" },
  { to: '/contact', label: 'Contact & Appointment' },
];

const SERVICES_LIST = [
  'General Physician Consultation',
  'Chest Specialist',
  'Obstetrics & Gynaecology',
  'Normal Delivery',
  'Caesarean Section',
  'Infertility Clinic',
  'Vaccination',
];

export function Footer() {
  return (
    <footer className="bg-charcoal-900 text-white">
      <div className="container-x grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:py-20">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center bg-cyan font-display text-2xl font-black text-charcoal">
              +
            </span>
            <span className="font-display text-xl font-extrabold tracking-tight">
              Singla Nursing Home
            </span>
          </div>
          <p className="mt-5 text-sm leading-[170%] text-white/60">
            A nursing home on G T Road, Ludhiana, offering physician and chest care, maternity
            services and indoor patient facilities.
          </p>
        </div>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-[0.25em] text-cyan">Quick Links</h3>
          <ul className="mt-5 space-y-3">
            {QUICK_LINKS.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="text-sm text-white/70 transition-colors hover:text-cyan"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-[0.25em] text-cyan">Services</h3>
          <ul className="mt-5 space-y-3">
            {SERVICES_LIST.map((s) => (
              <li key={s}>
                <Link
                  to="/services"
                  className="text-sm text-white/70 transition-colors hover:text-cyan"
                >
                  {s}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-[0.25em] text-cyan">Reach Us</h3>
          <ul className="mt-5 space-y-4 text-sm text-white/70">
            <li className="flex gap-3">
              <MapPin size={18} className="mt-0.5 shrink-0 text-cyan" />
              <span>
                {HOSPITAL.address.line1},<br />
                {HOSPITAL.address.line2}
              </span>
            </li>
            <li className="flex gap-3">
              <Phone size={18} className="mt-0.5 shrink-0 text-cyan" />
              <span>
                {HOSPITAL.phones[0]}
                <br />
                {HOSPITAL.phones[1]}
              </span>
            </li>
          </ul>
          <Link to="/contact" className="btn-accent mt-6 !py-2.5 !px-5">
            Book Appointment
          </Link>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-6 text-xs text-white/40 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {HOSPITAL.name}, Ludhiana. All rights reserved.
          </p>
          <p className="flex items-center gap-2">
            <Clock size={13} className="text-cyan" />
            Consultations by appointment — call {HOSPITAL.phones[0]}
          </p>
        </div>
      </div>
    </footer>
  );
}
