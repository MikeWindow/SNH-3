import { useEffect, useState } from 'react';
import { Menu, Phone, X, MapPin } from 'lucide-react';
import { Link } from '@/components/ui';
import { HOSPITAL } from '@/data/site';
import { useRoute } from '@/router';

const NAV = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/doctors', label: 'Our Doctors' },
  { to: '/services', label: 'Medical Services' },
  { to: '/facilities', label: 'Facilities' },
  { to: '/maternity', label: "Maternity & Women's Care" },
  { to: '/contact', label: 'Contact & Appointment' },
];

export function Header() {
  const { path } = useRoute();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [path]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open ? 'bg-charcoal/95 shadow-lg shadow-charcoal/20 backdrop-blur' : 'bg-charcoal'
      }`}
    >
      <div className="hidden border-b border-white/10 lg:block">
        <div className="container-x flex items-center justify-between py-2 text-xs text-white/60">
          <p className="flex items-center gap-2">
            <MapPin size={13} className="text-cyan" />
            {HOSPITAL.address.line1}, {HOSPITAL.address.line2}
          </p>
          <p className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <Phone size={13} className="text-cyan" /> {HOSPITAL.phones[0]}
            </span>
            <span className="text-white/30">|</span>
            <span>{HOSPITAL.phones[1]}</span>
          </p>
        </div>
      </div>

      <div className="container-x flex h-[76px] items-center justify-between gap-4">
        <Link to="/" className="flex shrink-0 items-center gap-3">
          <span className="grid h-11 w-11 place-items-center bg-cyan font-display text-2xl font-black text-charcoal">
            +
          </span>
          <span className="leading-tight">
            <span className="block font-display text-lg font-extrabold tracking-tight text-white sm:text-xl">
              Singla Nursing Home
            </span>
            <span className="block text-[10px] font-bold uppercase tracking-[0.3em] text-cyan">
              Ludhiana, Punjab
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 xl:flex">
          {NAV.slice(0, 6).map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`px-3 py-2 text-[13px] font-semibold tracking-wide transition-colors ${
                path === item.to ? 'text-cyan' : 'text-white/80 hover:text-white'
              }`}
            >
              {item.label}
            </Link>
          ))}
          <Link to="/contact" className="btn-accent ml-3 !py-2.5 !px-5">
            Book Appointment
          </Link>
        </nav>

        <button
          className="grid h-11 w-11 place-items-center text-white xl:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-white/10 bg-charcoal pb-6 xl:hidden">
          <div className="container-x flex flex-col">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`border-b border-white/5 py-3.5 text-sm font-semibold ${
                  path === item.to ? 'text-cyan' : 'text-white/85'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
