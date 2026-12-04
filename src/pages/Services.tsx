import { useState } from 'react';
import { ArrowRight, Phone } from 'lucide-react';
import { Link, PageHero } from '@/components/ui';
import { HOSPITAL, SERVICES, type ServiceFilter } from '@/data/site';

const FILTERS: ('All' | ServiceFilter)[] = [
  'All',
  'Physician & Chest',
  'Maternity & Women',
  'Preventive',
];

export function Services() {
  const [filter, setFilter] = useState<'All' | ServiceFilter>('All');
  const visible = filter === 'All' ? SERVICES : SERVICES.filter((s) => s.category === filter);

  return (
    <>
      <PageHero
        eyebrow="Medical Services"
        title="Medical services at Singla Nursing Home"
        description="From general physician consultations to maternity care and vaccination — seven services, delivered by the doctors themselves."
        image="https://images.pexels.com/photos/39192383/pexels-photo-39192383.jpeg?auto=compress&cs=tinysrgb&h=800&w=1600"
        imageAlt="Doctor consulting a patient in a modern clinic"
      />

      <section className="container-x py-16 lg:py-24">
        <div className="flex flex-wrap gap-3">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-5 py-2.5 text-sm font-bold tracking-wide transition-colors ${
                filter === f
                  ? 'bg-cobalt text-white'
                  : 'bg-mist text-charcoal/70 hover:bg-charcoal hover:text-white'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((service) => (
            <article key={service.title} className="group flex flex-col bg-mist">
              <div className="overflow-hidden">
                <img
                  src={service.photo}
                  alt={service.title}
                  className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="flex flex-1 flex-col p-7">
                <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-cobalt">
                  {service.category}
                </p>
                <h2 className="mt-2.5 font-display text-xl font-bold text-charcoal">
                  {service.title}
                </h2>
                <p className="mt-3 flex-1 text-sm leading-[165%] text-charcoal/65">
                  {service.description}
                </p>
                <Link
                  to="/contact"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-cobalt transition-colors hover:text-cyan"
                >
                  Book this service
                  <ArrowRight
                    size={15}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-charcoal py-16 lg:py-20">
        <div className="container-x flex flex-col items-center gap-7 text-center">
          <h2 className="max-w-2xl font-display text-3xl font-extrabold leading-[120%] text-white sm:text-4xl">
            Not sure which service you need?
          </h2>
          <p className="max-w-xl text-white/65">
            Call the hospital and our team will guide you to the right consultation.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href={`tel:${HOSPITAL.phones[0].replace(/[^+\d]/g, '')}`} className="btn-accent">
              <Phone size={17} /> {HOSPITAL.phones[0]}
            </a>
            <a href={`tel:${HOSPITAL.phones[1].replace(/[^+\d]/g, '')}`} className="btn-outline">
              {HOSPITAL.phones[1]}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
