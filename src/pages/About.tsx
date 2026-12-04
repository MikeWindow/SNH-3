import { ArrowRight, MapPin, Phone, Stethoscope, Baby, HeartPulse } from 'lucide-react';
import { Link, PageHero, SectionHeading } from '@/components/ui';
import { HOSPITAL } from '@/data/site';

const VALUES = [
  {
    icon: HeartPulse,
    title: 'Personal Attention',
    text: 'You are treated by the doctors themselves — the same faces at every visit, who know your history.',
  },
  {
    icon: Stethoscope,
    title: 'Careful Diagnosis',
    text: 'Unhurried consultations supported by an in-house laboratory, so treatment starts from the right picture.',
  },
  {
    icon: Baby,
    title: 'Care for Families',
    text: 'From vaccinations in childhood to maternity care and general medicine for adults, families are looked after together.',
  },
];

export function About() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="A Ludhiana nursing home built on trust"
        description="Singla Nursing Home on G T Road, Salem Tabri, serves the families of Ludhiana with physician care, chest treatment and complete maternity services."
        image="https://images.pexels.com/photos/6129035/pexels-photo-6129035.jpeg?auto=compress&cs=tinysrgb&h=800&w=1600"
        imageAlt="Doctors and patients in a hospital environment"
      />

      {/* STORY */}
      <section className="container-x grid items-center gap-14 py-20 lg:grid-cols-2 lg:py-28">
        <div>
          <SectionHeading
            eyebrow="Our Story"
            title="Medical experience, neighbourhood accessibility"
            description="Located near Amar Sweet on the G T Road at Salem Tabri, Singla Nursing Home was established to bring dependable medical care closer to the people of Ludhiana."
          />
          <div className="mt-6 space-y-5 text-base leading-[170%] text-charcoal/70">
            <p>
              The hospital is led by Dr. Sham Sunder, general physician and chest specialist, and
              Dr. (Mrs.) Anju Singla, obstetrician and gynaecologist. Together they cover the two
              sides of family health most households need — everyday medicine and maternity care.
            </p>
            <p>
              Behind the consultations stand the practical facilities that make treatment work: an
              in-house laboratory for timely reports, patient wards for indoor care, and a medical
              store within the premises.
            </p>
          </div>
          <Link to="/doctors" className="btn-primary mt-9">
            Meet Our Doctors <ArrowRight size={17} />
          </Link>
        </div>
        <div className="grid gap-6">
          <img
            src="https://images.pexels.com/photos/7659869/pexels-photo-7659869.jpeg?auto=compress&cs=tinysrgb&h=700&w=1000"
            alt="A doctor consulting a patient in a medical setting"
            className="aspect-[4/3] w-full object-cover"
            loading="lazy"
          />
          <div className="grid grid-cols-2 gap-6">
            <img
              src="https://images.pexels.com/photos/7089329/pexels-photo-7089329.jpeg?auto=compress&cs=tinysrgb&h=500&w=600"
              alt="A pregnant woman consulting with a gynaecologist"
              className="aspect-square w-full object-cover"
              loading="lazy"
            />
            <img
              src="https://images.pexels.com/photos/8770725/pexels-photo-8770725.jpeg?auto=compress&cs=tinysrgb&h=500&w=600"
              alt="A scientist examining samples in a laboratory"
              className="aspect-square w-full object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="bg-charcoal py-20 lg:py-28">
        <div className="container-x">
          <SectionHeading
            dark
            align="center"
            eyebrow="What Guides Us"
            title="The standard behind every visit"
          />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {VALUES.map(({ icon: Icon, title, text }, i) => (
              <div
                key={title}
                className="relative bg-charcoal-light p-9"
              >
                <span className="absolute right-6 top-6 font-display text-5xl font-black text-white/5">
                  0{i + 1}
                </span>
                <span className="grid h-14 w-14 place-items-center bg-cyan text-charcoal">
                  <Icon size={26} />
                </span>
                <h3 className="mt-6 font-display text-xl font-bold text-white">{title}</h3>
                <p className="mt-3 text-sm leading-[170%] text-white/65">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DETAILS / LOCATION STRIP */}
      <section className="bg-cobalt py-20 lg:py-24">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow text-cyan">
              <span className="h-px w-8 bg-cyan" aria-hidden />
              Visit Us
            </p>
            <h2 className="mt-4 font-display text-3xl font-extrabold leading-[120%] text-white sm:text-4xl">
              Easy to find, on the G T Road
            </h2>
            <ul className="mt-8 space-y-5 text-white">
              <li className="flex gap-4">
                <MapPin size={22} className="mt-0.5 shrink-0 text-cyan" />
                <span className="leading-[160%]">
                  {HOSPITAL.address.line1},<br />
                  {HOSPITAL.address.line2}
                </span>
              </li>
              <li className="flex gap-4">
                <Phone size={22} className="mt-0.5 shrink-0 text-cyan" />
                <span>
                  {HOSPITAL.phones[0]}
                  <br />
                  {HOSPITAL.phones[1]}
                </span>
              </li>
            </ul>
            <Link
              to="/contact"
              className="mt-9 inline-flex items-center gap-2 bg-white px-7 py-3.5 text-sm font-bold text-cobalt transition-colors hover:bg-cyan hover:text-charcoal"
            >
              Book an Appointment <ArrowRight size={17} />
            </Link>
          </div>
          <img
            src="https://images.pexels.com/photos/668300/pexels-photo-668300.jpeg?auto=compress&cs=tinysrgb&h=700&w=1000"
            alt="Hospital building exterior against a clear sky"
            className="aspect-[4/3] w-full object-cover"
            loading="lazy"
          />
        </div>
      </section>
    </>
  );
}
