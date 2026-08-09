export const siteConfig = {
  name: 'Amrix Forde',
  philosophy: 'Humanity Through Actions. Serve Others.',
  description:
    'Amrix Forde works to provide responsible humanitarian support through practical action, dignity, transparency, and care.',
  url: 'https://amrixforde.org',
  email: 'contact@amrixforde.org',
  social: {
    instagram: 'https://instagram.com/amrixforde',
    linkedin: 'https://linkedin.com/company/amrixforde',
  },
};

export const mainNav = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Our Work', href: '/our-work' },
  { label: 'Impact', href: '/impact' },
  { label: 'Stories', href: '/stories' },
  { label: 'Get Involved', href: '/volunteer' },
  { label: 'Contact', href: '/contact' },
];

export const footerNav = {
  organization: [
    { label: 'About', href: '/about' },
    { label: 'Our Work', href: '/our-work' },
    { label: 'Impact', href: '/impact' },
    { label: 'Stories', href: '/stories' },
    { label: 'Gallery', href: '/gallery' },
  ],
  participate: [
    { label: 'Volunteer', href: '/volunteer' },
    { label: 'Donate', href: '/donate' },
    { label: 'Partner With Us', href: '/contact' },
    { label: 'Contact', href: '/contact' },
  ],
  trust: [
    { label: 'Transparency', href: '/transparency' },
    { label: 'Reports', href: '/transparency#reports' },
    { label: 'Privacy Policy', href: '/transparency#privacy' },
    { label: 'Terms of Use', href: '/transparency#terms' },
  ],
};

export const trustStrip = [
  'Dignity First',
  'Transparent Action',
  'Responsible Support',
  'Humanitarian Service',
];

export type Program = {
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  problem: string;
  whyItMatters: string;
  whatWeDo: string[];
  howSupportIsDelivered: string;
  focusAreas: string[];
  currentWork: string;
  tone: 1 | 2;
};

export const programs: Program[] = [
  {
    slug: 'orphan-care',
    title: 'Orphan Care',
    shortTitle: 'Orphan Care',
    tagline: 'Supporting children and the institutions that care for them.',
    summary:
      'Support children and care institutions through essential resources, welfare support, infrastructure assistance, and practical initiatives.',
    problem:
      'Many care institutions operate with limited resources, ageing infrastructure, and inconsistent access to essentials — conditions that make it harder to provide children with a stable, dignified environment to grow up in.',
    whyItMatters:
      'A child’s environment shapes their sense of safety and possibility. Reliable support to the institutions that care for them protects that stability rather than leaving it to chance.',
    whatWeDo: [
      'Assess welfare and infrastructure needs directly with care institutions',
      'Provide essential resources including food, hygiene, education, and medical supplies',
      'Support facility improvements that affect health and safety',
      'Coordinate with caregivers and administrators on longer-term needs',
    ],
    howSupportIsDelivered:
      'Support is delivered directly to verified care institutions following a needs assessment, with follow-up review to confirm outcomes and identify what is needed next.',
    focusAreas: ['Welfare support', 'Infrastructure assistance', 'Education access', 'Essential resources'],
    currentWork:
      'Amrix Forde is in active dialogue with care institutions to assess current needs. Verified initiatives will be published here as they are confirmed.',
    tone: 1,
  },
  {
    slug: 'medical-aid',
    title: 'Medical Aid',
    shortTitle: 'Medical Aid',
    tagline: 'Helping people reach care when cost stands in the way.',
    summary:
      'Help individuals access essential healthcare support where financial hardship creates barriers.',
    problem:
      'Essential medical care is often available in principle but out of reach in practice — the cost of treatment, diagnostics, or transport can be enough to keep someone from getting care they need.',
    whyItMatters:
      'Health outcomes should not be determined by financial hardship. Timely, practical support can be the difference between care that happens and care that is delayed indefinitely.',
    whatWeDo: [
      'Review requests for medical support on a case-by-case basis',
      'Coordinate directly with verified medical providers where possible',
      'Prioritize cases where timely support materially changes the outcome',
      'Maintain records to track how support was used',
    ],
    howSupportIsDelivered:
      'Support is directed toward verified treatment costs, working with medical providers directly wherever possible rather than unconditioned cash transfer.',
    focusAreas: ['Treatment access', 'Diagnostic support', 'Care coordination', 'Case review'],
    currentWork:
      'Amrix Forde is establishing verification and case-review processes for medical support requests. Active cases will be published here as they are confirmed.',
    tone: 2,
  },
];

