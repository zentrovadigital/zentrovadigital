export type WorkCategory = 'All' | 'Web Design' | 'Video Reels' | 'Ad Campaigns';

export interface TrustMetric {
  value: string;
  label: string;
  detail: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  deliverables: string[];
  turnaround: string;
  formOption: string;
  accent: 'gold' | 'indigo';
}

export interface CaseStudyMetric {
  label: string;
  value: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  client: string;
  location: string;
  category: Exclude<WorkCategory, 'All'>;
  secondaryTag: string;
  image: string;
  imageAlt: string;
  summary: string;
  heroStat: string;
  heroStatLabel: string;
  timeframe: string;
  challenge: string;
  strategy: string;
  deliverables: string[];
  results: CaseStudyMetric[];
  quote: {
    text: string;
    author: string;
    role: string;
  };
  formOption: string;
  liveRoute?: 'aurelia-residences' | 'lumiere-dental';
  liveLabel?: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  timeframe: string;
  description: string;
  outcome: string;
}

export interface PricingTier {
  id: string;
  name: string;
  priceDisplay: string;
  cadence: string;
  summary: string;
  featured: boolean;
  badge?: string;
  features: string[];
  ctaLabel: string;
  formOption: string;
}

export const WHATSAPP_NUMBER = '971508421930';

export const HERO_IMAGE_PATH = '/src/assets/images/hero_dubai_obsidian_1797951198116.jpg';

export const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Process', href: '#process' },
] as const;

export const TRUST_METRICS: TrustMetric[] = [
  {
    value: '3X',
    label: 'Average ROAS',
    detail: 'Across Meta & Google campaigns',
  },
  {
    value: '48-Hour',
    label: 'Turnaround',
    detail: 'On landing edits & ad creatives',
  },
  {
    value: '100%',
    label: 'Done-For-You',
    detail: 'Strategy, build, shoot briefs & media buying',
  },
];

export const SERVICE_OPTIONS = [
  'Free Growth Audit',
  'High-Converting Web Development',
  'Scroll-Stopping Video Editing',
  'Performance Marketing (Meta & Google Ads)',
  'Starter Growth Pack (1,200 AED / One-Time)',
  'Scale Partner (2,500 AED / Month)',
  'Custom Enterprise',
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'web-development',
    number: '01',
    title: 'High-Converting Web Development',
    description:
      'Custom landing pages and fast, mobile-first websites designed to turn clicks into WhatsApp leads.',
    deliverables: [
      'Conversion-mapped UX & copywriting',
      'Direct WhatsApp & CRM lead routing',
      'Sub-second mobile performance build',
      'Meta Pixel & GA4 event tracking',
    ],
    turnaround: 'Delivered in 5 days',
    formOption: 'High-Converting Web Development',
    accent: 'gold',
  },
  {
    id: 'video-editing',
    number: '02',
    title: 'Scroll-Stopping Video Editing',
    description:
      'High-retention Instagram Reels, TikToks, and ad creatives tailored for Dubai audiences.',
    deliverables: [
      '3-second hook scripting & pacing',
      'Bilingual-ready captions & sound design',
      'Paid ad variations for A/B testing',
      'Native vertical 9:16 cinema grading',
    ],
    turnaround: '48-hour creative sprints',
    formOption: 'Scroll-Stopping Video Editing',
    accent: 'indigo',
  },
  {
    id: 'performance-marketing',
    number: '03',
    title: 'Performance Marketing (Meta & Google Ads)',
    description:
      'Targeted ad campaigns engineered to bring qualified buyers directly to your inbox.',
    deliverables: [
      'Dubai & GCC geo-fenced audience architecture',
      'High-intent Google Search & Meta Lead flows',
      'Daily bid, CPL & ROAS optimization',
      'Clear weekly WhatsApp performance digests',
    ],
    turnaround: 'Live within 72 hours',
    formOption: 'Performance Marketing (Meta & Google Ads)',
    accent: 'gold',
  },
];

