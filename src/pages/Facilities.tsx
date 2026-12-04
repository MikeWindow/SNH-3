import { Check, Phone } from 'lucide-react';
import { Link, PageHero } from '@/components/ui';
import { FACILITIES, HOSPITAL } from '@/data/site';

export function Facilities() {
  return (
    <>
      <PageHero
        eyebrow="Hospital Facilities"
        title="Facilities that support every treatment"
        description="An in-house laboratory, patient wards and a medical store — the practical backbone of care at Singla Nursing Home."
        image="https://images.pexels.com/photos/7108320/pexels-photo-7108320.jpeg?auto=compress&cs=tinysrgb&h=800&w=1600"
        imageAlt="A bright, modern medical clinic corridor"
      />

      <section className="container-x space-y-20 py-20 lg:space-y-28 lg:py-28">
        {FACILITIES.map((facility, i) => (
          <article
            key={facility.title}
            className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${
              i % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''
            }`}
          >
            <div className="relative">
              <img
                src={facility.photo}
                alt={facility.title}
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
              <span
                className={`absolute -top-5 hidden bg-cyan px-6 py-3 font-display text-lg font-black text-charcoal sm:block ${
                  i % 2 === 1 ? 'right-6' : 'left-6'
                }`}
              >
                0{i + 1}
              </span>
            </div>

            <div>
              <p className="eyebrow text-cobalt">
                <span className="h-px w-8 bg-cobalt" aria-hidden />
                Facility {String(i + 1).padStart(2, '0')}
              </p>
              <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-charcoal sm:text-4xl">
                {facility.title}
              </h2>
              <p className="mt-5 text-base leading-[170%] text-charcoal/70">
                {facility.description}
              </p>
              <ul className="mt-7 space-y-3.5">
                {facility.points.map((point) => (
                  <li key={point} className="flex items-center gap-3 text-charcoal/80">
                    <span className="grid h-6 w-6 shrink-0 place-items-center bg-cobalt text-white">
                      <Check size={14} strokeWidth={3} />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </section>

      <section className="bg-cobalt py-16 lg:py-20">
        <div className="container-x flex flex-col items-center gap-7 text-center">
          <h2 className="max-w-2xl font-display text-3xl font-extrabold leading-[120%] text-white sm:text-4xl">
            Need indoor care or a test done?
          </h2>
          <p className="max-w-xl text-white/75">
            Speak to the hospital about admission, laboratory tests or medicine availability.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href={`tel:${HOSPITAL.phones[0].replace(/[^+\d]/g, '')}`} className="btn-accent">
              <Phone size={17} /> Call {HOSPITAL.phones[0]}
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 border-2 border-white/50 px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-white hover:text-cobalt"
            >
              Book an Appointment
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
