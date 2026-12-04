import { Baby, HeartHandshake, ShieldCheck, Flower2, Syringe, Users } from 'lucide-react';
import { Link, PageHero, SectionHeading } from '@/components/ui';
import { DOCTORS } from '@/data/site';

const JOURNEY = [
  {
    icon: HeartHandshake,
    title: 'Pregnancy Check-ups',
    text: 'Regular obstetric check-ups to follow the health of mother and baby through every trimester.',
  },
  {
    icon: ShieldCheck,
    title: 'Normal Delivery',
    text: 'Closely monitored normal deliveries with the attending obstetrician present throughout labour.',
  },
  {
    icon: Baby,
    title: 'Caesarean Section',
    text: 'Planned and emergency caesarean sections with experienced surgical and nursing care.',
  },
  {
    icon: Flower2,
    title: 'Gynaecological Care',
    text: 'Attention for womens health concerns at every stage of life, treated with sensitivity.',
  },
  {
    icon: Users,
    title: 'Infertility Clinic',
    text: 'Step-by-step evaluation and honest counselling for couples trying to conceive.',
  },
  {
    icon: Syringe,
    title: 'Newborn Vaccination',
    text: 'Immunisation for the newest member of the family, continued through childhood.',
  },
];

export function Maternity() {
  return (
    <>
      <PageHero
        eyebrow="Maternity & Women's Care"
        title="A safe beginning for growing families"
        description="Under Dr. (Mrs.) Anju Singla, MBBS, DGO, Singla Nursing Home accompanies mothers from first check-up to delivery and beyond."
        image="https://images.pexels.com/photos/4041804/pexels-photo-4041804.jpeg?auto=compress&cs=tinysrgb&h=800&w=1600"
        imageAlt="Mother holding her newborn baby in hospital"
      />

      {/* LEAD */}
      <section className="container-x grid items-center gap-14 py-20 lg:grid-cols-2 lg:py-28">
        <div>
          <SectionHeading
            eyebrow="Maternity at Singla"
            title="Calm, competent maternity care on G T Road"
            description="Expecting mothers in Ludhiana do not need to travel far for dependable obstetric care. Our maternity services cover pregnancy check-ups, normal deliveries and caesarean sections, all under one roof."
          />
          <div className="mt-6 space-y-5 text-base leading-[170%] text-charcoal/70">
            <p>
              Dr. (Mrs.) Anju Singla personally follows her patients through pregnancy — from
              confirming the pregnancy and schedule of check-ups, to monitoring labour, to
              delivering the baby safely and reviewing recovery afterwards.
            </p>
            <p>
              For couples who have had difficulty conceiving, the infertility clinic offers careful
              evaluation and honest, step-by-step guidance.
            </p>
          </div>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link to="/contact" className="btn-primary">
              Book a Consultation
            </Link>
            <Link
              to="/doctors"
              className="inline-flex items-center gap-2 border-2 border-charcoal/15 px-7 py-3.5 text-sm font-bold text-charcoal transition-colors hover:border-cobalt hover:text-cobalt"
            >
              Meet Dr. Anju Singla
            </Link>
          </div>
        </div>
        <div className="grid gap-6">
          <img
            src="https://images.pexels.com/photos/7089015/pexels-photo-7089015.jpeg?auto=compress&cs=tinysrgb&h=700&w=1000"
            alt="Pregnant woman undergoing an ultrasound scan"
            className="aspect-[4/3] w-full object-cover"
            loading="lazy"
          />
          <img
            src="https://images.pexels.com/photos/3279204/pexels-photo-3279204.jpeg?auto=compress&cs=tinysrgb&h=500&w=1000"
            alt="New parents welcoming their baby in a hospital"
            className="aspect-[2/1] w-full object-cover"
            loading="lazy"
          />
        </div>
      </section>

      {/* JOURNEY GRID */}
      <section className="bg-charcoal py-20 lg:py-28">
        <div className="container-x">
          <SectionHeading
            dark
            align="center"
            eyebrow="The Journey"
            title="Care at every step"
            description="From the first positive test to the first vaccination, here is how we care for mothers and babies."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {JOURNEY.map(({ icon: Icon, title, text }, i) => (
              <div key={title} className="group relative bg-charcoal-light p-9 transition-colors hover:bg-charcoal-light/70">
                <span className="absolute right-6 top-6 font-display text-5xl font-black text-white/5">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="grid h-14 w-14 place-items-center bg-cyan text-charcoal transition-colors group-hover:bg-cobalt group-hover:text-white">
                  <Icon size={26} />
                </span>
                <h3 className="mt-6 font-display text-xl font-bold text-white">{title}</h3>
                <p className="mt-3 text-sm leading-[170%] text-white/65">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GYNAECOLOGY & INFERTILITY */}
      <section className="container-x grid items-center gap-14 py-20 lg:grid-cols-2 lg:py-28">
        <div className="grid grid-cols-2 gap-6 lg:order-2">
          <img
            src="https://images.pexels.com/photos/7089333/pexels-photo-7089333.jpeg?auto=compress&cs=tinysrgb&h=600&w=600"
            alt="Healthcare professional performing an ultrasound"
            className="aspect-square w-full object-cover"
            loading="lazy"
          />
          <img
            src="https://images.pexels.com/photos/3376787/pexels-photo-3376787.jpeg?auto=compress&cs=tinysrgb&h=600&w=600"
            alt="Newborn baby being measured by a medical professional"
            className="aspect-square w-full object-cover"
            loading="lazy"
          />
          <img
            src="https://images.pexels.com/photos/16167403/pexels-photo-16167403.jpeg?auto=compress&cs=tinysrgb&h=600&w=600"
            alt="Newborn baby's hand with a hospital wristband"
            className="col-span-2 aspect-[2/1] w-full object-cover"
            loading="lazy"
          />
        </div>
        <div className="lg:order-1">
          <SectionHeading
            eyebrow="Women's Health & Infertility"
            title="Care that listens first"
            description="Womens health concerns deserve time, privacy and straightforward answers."
          />
          <div className="mt-6 space-y-5 text-base leading-[170%] text-charcoal/70">
            <p>
              Beyond maternity, the hospital provides gynaecological consultations for womens
              health at every age — from adolescence through motherhood and beyond.
            </p>
            <p>
              The infertility clinic supports couples with structured evaluation and counselling,
              led by Dr. (Mrs.) Anju Singla, so every couple knows exactly where they stand and
              what the next step is.
            </p>
          </div>
          <Link to="/contact" className="btn-accent mt-9">
            Arrange a Consultation
          </Link>
        </div>
      </section>

      {/* DOCTOR BANNER */}
      <section className="bg-mist py-16 lg:py-20">
        <div className="container-x grid items-center gap-10 sm:grid-cols-[auto_1fr] sm:gap-14">
          <img
            src={DOCTORS[1].photo}
            alt={DOCTORS[1].name}
            className="h-56 w-44 object-cover object-top sm:h-72 sm:w-56"
            loading="lazy"
          />
          <div>
            <p className="eyebrow text-cobalt">
              <span className="h-px w-8 bg-cobalt" aria-hidden />
              Led by
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-charcoal">
              {DOCTORS[1].name}
            </h2>
            <p className="mt-1.5 font-semibold text-cobalt">{DOCTORS[1].qualifications}</p>
            <p className="mt-4 max-w-xl text-sm leading-[170%] text-charcoal/65">
              {DOCTORS[1].bio}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
