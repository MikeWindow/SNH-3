export const HOSPITAL = {
  name: 'Singla Nursing Home',
  address: {
    line1: 'Plot Number B-25/297, Near Amar Sweet',
    line2: 'G T Road / Salem Tabri, Ludhiana - 141008, Punjab, India',
  },
  phones: ['0161-5050500', '98150-25040'],
};

export type Doctor = {
  name: string;
  qualifications: string;
  roles: string[];
  focus: string[];
  bio: string;
  photo: string;
};

export const DOCTORS: Doctor[] = [
  {
    name: 'Dr. Sham Sunder',
    qualifications: 'MBBS, PGD, DMC&H',
    roles: ['General Physician', 'Chest Specialist'],
    focus: [
      'General Physician Consultation',
      'Chest Specialist',
      'Vaccination',
    ],
    bio: 'A trusted general physician and chest specialist serving Ludhiana, caring for patients across everyday illness, respiratory and chest conditions, with an emphasis on careful diagnosis and clear guidance.',
    photo:
      'https://images.pexels.com/photos/32160037/pexels-photo-32160037.jpeg?auto=compress&cs=tinysrgb&h=900&w=640',
  },
  {
    name: 'Dr. (Mrs.) Anju Singla',
    qualifications: 'MBBS, DGO',
    roles: ['Obstetrician', 'Gynaecologist'],
    focus: [
      'Obstetrics & Gynaecology',
      'Normal Delivery',
      'Caesarean Section',
      'Infertility Clinic',
    ],
    bio: 'An experienced obstetrician and gynaecologist guiding mothers through pregnancy, safe deliveries and womens health at every stage, with dedicated care for couples at the infertility clinic.',
    photo:
      'https://images.pexels.com/photos/37476745/pexels-photo-37476745.jpeg?auto=compress&cs=tinysrgb&h=900&w=640',
  },
];

export type Service = {
  title: string;
  description: string;
  photo: string;
  category: 'Physician & Chest' | 'Maternity & Women' | 'Preventive';
};

export const SERVICES: Service[] = [
  {
    title: 'General Physician Consultation',
    description:
      'Everyday medical care for fever, infections, blood pressure, diabetes and general health concerns, with unhurried consultation and practical treatment plans.',
    photo:
      'https://images.pexels.com/photos/7659869/pexels-photo-7659869.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    category: 'Physician & Chest',
  },
  {
    title: 'Chest Specialist',
    description:
      'Diagnosis and care for cough, asthma, chest infections and other respiratory conditions, supported by careful examination and follow-up.',
    photo:
      'https://images.pexels.com/photos/5593720/pexels-photo-5593720.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    category: 'Physician & Chest',
  },
  {
    title: 'Obstetrics & Gynaecology',
    description:
      'Complete womens health care covering pregnancy check-ups, gynaecological concerns and preventive consultations.',
    photo:
      'https://images.pexels.com/photos/7089329/pexels-photo-7089329.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    category: 'Maternity & Women',
  },
  {
    title: 'Normal Delivery',
    description:
      'Supported, closely monitored normal deliveries with the attending obstetrician present through labour and birth.',
    photo:
      'https://images.pexels.com/photos/3259628/pexels-photo-3259628.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    category: 'Maternity & Women',
  },
  {
    title: 'Caesarean Section',
    description:
      'Planned and emergency caesarean sections performed with experienced surgical and nursing care for mother and baby.',
    photo:
      'https://images.pexels.com/photos/4769122/pexels-photo-4769122.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    category: 'Maternity & Women',
  },
  {
    title: 'Infertility Clinic',
    description:
      'Compassionate evaluation and step-by-step guidance for couples trying to conceive, with honest counselling at every stage.',
    photo:
      'https://images.pexels.com/photos/35424190/pexels-photo-35424190.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    category: 'Maternity & Women',
  },
  {
    title: 'Vaccination',
    description:
      'Routine immunisations for children and adults, administered safely with correct storage and complete records.',
    photo:
      'https://images.pexels.com/photos/20471645/pexels-photo-20471645.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    category: 'Preventive',
  },
];

export type Facility = {
  title: string;
  description: string;
  points: string[];
  photo: string;
};

export const FACILITIES: Facility[] = [
  {
    title: 'In-house Laboratory',
    description:
      'On-site laboratory for routine blood tests and diagnostic samples, so reports are not delayed by outside queues.',
    points: ['Samples collected on site', 'Timely reports', 'Supports OPD and indoor care'],
    photo:
      'https://images.pexels.com/photos/8770725/pexels-photo-8770725.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    title: 'Patient Wards / Indoor Facility',
    description:
      'Clean, supervised indoor beds and wards for patients who need observation, treatment or recovery under nursing care.',
    points: ['Supervised indoor beds', 'Nursing care round the clock', 'Monitoring during recovery'],
    photo:
      'https://images.pexels.com/photos/11660581/pexels-photo-11660581.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    title: 'Medical Store',
    description:
      'A medical store within the premises, so prescribed medicines are available without leaving the hospital.',
    points: ['On-premises access', 'Prescribed medicines', 'Convenient during visits'],
    photo:
      'https://images.pexels.com/photos/8657301/pexels-photo-8657301.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
];

export type Appointment = {
  name: string;
  phone: string;
  doctor: string;
  notes: string;
  createdAt: string;
};

export type ServiceFilter = Service['category'];
