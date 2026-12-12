// Single source of truth for all portfolio content.
// Components only render; edit copy here.

export const profile = {
  name: 'Alejandro Arouesty',
  fullName: 'Alejandro Arouesty Galvan',
  role: 'Software Engineer',
  location: 'Mexico City, MX',
  resume: '/AlejandroArouesty.pdf',
  photo: '/profile.jpg',
  email: 'arouesty21@gmail.com',
  phone: { display: '+52 56 3441 3469', href: 'tel:+525634413469' },
  intro:
    'I build backend services and products, currently on payments infrastructure at Sezzle. I like breaking complex problems down and turning them into clean, dependable software.',
  about: [
    'I’m a software engineer from Mexico, driven by curiosity about how things work. I enjoy taking on hard problems and digging in until they make sense, which is what drew me to programming in the first place.',
    'I studied Computer Science at ITESM. I speak Spanish, English and German, which has shaped how I collaborate with teams from different backgrounds.',
  ],
  facts: [
    { label: 'Education', value: 'B.S. Computer Science, ITESM' },
    { label: 'Location', value: 'Mexico City, MX' },
    { label: 'Languages', value: 'Spanish, English, German' },
  ],
} as const;

export const nav = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Work' },
  { id: 'contact', label: 'Contact' },
] as const;

export const socials = [
  { label: 'GitHub', href: 'https://github.com/AleAro' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/alejandro-arouesty-571427206/' },
  { label: 'Email', href: `mailto:${profile.email}` },
] as const;

export interface Experience {
  title: string;
  company: string;
  type?: string;
  location: string;
  period: string;
  summary?: string;
  bullets: string[];
  technologies: string[];
}

export const experience: Experience[] = [
  {
    title: 'Software Engineer II',
    company: 'Sezzle',
    type: 'Full-time',
    location: 'Remote',
    period: '09/2026 – Present',
    summary:
      'Engineer on the Payments & Acquiring team, building and maintaining services that process consumer payments and merchant transactions for a buy-now-pay-later platform.',
    bullets: [],
    technologies: [],
  },
  {
    title: 'Software Engineer I',
    company: 'Past Post',
    location: 'Remote',
    period: '08/2022 – 09/2026',
    bullets: [
      'Developed and launched iOS and Android applications with a focus on front-end development.',
      'Implemented and enhanced backend services on AWS (Lambda, API Gateway, DynamoDB), improving reliability and scalability.',
      'Analyzed user feedback and performance metrics to drive continuous product improvements.',
    ],
    technologies: ['React Native', 'Flutter', 'AWS Lambda', 'DynamoDB', 'API Gateway', 'TypeScript'],
  },
  {
    title: 'Software Engineer Intern',
    company: 'TeachersPro',
    location: 'Madrid, Spain',
    period: '08/2024 – 01/2025',
    bullets: [
      'Migrated a production web platform to mobile, keeping performance, usability and feature parity.',
      'Collaborated with designers and backend engineers to deliver a stable mobile release.',
    ],
    technologies: ['React Native', 'JavaScript', 'REST APIs'],
  },
  {
    title: 'BPM & Continuous Improvement Intern',
    company: 'Hellmann Worldwide Logistics',
    location: 'Mexico City, MX (Remote)',
    period: '03/2021 – 07/2021',
    bullets: [
      'Developed standardized procedures to streamline business process management and operational workflows.',
      'Analyzed key performance metrics to identify opportunities for efficiency and cost reduction.',
    ],
    technologies: ['Process Modeling', 'KPI Analysis', 'Documentation'],
  },
];

export interface Project {
  title: string;
  category: string;
  description: string;
  tags: string[];
  links: { label: string; href: string; external?: boolean }[];
  image?: string;
  /** Named animated visual rendered in place of an image. */
  visual?: 'traffic';
  featured?: boolean;
}

export const projects: Project[] = [
  {
    title: 'Quetzal Engine',
    category: 'Open source game',
    description:
      'Cloud-integrated RPG built in Unity with real-time player data sync through Node.js and Aiven MySQL, plus a live web dashboard for performance analytics.',
    tags: ['Unity', 'C#', 'Node.js', 'MySQL', 'JWT'],
    links: [
      { label: 'Play in browser', href: '/play/quetzal' },
      { label: 'Source', href: 'https://github.com/AleAro/Quetzal', external: true },
    ],
    image: '/mainbg.png',
    featured: true,
  },
  {
    title: 'Amazon Connect Supervisor Insights',
    category: 'Enterprise, AWS',
    description:
      'Real-time dashboard for contact center supervisors, built on Amazon Connect with a serverless architecture: Amplify, Lambda, AppSync and DynamoDB.',
    tags: ['AWS Amplify', 'Lambda', 'AppSync', 'DynamoDB'],
    links: [{ label: 'Source', href: 'https://github.com/orgs/Safe-Corp-Jiva/repositories', external: true }],
  },
  {
    title: 'Earth4J',
    category: '1st place, Neo4j Hackathon',
    description:
      'Data analysis and visualization platform for sustainability metrics, using graph-based modeling and interactive 3D visuals.',
    tags: ['Neo4j', 'React', 'Three.js'],
    links: [{ label: 'Source', href: 'https://github.com/tarazonaa/neo4j-sustentabilidad', external: true }],
  },
  {
    title: 'Traffic Simulation',
    category: 'Multi-agent systems',
    description:
      'Multi-agent traffic simulation: a Python API (Flask + Mesa) drives car agents while Unity renders the city in real time.',
    tags: ['Python', 'Flask', 'Mesa', 'C#', 'Unity'],
    links: [{ label: 'Source', href: 'https://github.com/AleAro/traffic_sym', external: true }],
    visual: 'traffic',
    featured: true,
  },
  {
    title: 'Ticket Management System',
    category: 'Full stack',
    description:
      'Ticketing app for a nonprofit educational organization. REST API with JWT auth, role-based middleware and MongoDB persistence.',
    tags: ['Node.js', 'JWT', 'MongoDB'],
    links: [
      { label: 'Backend', href: 'https://github.com/ronuma/backend-tickets-pmf', external: true },
      { label: 'Frontend', href: 'https://github.com/tarazonaa/tickets-pmf', external: true },
    ],
  },
];

export const skills = [
  { title: 'Languages', items: ['TypeScript', 'JavaScript', 'Python', 'C#', 'Dart'] },
  { title: 'Frameworks', items: ['Node.js', 'React', 'React Native', 'Next.js', 'Astro', 'Flutter', 'Unity'] },
  { title: 'Cloud & data', items: ['AWS', 'Lambda', 'DynamoDB', 'Amplify', 'MongoDB', 'MySQL', 'Neo4j', 'GraphQL'] },
  { title: 'Tooling', items: ['Docker', 'Git', 'Vercel'] },
  { title: 'Learning', items: ['Kubernetes', 'Rust', 'Google Cloud', 'Azure'] },
] as const;

export const FORM_ENDPOINT = 'https://formspree.io/f/mnjgeann';