export const WORK_CATEGORIES: WorkCategory[] = [
  'All',
  'Web Design',
  'Video Reels',
  'Ad Campaigns',
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'dubai-marina-funnel',
    title: 'Luxury Dubai Marina Real Estate Funnel',
    client: 'Marina Crest Properties',
    location: 'Dubai Marina, UAE',
    category: 'Web Design',
    secondaryTag: 'Real Estate Funnel',
    image: '/src/assets/images/case_dubai_marina_1797951199894.jpg',
    imageAlt: 'Luxury modern penthouse living room overlooking Dubai Marina skyline at twilight',
    summary:
      'Replaced a slow brochure site with a focused off-plan penthouse landing experience wired directly into agent WhatsApp queues.',
    heroStat: '+214%',
    heroStatLabel: 'WhatsApp Inquiries',
    timeframe: '38 Days',
    challenge:
      'High-ticket off-plan campaigns were sending mobile traffic from Instagram to a heavy multi-page portal where 78% of investors dropped off before booking a viewing.',
    strategy:
      'We engineered a single-purpose architectural funnel with instant floor-plan reveals, payment-plan clarity in AED, and one-tap WhatsApp routing tagged by tower and budget tier.',
    deliverables: [
      'Custom Mobile-First Landing Funnel',
      'AED Payment Plan Interactive Breakdown',
      'Agent-Routed WhatsApp Qualification Flow',
      'Server-Side Meta CAPI Conversion Tracking',
    ],
    results: [
      { label: 'WhatsApp Inquiries', value: '+214%' },
      { label: 'Page Conversion Rate', value: '4.2%' },
      { label: 'Median Mobile Load', value: '0.9s' },
      { label: 'Attributed Pipeline', value: 'AED 6.4M' },
    ],
    quote: {
      text: 'Our brokers stopped chasing cold forms and started having real conversations with ready buyers within the first week of launch.',
      author: 'Tariq Al Mansoori',
      role: 'Managing Partner, Marina Crest Properties',
    },
    formOption: 'High-Converting Web Development',
    liveRoute: 'aurelia-residences',
    liveLabel: 'Aurelia Residences',
  },
  {
    id: 'aesthetic-dental-campaign',
    title: 'Aesthetic Dental Clinic Lead Campaign',
    client: 'Aura Dental Lounge',
    location: 'Downtown Dubai, UAE',
    category: 'Ad Campaigns',
    secondaryTag: 'Healthcare Lead Gen',
    image: '/src/assets/images/case_dental_clinic_1797951199249.jpg',
    imageAlt: 'Serene luxury aesthetic dental clinic consultation lounge overlooking Downtown Dubai skyline',
    summary:
      'Full-funnel Meta and Google Search acquisition built to fill veneer and Invisalign consultation calendars with qualified local patients.',
    heroStat: '3.6X',
    heroStatLabel: 'Return on Ad Spend',
    timeframe: '60 Days',
    challenge:
      'Generic discount ads attracted price-shoppers who ghosted reception, leaving high-margin cosmetic treatment chairs underutilized on weekdays.',
    strategy:
      'We rebuilt campaign positioning around specialist authority and serene patient outcomes, pairing high-intent Google Search keywords in Downtown and DIFC with instant WhatsApp triage.',
    deliverables: [
      'Meta Lead Gen & Retargeting Campaigns',
      'High-Intent Google Search Architecture',
      'Reception WhatsApp Booking Playbook',
      'Weekly Cost-Per-Seated-Patient Reporting',
    ],
    results: [
      { label: 'Average ROAS', value: '3.6X' },
      { label: 'Booked Consultations', value: '186' },
      { label: 'Cost Per Qualified Lead', value: 'AED 42' },
      { label: 'Show-Up Rate Increase', value: '+31%' },
    ],
    quote: {
      text: 'Instead of hundreds of unanswered inquiries, Zentrova delivered consistent consultation bookings that matched our clinic standards.',
      author: 'Dr. Nadia Haddad',
      role: 'Clinical Director, Aura Dental Lounge',
    },
    formOption: 'Performance Marketing (Meta & Google Ads)',
    liveRoute: 'lumiere-dental',
    liveLabel: 'Lumière Dental & Skin Studio',
  },
  {
    id: 'ecommerce-viral-reels',
    title: 'E-Commerce Brand Viral Reel Package',
    client: 'Saffron & Oud Atelier',
    location: 'Abu Dhabi & Dubai, UAE',
    category: 'Video Reels',
    secondaryTag: 'D2C Creative Sprint',
    image: '/src/assets/images/case_ecommerce_reels_1797951200752.jpg',
    imageAlt: 'Commercial studio setup filming a luxury amber fragrance bottle product reel on cinema camera',
    summary:
      '12 high-retention vertical product reels and ad hooks crafted to stop scrolls across Instagram and TikTok for a luxury UAE fragrance house.',
    heroStat: '1.8M',
    heroStatLabel: 'Organic & Paid Views',
    timeframe: '30 Days',
    challenge:
      'Static catalog ads had hit creative fatigue, driving rising CPMs and flat checkout volume during a peak seasonal gifting window.',
    strategy:
      'We turned raw studio footage into cinema-paced 9:16 stories with tactile sound design, three distinct opening hooks per SKU, and direct shoppable landing cues tailored to GCC buyers.',
    deliverables: [
      '12 Cinema-Graded Vertical Reels',
      '36 Hook Variations for Paid Testing',
      'Sound Design & Paced Motion Subtitles',
      'Creative Retention Breakdown Report',
    ],
    results: [
      { label: 'Total Video Views', value: '1.8M' },
      { label: '3-Second Hook Hold', value: '64%' },
      { label: 'Paid Creative ROAS', value: '2.9X' },
      { label: 'Average Share Rate', value: '4.8%' },
    ],
    quote: {
      text: 'Every single reel felt like a luxury campaign film, yet outperformed our old ads immediately in actual checkout revenue.',
      author: 'Rami Khoury',
      role: 'Founder, Saffron & Oud Atelier',
    },
    formOption: 'Scroll-Stopping Video Editing',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: '15-Min Discovery & Free Audit',
    timeframe: 'Day 1',
    description:
      'We review your current website, social creatives, and ad account live to pinpoint the fastest revenue leaks and quick wins.',
    outcome: 'Actionable 90-day growth roadmap sent to your WhatsApp.',
  },
  {
    number: '02',
    title: 'Rapid Build & Content Creation',
    timeframe: 'Within 5 Days',
    description:
      'Our remote specialists design your landing funnel, edit your vertical reels, and structure your Meta or Google ad campaigns in parallel.',
    outcome: 'Complete conversion system ready for your single-click sign-off.',
  },
  {
    number: '03',
    title: 'Launch, Optimize & Scale Leads',
    timeframe: 'Ongoing',
    description:
      'We push campaigns live, monitor lead quality daily, swap fatigued creatives fast, and scale budgets strictly into profitable winners.',
    outcome: 'Predictable inbound WhatsApp inquiries & transparent weekly reports.',
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'starter-pack',
    name: 'Starter Growth Pack',
    priceDisplay: '1,200 AED',
    cadence: 'One-Time',
    summary:
      'Ideal for ambitious businesses testing a high-converting funnel and creative sprint before scaling monthly.',
    featured: false,
    features: [
      '1 High-Converting Landing Page',
      '4 Edited Reels (Instagram & TikTok ready)',
      'Meta Ad Setup & Pixel Configuration',
      'Direct WhatsApp Lead Routing',
      '5-Day Delivery Guarantee',
    ],
    ctaLabel: 'Start With Starter Pack',
    formOption: 'Starter Growth Pack (1,200 AED / One-Time)',
  },
  {
    id: 'scale-partner',
    name: 'Scale Partner',
    priceDisplay: '2,500 AED',
    cadence: 'Per Month',
    summary:
      'Our complete remote growth engine built to generate consistent qualified buyers across Dubai & the UAE.',
    featured: true,
    badge: 'Most Popular',
    features: [
      'Full Website / Multi-Step Conversion Funnel',
      '12 Edited Reels / Month with Hook Testing',
      'Active Meta & Google Ads Management',
      'Weekly Reporting & Strategy Optimization',
      'Dedicated WhatsApp Growth Channel',
      '48-Hour Creative Turnaround',
    ],
    ctaLabel: 'Become a Scale Partner',
    formOption: 'Scale Partner (2,500 AED / Month)',
  },
  {
    id: 'custom-enterprise',
    name: 'Custom Enterprise',
    priceDisplay: 'Custom',
    cadence: 'Tailored Retainer',
    summary:
      'Tailored multi-channel execution for multi-branch clinics, developers, and regional e-commerce groups.',
    featured: false,
    features: [
      'Multi-Branch Funnels & Localization',
      'Custom Monthly Video & Ad Volume',
      'CRM Automation & Sales Pipeline Setup',
      'Executive Bi-Weekly Attribution Reviews',
      'Priority SLA & Dedicated Creative Lead',
    ],
    ctaLabel: 'Request Custom Proposal',
    formOption: 'Custom Enterprise',
  },
];
