import { GraduationCap, Stethoscope, Phone, ArrowRight } from 'lucide-react';
import { Link, PageHero, SectionHeading } from '@/components/ui';
import { DOCTORS, HOSPITAL } from '@/data/site';

export function Doctors() {
  return (
    <>
      <PageHero
        eyebrow="Our Doctors"
        title="Meet the doctors of Singla Nursing Home"
        description="Every consultation, delivery and treatment is personally led by our two specialists."
        image="https://images.pexels.com/photos/39192333/pexels-photo-39192333.jpeg?auto=compress&cs=tinysrgb&h=800&w=1600"
        imageAlt="Experienced doctor consulting a patient"
      />

      <section className="container-x py-20 lg:py-28">
        <div className="space-y-24">
          {DOCTORS.map((doc, i) => (
            <article
              key={doc.name}
              className={`grid items-center gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16 ${
                i % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''
              }`}
            >
              <div className="relative">
                <div className="overflow-hidden bg-mist">
                  <img
                    src={doc.photo}
                    alt={doc.name}
                    className="aspect-[3/4] w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div
                  className={`absolute -bottom-5 hidden h-24 w-24 bg-cyan sm:block ${
                    i % 2 === 1 ? '-right-5' : '-left-5 -z-10'
                  }`}
                  aria-hidden
                />
              </div>

              <div>
                <p className="eyebrow text-cobalt">
                  <span className="h-px w-8 bg-cobalt" aria-hidden />
                  {doc.roles.join(' & ')}
                </p>
                <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-charcoal sm:text-4xl">
                  {doc.name}
                </h2>
                <p className="mt-3 flex items-center gap-2 text-lg font-semibold text-cobalt">
                  <GraduationCap size={20} /> {doc.qualifications}
                </p>
                <p className="mt-5 max-w-xl text-base leading-[170%] text-charcoal/70">{doc.bio}</p>

                <h3 className="mt-8 text-xs font-bold uppercase tracking-[0.25em] text-charcoal/50">
                  Areas of Focus
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2.5">
                  {doc.focus.map((f) => (
                    <li
                      key={f}
                      className="flex items-center gap-2 bg-mist px-4 py-2 text-sm font-semibold text-charcoal"
                    >
                      <Stethoscope size={14} className="text-cobalt" /> {f}
                    </li>
                  ))}
                </ul>

                <div className="mt-9 flex flex-wrap gap-4">
                  <Link to="/contact" className="btn-primary">
                    Book with {doc.name.split(' ')[1]} <ArrowRight size={16} />
                  </Link>
                  <a
                    href={`tel:${HOSPITAL.phones[1].replace(/[^+\d]/g, '')}`}
                    className="inline-flex items-center gap-2 border-2 border-charcoal/15 px-7 py-3.5 text-sm font-bold text-charcoal transition-colors hover:border-cobalt hover:text-cobalt"
                  >
                    <Phone size={16} /> Call the Hospital
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* NOTE STRIP */}
      <section className="bg-mist py-16 lg:py-20">
        <div className="container-x">
          <SectionHeading
            align="center"
            eyebrow="Appointments"
            title="Consultations by appointment"
            description="Call the hospital to arrange a consultation with either doctor, or send a request online and our team will confirm your time."
          />
          <div className="mt-9 flex justify-center">
            <Link to="/contact" className="btn-accent">
              Book an Appointment <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
