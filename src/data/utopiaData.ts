export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface BrandValue {
  number: string;
  title: string;
  description: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  category: string;
  title: string;
  description: string;
  iconName:
    | 'users'
    | 'building'
    | 'compass'
    | 'bookOpen'
    | 'briefcase'
    | 'heartHandshake';
}

export interface ApproachStep {
  number: string;
  title: string;
  description: string;
  detail: string;
}

export const COMPANY = {
  name: 'Utopia Thrive',
  tagline: 'Thrive with Purpose.',
  descriptor: 'PEOPLE • PURPOSE • PROGRESS',
  location: 'Kampala, Uganda',
  telephoneDisplay: '+256 757 615097',
  telephoneHref: 'tel:+256757615097',
  whatsappNumber: '256757615097',
  websiteDisplay: 'www.utopiathrive.com',
  websiteUrl: 'https://www.utopiathrive.com/',
  description:
    'Utopia Thrive is a people-centred human capital and professional development consultancy dedicated to helping individuals discover their professional potential and helping organisations build productive, effective and thriving workplaces.',
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'who-we-are', label: 'Who We Are', href: '#who-we-are' },
  { id: 'what-we-do', label: 'What We Do', href: '#what-we-do' },
  { id: 'our-approach', label: 'Our Approach', href: '#our-approach' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const BRAND_VALUES: BrandValue[] = [
  {
    number: '01',
    title: 'Human-centred',
    description: 'People before processes.',
  },
  {
    number: '02',
    title: 'Purpose-driven',
    description: 'Progress with meaning.',
  },
  {
    number: '03',
    title: 'Growth-minded',
    description: 'Better, together.',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'recruitment',
    number: '01',
    category: 'Talent Selection',
    title: 'Recruitment & Talent Acquisition',
    description:
      'Connect the right people to the right opportunities through thoughtful, quality-focused talent search and selection.',
    iconName: 'users',
  },
  {
    id: 'hr-consultancy',
    number: '02',
    category: 'People Operations',
    title: 'HR Consultancy',
    description:
      'Build stronger people practices, clearer processes and workplace cultures that support performance.',
    iconName: 'building',
  },
  {
    id: 'career-mentorship',
    number: '03',
    category: 'Individual Growth',
    title: 'Career Mentorship',
    description:
      'Find direction, recognise your strengths and take confident steps towards your professional goals.',
    iconName: 'compass',
  },
  {
    id: 'training-development',
    number: '04',
    category: 'Capability Building',
    title: 'Training & Development',
    description:
      'Strengthen professional skills and workplace capability through relevant learning and development.',
    iconName: 'bookOpen',
  },
  {
    id: 'leadership-advisory',
    number: '05',
    category: 'Executive Support',
    title: 'Leadership & Advisory',
    description:
      'Support leaders with people-focused insight to navigate teams, change and organisational priorities.',
    iconName: 'briefcase',
  },
  {
    id: 'workplace-wellbeing',
    number: '06',
    category: 'Culture & Health',
    title: 'Workplace Wellbeing',
    description:
      'Encourage healthier, more connected work environments where people can contribute and flourish.',
    iconName: 'heartHandshake',
  },
];

export const APPROACH_STEPS: ApproachStep[] = [
  {
    number: '01',
    title: 'LISTEN',
    description: 'Understand your goals.',
    detail:
      'We take time to hear your context, culture and aspirations before proposing any path forward.',
  },
  {
    number: '02',
    title: 'DISCOVER',
    description: 'Find the opportunity.',
    detail:
      'We uncover strengths, gaps and practical avenues where talent and organisational needs align.',
  },
  {
    number: '03',
    title: 'DESIGN',
    description: 'Make a clear plan.',
    detail:
      'We structure tailored people strategies, mentorship milestones or hiring frameworks built to work.',
  },
  {
    number: '04',
    title: 'THRIVE',
    description: 'Move forward together.',
    detail:
      'We support steady execution so individuals and teams build momentum that endures.',
  },
];

const publicAsset = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

export const IMAGES = {
  heroCollaboration:
    publicAsset(
      '/assets/aistudio/Gemini_Generated_Image_ecaeb1ecaeb1ecae.jpg_31544f81.jpeg',
    ),
  aboutMentorship:
    publicAsset(
      '/assets/aistudio/Gemini_Generated_Image_5yjbu15yjbu15yjb.jpg_b62a274f.jpeg',
    ),
  leadershipWorkshop:
    publicAsset(
      '/assets/aistudio/Gemini_Generated_Image_q9u2vxq9u2vxq9u2.jpg_cae38bce.jpeg',
    ),
} as const;
