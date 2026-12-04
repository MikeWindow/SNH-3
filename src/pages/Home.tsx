import { Phone, MapPin, ArrowRight, Stethoscope, Baby, ShieldPlus, FlaskConical, BedDouble, Pill } from 'lucide-react';
import { Link, SectionHeading } from '@/components/ui';
import { DOCTORS, HOSPITAL, SERVICES, FACILITIES } from '@/data/site';

const HIGHLIGHTS = [
  {
    icon: Stethoscope,
    title: 'Physician & Chest Care',
    text: 'General physician consultation and chest specialist services under one roof.',
  },
  {
    icon: Baby,
    title: 'Maternity & Womens Health',
    text: 'Pregnancy care, normal deliveries, caesarean sections and an infertility clinic.',
  },
  {
    icon: ShieldPlus,
    title: 'Vaccination',
    text: 'Routine immunisation for children and adults, administered safely.',
  },
];

const FACILITY_ICONS = [FlaskConical, BedDouble, Pill];

export function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-charcoal pt-[76px]">
        <div className="absolute inset-0" aria-hidden>
          <img
            src="https://images.pexels.com/photos/1692693/pexels-photo-1692693.jpeg?auto=compress&cs=tinysrgb&h=900&w=1600"
            alt=""
            className="h-full w-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/85 to-charcoal/40" />
          <div className="absolute inset-0 diagonal-lines" />
        </div>

        <div className="container-x relative grid gap-14 py-20 sm:py-28 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:py-32">
          <div>
            <p className="eyebrow text-cyan">
              <span className="h-px w-8 bg-cyan" aria-hidden />
              Singla Nursing Home, Ludhiana
            </p>
            <h1 className="mt-6 font-display text-4xl font-extrabold leading-[112%] tracking-tight text-white text-balance sm:text-5xl lg:text-6xl xl:text-[4.2rem]">
              Expert care, close to home on G T Road
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-[160%] text-white/70">
              From everyday physician care and chest treatment to complete maternity services,
              Singla Nursing Home brings trusted doctors, an in-house laboratory and indoor patient
              facilities to Ludhiana.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link to="/contact" className="btn-accent">
                Book an Appointment <ArrowRight size={17} />
              </Link>
              <Link to="/services" className="btn-outline">
                Explore Our Services
              </Link>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-white/60">
              <span className="flex items-center gap-2">
                <Phone size={15} className="text-cyan" /> {HOSPITAL.phones.join(' / ')}
              </span>
              <span className="flex items-center gap-2">
                <MapPin size={15} className="text-cyan" /> Salem Tabri, Ludhiana
              </span>
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="overflow-hidden">
              <img
                src="https://images.pexels.com/photos/7583367/pexels-photo-7583367.jpeg?auto=compress&cs=tinysrgb&h=900&w=1200"
                alt="Medical team performing a procedure in a well-equipped operating room"
                className="aspect-[4/3] w-full object-cover"
                loading="eager"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 flex items-center gap-4 bg-cyan p-5 text-charcoal">
              <Baby size={34} />
              <div>
                <p className="font-display text-lg font-extrabold leading-tight">
                  Obstetrics & Gynaecology
                </p>
                <p className="text-xs font-semibold uppercase tracking-[0.2em]">
                  Normal &amp; C-Section Deliveries
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HIGHLIGHT STRIP */}
      <section className="border-b border-charcoal/10 bg-mist">
        <div className="container-x grid gap-10 py-14 sm:grid-cols-3 sm:gap-8 lg:py-16">
          {HIGHLIGHTS.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex gap-5">
              <span className="grid h-14 w-14 shrink-0 place-items-center bg-cobalt text-white">
                <Icon size={26} />
              </span>
              <div>
                <h3 className="font-display text-lg font-bold text-charcoal">{title}</h3>
                <p className="mt-1.5 text-sm leading-[160%] text-charcoal/65">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT TEASER */}
      <section className="container-x grid items-center gap-14 py-20 lg:grid-cols-2 lg:py-28">
        <div className="relative">
          <img
            src="https://images.pexels.com/photos/6129444/pexels-photo-6129444.jpeg?auto=compress&cs=tinysrgb&h=800&w=1100"
            alt="Doctor discussing health records with a patient"
            className="aspect-[4/3] w-full object-cover"
            loading="lazy"
          />
          <div className="absolute -bottom-8 -right-4 hidden w-56 bg-charcoal p-6 sm:block lg:-right-8">
            <p className="font-display text-4xl font-extrabold text-cyan">2</p>
            <p className="mt-1 text-sm font-semibold leading-snug text-white">
              experienced doctors, personally involved in your care
            </p>
          </div>
        </div>
        <div>
          <SectionHeading
            eyebrow="About the Hospital"
            title="A neighbourhood nursing home with a personal standard of care"
            description="Singla Nursing Home serves families across Ludhiana with physician consultations, chest care, complete maternity services and indoor patient facilities — combining medical experience with the attention only a smaller hospital can give."
          />
          <ul className="mt-8 space-y-4">
            {[
              'Consultations by Dr. Sham Sunder and Dr. (Mrs.) Anju Singla',
              'In-house laboratory, patient wards and medical store',
              'Convenient location near Amar Sweet, G T Road / Salem Tabri',
            ].map((point) => (
              <li key={point} className="flex items-start gap-3 text-charcoal/80">
                <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center bg-cobalt text-[11px] font-bold text-white">
                  +
                </span>
                {point}
              </li>
            ))}
          </ul>
          <Link to="/about" className="btn-primary mt-9">
            More About Us <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      {/* SERVICES TEASER */}
      <section className="bg-charcoal py-20 lg:py-28">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading
              dark
              eyebrow="Medical Services"
              title="Care for every stage of life"
              description="Seven core services spanning general medicine, chest care, maternity and preventive health."
            />
            <Link to="/services" className="btn-outline shrink-0">
              All Services <ArrowRight size={17} />
            </Link>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.slice(0, 6).map((service) => (
              <Link
                key={service.title}
                to="/services"
                className="group relative overflow-hidden bg-charcoal-light text-left"
              >
                <div className="overflow-hidden">
                  <img
                    src={service.photo}
                    alt={service.title}
                    className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="p-7">
                  <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-cyan">
                    {service.category}
                  </p>
                  <h3 className="mt-2.5 font-display text-xl font-bold text-white">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 line-clamp-2 text-sm leading-[160%] text-white/60">
                    {service.description}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-cyan">
                    Learn more
                    <ArrowRight
                      size={15}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* DOCTORS */}
      <section className="container-x py-20 lg:py-28">
        <SectionHeading
          align="center"
          eyebrow="Our Doctors"
          title="The doctors behind the care"
          description="Two experienced specialists lead every consultation, delivery and treatment plan at Singla Nursing Home."
        />
        <div className="mt-14 grid gap-8 md:grid-cols-2 lg:gap-12">
          {DOCTORS.map((doc) => (
            <div key={doc.name} className="group grid overflow-hidden bg-mist sm:grid-cols-[2fr_3fr]">
              <div className="overflow-hidden">
                <img
                  src={doc.photo}
                  alt={doc.name}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="flex flex-col justify-center p-8">
                <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-cobalt">
                  {doc.qualifications}
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold text-charcoal">{doc.name}</h3>
                <p className="mt-2 text-sm font-semibold text-charcoal/60">
                  {doc.roles.join(' & ')}
                </p>
                <Link
                  to="/doctors"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-cobalt transition-colors hover:text-cyan"
                >
                  Full Profile <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FACILITIES */}
      <section className="bg-mist py-20 lg:py-28">
        <div className="container-x">
          <SectionHeading
            eyebrow="Hospital Facilities"
            title="Everything on premises"
            description="Support facilities that keep consultations, treatments and recovery moving without delay."
          />
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {FACILITIES.map((facility, i) => {
              const Icon = FACILITY_ICONS[i];
              return (
                <div key={facility.title} className="bg-white">
                  <div className="overflow-hidden">
                    <img
                      src={facility.photo}
                      alt={facility.title}
                      className="aspect-[16/9] w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-8">
                    <span className="grid h-12 w-12 place-items-center bg-charcoal text-cyan">
                      <Icon size={22} />
                    </span>
                    <h3 className="mt-5 font-display text-xl font-bold text-charcoal">
                      {facility.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-[160%] text-charcoal/65">
                      {facility.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-10 text-center">
            <Link to="/facilities" className="btn-primary">
              View All Facilities <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-cobalt py-20 lg:py-24">
        <div className="absolute inset-0 diagonal-lines" aria-hidden />
        <div className="container-x relative flex flex-col items-center gap-8 text-center">
          <h2 className="max-w-3xl font-display text-3xl font-extrabold leading-[120%] text-white text-balance sm:text-4xl">
            Need an appointment? We are one call away.
          </h2>
          <p className="max-w-xl text-white/75">
            Call the hospital or send an appointment request — our team will confirm your
            consultation time.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href={`tel:${HOSPITAL.phones[0].replace(/[^+\d]/g, '')}`} className="btn-accent">
              <Phone size={17} /> Call {HOSPITAL.phones[0]}
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 border-2 border-white/50 px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-white hover:text-cobalt"
            >
              Book Online <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
