export interface AureliaUnitType {
  id: '1br' | '2br' | '3br';
  tabLabel: string;
  title: string;
  areaSqFt: string;
  startingPrice: string;
  monthlyOnePercent: string;
  view: string;
  bathrooms: string;
  parking: string;
  balcony: string;
  description: string;
  rooms: Array<{ label: string; size: string }>;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const AURELIA_IMAGES = {
  hero: '/src/assets/images/aurelia_hero_marina_1797951905147.jpg',
  pool: '/src/assets/images/aurelia_pool_yacht_1797951905681.jpg',
  interior: '/src/assets/images/case_dubai_marina_1797951199894.jpg',
};

export const AURELIA_BUDGET_OPTIONS = [
  '1.85M – 2.5M AED',
  '2.5M – 3.5M AED',
  '3.5M – 5M+ AED',
] as const;

export const AURELIA_HIGHLIGHTS = [
  {
    id: 'marina',
    title: 'Private Yacht Marina Access',
    description:
      'Direct promenade berths and resident concierge tenders connecting effortlessly to Dubai Harbour and Palm Jumeirah.',
  },
  {
    id: 'pool',
    title: 'Infinity Sky Pool on Level 42',
    description:
      'A cantilevered 45-meter heated sky deck suspended above Dubai Marina with panoramic sunset views and private cabanas.',
  },
  {
    id: 'jbr',
    title: '5 Mins to JBR Beach',
    description:
      'Seamless waterfront stroll to Jumeirah Beach Residence dining, Bluewaters Island, and the Marina Tram station.',
  },
  {
    id: 'smarthome',
    title: 'Smart Home Automation',
    description:
      'Integrated KNX climate, acoustic drapery, biometric entry, and ambient circadian lighting controlled from a single glass panel.',
  },
] as const;

export const AURELIA_UNITS: AureliaUnitType[] = [
  {
    id: '1br',
    tabLabel: '1 Bedroom',
    title: '1 Bedroom Marina Residence',
    areaSqFt: '845 sq. ft.',
    startingPrice: '1,850,000 AED',
    monthlyOnePercent: '18,500 AED / mo',
    view: 'Direct Marina & Yacht Canal',
    bathrooms: '2 Baths (Powder + En-suite)',
    parking: '1 Covered Bay',
    balcony: '140 sq. ft. Terrace',
    description:
      'Designed for high-yield holiday let demand and executive singles, featuring floor-to-ceiling low-iron glazing and Gaggenau-fitted kitchens.',
    rooms: [
      { label: 'Living & Dining', size: '5.6m × 4.2m' },
      { label: 'Primary Suite', size: '4.4m × 3.8m' },
      { label: 'Open Chef Kitchen', size: '3.2m × 2.4m' },
      { label: 'Marina Terrace', size: '5.8m × 2.2m' },
    ],
  },
  {
    id: '2br',
    tabLabel: '2 Bedroom',
    title: '2 Bedroom Corner Waterfront',
    areaSqFt: '1,420 sq. ft.',
    startingPrice: '2,950,000 AED',
    monthlyOnePercent: '29,500 AED / mo',
    view: '270° Marina, JBR & Sea Horizon',
    bathrooms: '3 Baths + Walk-in Closet',
    parking: '2 Covered Bays',
    balcony: '260 sq. ft. Wrap Terrace',
    description:
      'Dual-aspect corner layout engineered for families and long-term Golden Visa investors seeking generous living volumes and dual balconies.',
    rooms: [
      { label: 'Corner Great Room', size: '7.4m × 4.8m' },
      { label: 'Primary Suite', size: '4.8m × 4.1m' },
      { label: 'Guest Suite', size: '4.0m × 3.6m' },
      { label: 'Wraparound Terrace', size: '9.2m × 2.5m' },
    ],
  },
  {
    id: '3br',
    tabLabel: '3 Bedroom Penthouse',
    title: '3 Bedroom Sky Penthouse',
    areaSqFt: '2,680 sq. ft.',
    startingPrice: '4,850,000 AED',
    monthlyOnePercent: '48,500 AED / mo',
    view: 'Unobstructed Full Palm & Marina',
    bathrooms: '4 Baths + Maid’s Suite',
    parking: '3 Private EV Bays',
    balcony: '540 sq. ft. Plunge Terrace',
    description:
      'Half-floor sanctuary crowned on levels 38–41 with private lift foyer, 3.6m double-aspect ceilings, stone island bar, and plunge pool deck.',
    rooms: [
      { label: 'Grand Salon & Bar', size: '10.2m × 6.0m' },
      { label: 'Sky Master Wing', size: '5.8m × 4.6m' },
      { label: 'Suites 2 & 3', size: '4.2m × 3.8m ea.' },
      { label: 'Plunge Pool Deck', size: '11.4m × 3.2m' },
    ],
  },
];

export const AURELIA_TRUST_BADGES = [
  { label: 'DLD Escrow', detail: 'Project #2849 Registered' },
  { label: '100% Freehold', detail: 'Foreign Investor Eligible' },
  { label: 'Golden Visa', detail: '10-Year Residency Tier' },
  { label: 'Q4 2028', detail: 'Scheduled Handover' },
] as const;

export const AURELIA_FAQS: FaqItem[] = [
  {
    question: 'Do purchases at Aurelia Residences qualify for the UAE Golden Visa?',
    answer:
      'Yes. With a minimum investment of 2,000,000 AED in Dubai freehold property (available on select 1BR corner units, all 2BRs, and 3BR penthouses), buyers and eligible family members qualify to apply for the 10-year UAE Golden Visa under current DLD regulations.',
  },
  {
    question: 'Can international buyers purchase with 100% foreign ownership?',
    answer:
      'Absolutely. Dubai Marina is a designated freehold zone. Non-resident international investors can purchase remotely via digital SPA verification and DLD escrow transfers with 0% property tax and 0% capital gains tax.',
  },
  {
    question: 'How does the 1% monthly payment plan work?',
    answer:
      'Reserve your unit with a 20% down payment (plus 4% DLD registration fee). During construction, you pay 1% of the property value per month for 36 months, with the remaining balance structured comfortably around Q4 2028 handover.',
  },
  {
    question: 'How is the projected 8.5% net rental yield estimated?',
    answer:
      'Yield projections reflect benchmarked 2026 Dubai Marina waterfront short-term and long-term lease comparables for branded smart-home towers, net of estimated building service charges. Our VIP desk provides the full unit-by-unit ROI sheet upon request.',
  },
];

/* ------------------ LUMIÈRE DENTAL & SKIN STUDIO ------------------ */

export interface TransformationCase {
  id: string;
  title: string;
  duration: string;
  category: string;
  beforeImage: string;
  image: string;
  imageAlt: string;
  beforeSummary: string;
  afterSummary: string;
  quote: string;
  patientName: string;
  patientMeta: string;
}

export interface DoctorProfile {
  id: string;
  name: string;
  role: string;
  dhaLicense: string;
  specialization: string;
  origin: string;
  languages: string;
  image?: string;
  initials: string;
  bio: string;
}

export const LUMIERE_IMAGES = {
  hero: '/src/assets/images/lumiere_hero_studio_1797951906578.jpg',
  smileBefore: '/src/assets/images/lumiere_smile_before_1797953846221.jpg',
  smile: '/src/assets/images/lumiere_smile_result_1797951907667.jpg',
  skinBefore: '/src/assets/images/lumiere_skin_before_1797953846248.jpg',
  skin: '/src/assets/images/lumiere_skin_result_1797951908490.jpg',
  doctorLead: '/src/assets/images/lumiere_doctor_lead_1797951907106.jpg',
};

export const LUMIERE_TREATMENTS = [
  'Hollywood Smile',
  'Invisalign',
  'Laser Skin Glow',
  'Hydrafacial',
] as const;

export const LUMIERE_TRANSFORMATIONS: TransformationCase[] = [
  {
    id: 'hollywood-veneers',
    title: 'Hollywood Veneers (2 Visits)',
    duration: 'Completed in 6 Days',
    category: 'Aesthetic Dentistry',
    beforeImage: LUMIERE_IMAGES.smileBefore,
    image: LUMIERE_IMAGES.smile,
    imageAlt: 'Radiant natural porcelain Hollywood veneer smile result at Lumière Jumeirah',
    beforeSummary: 'Uneven enamel edges, mild crowding & coffee staining',
    afterSummary: 'Ultra-thin Swiss E-max porcelain veneers with natural translucency',
    quote:
      'I tested my new smile with the 3D preview on day one before anything started. Zero pain, zero artificial brightness—everyone just notices how refreshed I look.',
    patientName: 'Amira Al Suwaidi',
    patientMeta: 'Jumeirah 2 · Verified Patient',
  },
  {
    id: 'laser-pigmentation',
    title: 'Laser Pigmentation & Glow',
    duration: '3 Gentle Sessions',
    category: 'Clinical Dermatology',
    beforeImage: LUMIERE_IMAGES.skinBefore,
    image: LUMIERE_IMAGES.skin,
    imageAlt: 'Luminous clear hydrated skin after laser pigmentation protocol at Lumière Jumeirah',
    beforeSummary: 'Sun-induced hyperpigmentation, dullness & uneven tone',
    afterSummary: 'Pico-laser toning paired with Swiss medical hydration booster',
    quote:
      'After years of Dubai sun spots, two sessions cleared my cheeks completely with zero downtime. I walked straight back to dinner the same evening.',
    patientName: 'Elena Rostova',
    patientMeta: 'Umm Suqeim · Verified Patient',
  },
];

export const LUMIERE_TRUST_PILLARS = [
  {
    id: 'specialists',
    title: 'DHA-Licensed European Specialists',
    description:
      'Every smile and dermatology protocol is led exclusively by senior Swiss, German, and UK-trained clinicians licensed in Dubai.',
  },
  {
    id: 'installments',
    title: '0% Interest Tabby / Tamara Plans',
    description:
      'Spread your Hollywood Smile, Invisalign, or laser skin package across flexible monthly payments with zero hidden fees or interest.',
  },
  {
    id: 'preview',
    title: 'Same-Day Digital Smile Preview',
    description:
      'Walk in for a painless 3D optical scan and see your simulated outcome on-screen before committing to any clinical treatment.',
  },
] as const;

export const LUMIERE_DOCTORS: DoctorProfile[] = [
  {
    id: 'dr-claire',
    name: 'Dr. Claire Beaumont',
    role: 'Medical Director & Prosthodontist',
    dhaLicense: 'DHA-P-8492104',
    specialization: 'Swiss E-max Veneers & Digital Smile Design',
    origin: 'University of Geneva, Switzerland',
    languages: 'English · French · Arabic',
    image: LUMIERE_IMAGES.doctorLead,
    initials: 'CB',
    bio: '14 years crafting natural, micro-invasive porcelain smiles for media figures, executives, and brides across Geneva and Dubai.',
  },
  {
    id: 'dr-faisal',
    name: 'Dr. Faisal Al-Khatib',
    role: 'Lead Aesthetic Dermatologist',
    dhaLicense: 'DHA-P-7710582',
    specialization: 'Pico-Laser, Melasma & Regenerative Skin',
    origin: 'King’s College London, UK',
    languages: 'English · Arabic',
    initials: 'FA',
    bio: 'Board-certified specialist focused on safe laser pigmentation protocols tailored specifically for Middle Eastern and sun-exposed skin tones.',
  },
  {
    id: 'dr-ananya',
    name: 'Dr. Ananya Mehta',
    role: 'Senior Orthodontist',
    dhaLicense: 'DHA-P-9024318',
    specialization: 'Invisalign Diamond Provider & Clear Aligners',
    origin: 'Charité University, Berlin',
    languages: 'English · Hindi · German',
    initials: 'AM',
    bio: 'Designs discreet, accelerated clear-aligner plans combining facial harmony analysis with comfortable digital monitoring.',
  },
];

export const LUMIERE_FAQS: FaqItem[] = [
  {
    question: 'What is included in the complimentary 500 AED consultation?',
    answer:
      'Your visit includes a painless 3D iTero digital smile scan (or multispectral skin analysis), a private one-on-one review with our DHA-licensed lead specialist, and a written treatment plan with exact transparent pricing.',
  },
  {
    question: 'How do 0% interest Tabby and Tamara installment plans work?',
    answer:
      'Eligible treatments up to 25,000 AED can be split into interest-free monthly installments directly at reception in under 2 minutes using your Emirates ID and UAE debit card.',
  },
  {
    question: 'Are Hollywood Veneers and laser skin treatments painful?',
    answer:
      'We use micro-preparation Swiss techniques, needle-free topical numbing, and cryo-cooled laser handpieces so treatments remain genuinely gentle with little to no downtime.',
  },
  {
    question: 'Is complimentary valet parking available in Jumeirah?',
    answer:
      'Yes. Our private villa studio on Jumeirah Beach Road includes complimentary shaded valet parking directly outside the main garden entrance.',
  },
];