export const values = [
  {
    title: 'Human Dignity',
    description: 'People are never treated as statistics.',
  },
  {
    title: 'Service',
    description: 'Purpose before recognition.',
  },
  {
    title: 'Integrity',
    description: 'Act honestly and responsibly.',
  },
  {
    title: 'Action',
    description: 'Compassion must result in real work.',
  },
  {
    title: 'Accountability',
    description: 'Measure outcomes and remain answerable.',
  },
];

export const howWeWork = [
  {
    number: '01',
    title: 'Understand',
    description: 'Identify genuine needs.',
  },
  {
    number: '02',
    title: 'Evaluate',
    description: 'Assess where assistance can create meaningful value.',
  },
  {
    number: '03',
    title: 'Plan',
    description: 'Define responsible action.',
  },
  {
    number: '04',
    title: 'Act',
    description: 'Deliver practical support.',
  },
  {
    number: '05',
    title: 'Review',
    description: 'Track outcomes and improve future work.',
  },
];

export type ImpactMetric = {
  label: string;
  value: number | null;
  suffix?: string;
};

export const impactMetrics: ImpactMetric[] = [
  { label: 'People Supported', value: null },
  { label: 'Medical Cases Supported', value: null },
  { label: 'Care Institutions Supported', value: null },
  { label: 'Projects Completed', value: null },
];

export const donationAmounts = [500, 1000, 2500, 5000];

export const donationPrograms = [
  { id: 'general', label: 'Where Needed Most' },
  { id: 'orphan-care', label: 'Orphan Care' },
  { id: 'medical-aid', label: 'Medical Aid' },
];

export type Story = {
  slug: string;
  category: string;
  title: string;
  summary: string;
  outcome: string;
  date: string;
  program: string;
  body: string[];
};

// No stories have been verified and cleared for publication yet.
// Populate this array only with reviewed, consent-cleared field accounts.
export const stories: Story[] = [];

export type GalleryItem = {
  id: string;
  program: string;
  date: string;
  location?: string;
  caption: string;
  tone: 1 | 2 | 3 | 4 | 5 | 6;
};

// Documented field photography will be added here as it is reviewed and cleared.
export const galleryItems: GalleryItem[] = [];

export type Report = {
  id: string;
  title: string;
  type: 'Annual Report' | 'Financial Report' | 'Project Report' | 'Governance' | 'Policy';
  year: string;
  href?: string;
};

// Reports are published here only once finalized and verified.
export const reports: Report[] = [];

export const storyCategories = ['All', 'Orphan Care', 'Medical Aid', 'Community', 'Events'];

export const involvedPaths = [
  {
    title: 'Donate',
    description: 'Direct financial support toward active programs and where it is needed most.',
    href: '/donate',
    cta: 'Support Our Mission',
  },
  {
    title: 'Volunteer',
    description: 'Contribute time and skills to support ongoing and upcoming initiatives.',
    href: '/volunteer',
    cta: 'Become a Volunteer',
  },
  {
    title: 'Partner',
    description: 'Organizations and institutions can work with us on joint humanitarian initiatives.',
    href: '/contact',
    cta: 'Partner With Us',
  },
  {
    title: 'Support an Initiative',
    description: 'Direct your support toward a specific program area you care about.',
    href: '/our-work',
    cta: 'Explore Our Work',
  },
  {
    title: 'Spread Awareness',
    description: 'Share verified information about our work with people who may want to help.',
    href: '/stories',
    cta: 'Read Our Stories',
  },
];
