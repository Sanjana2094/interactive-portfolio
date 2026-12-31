import {
  BrainCircuit,
  Code2,
  Database,
  FileCode2,
  LayoutTemplate,
  Network,
  Palette,
  Server,
  ShieldCheck,
  ShieldHalf,
  SquareTerminal,
} from 'lucide-react';

export const SOCIALS = {
  github: 'https://github.com/sanju-max5767',
  linkedin: 'https://www.linkedin.com/in/sanjana-mengaji-2398ab362',
  email: 'sanjanapmengaji@gmail.com',
  mailto: 'mailto:sanjanapmengaji@gmail.com',
};

export type SkillCategory = {
  id: string;
  title: string;
  accent: string;
  glow: string;
  skills: { name: string; icon: typeof Code2; blurb: string }[];
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Languages & Web',
    accent: 'from-violet-500 to-fuchsia-500',
    glow: 'shadow-violet-500/30',
    skills: [
      { name: 'Python', icon: Code2, blurb: 'Primary language — backend logic, scripting and automation' },
      { name: 'SQL', icon: Database, blurb: 'Query design, joins and relational data modelling' },
      { name: 'JavaScript', icon: SquareTerminal, blurb: 'Interactive frontends and dynamic web behaviour' },
      { name: 'HTML5', icon: FileCode2, blurb: 'Semantic, accessible page structure' },
      { name: 'CSS3', icon: Palette, blurb: 'Responsive layouts, animations and clean styling' },
    ],
  },
  {
    id: 'frameworks',
    title: 'Frameworks & DB',
    accent: 'from-indigo-500 to-blue-500',
    glow: 'shadow-indigo-500/30',
    skills: [
      { name: 'Django', icon: Server, blurb: 'Full stack web apps — models, views, templates & admin' },
      { name: 'MySQL', icon: Database, blurb: 'Schema design, stored queries and data integrity' },
    ],
  },
  {
    id: 'security',
    title: 'Cybersecurity & Tools',
    accent: 'from-cyan-500 to-emerald-500',
    glow: 'shadow-cyan-500/30',
    skills: [
      { name: 'Network Security', icon: Network, blurb: 'Traffic analysis, threats and defensive practices' },
      { name: 'Security Operations', icon: ShieldHalf, blurb: 'Monitoring, incident review and process compliance' },
      { name: 'VS Code', icon: LayoutTemplate, blurb: 'Daily driver for Python and web development' },
      { name: 'PyCharm', icon: BrainCircuit, blurb: 'Debugging and refactoring Python projects' },
      { name: 'Cisco CyberOps', icon: ShieldCheck, blurb: 'Associate-level cybersecurity fundamentals' },
    ],
  },
];

export type Experience = {
  role: string;
  org: string;
  duration: string;
  points: string[];
  tags: string[];
};

export const EXPERIENCES: Experience[] = [
  {
    role: 'Full Stack Python Intern',
    org: 'Digisnare Technologies LLP',
    duration: '8-Week Internship',
    points: [
      'Built frontend and backend features with Python for real client projects.',
      'Worked with relational databases — designing schemas and writing queries.',
      'Assisted with application deployment and end-to-end feature delivery.',
    ],
    tags: ['Python', 'Django', 'MySQL', 'Deployment'],
  },
  {
    role: 'Cyber Security Intern',
    org: 'KGTTI',
    duration: 'Internship',
    points: [
      'Performed data validation and structured review of security information.',
      'Supported quality and process compliance across security operations.',
      'Strengthened fundamentals in network security and monitoring workflows.',
    ],
    tags: ['Data Validation', 'Security Ops', 'Compliance'],
  },
];

export type Project = {
  id: string;
  title: string;
  subtitle: string;
  blurb: string;
  icon: typeof Code2;
  gradient: string;
  details: string;
  highlights: string[];
  tech: string[];
  repo?: string;
};

export const PROJECTS: Project[] = [
  {
    id: 'fashion',
    title: 'Mengaji Fashion',
    subtitle: 'E-Commerce Web App',
    blurb: 'A modern, responsive fashion storefront built with React and Vite.',
    icon: LayoutTemplate,
    gradient: 'from-violet-600 via-fuchsia-600 to-pink-600',
    details:
      'Mengaji Fashion is a fully responsive e-commerce web application built with React and Vite. It features browsable product catalogs, an interactive shopping UI with filtering and hover states, and a clean, modern visual style. The component-driven architecture keeps pages fast and easy to extend with new collections.',
    highlights: [
      'Product catalog with interactive, filterable browsing',
      'Responsive layout tuned for mobile, tablet and desktop',
      'Clean component-based styling with fast Vite tooling',
    ],
    tech: ['React', 'Vite', 'JavaScript', 'CSS3'],
    repo: SOCIALS.github,
  },
  {
    id: 'railway',
    title: 'Railway Safety Analytics',
    subtitle: 'Unsupervised Machine Learning',
    blurb: 'ML-driven analysis of railway accident data to surface safety patterns.',
    icon: Network,
    gradient: 'from-cyan-600 via-blue-600 to-indigo-600',
    details:
      'A data analytics and machine learning project focused on managing safety accidents in railway stations. Railway safety datasets were cleaned and pre-processed, then unsupervised learning techniques were applied to cluster and detect accident patterns. The results translate into data-driven safety insights that help prioritise station-level interventions.',
    highlights: [
      'Cleaning and structuring real railway safety datasets',
      'Unsupervised learning to detect recurring accident patterns',
      'Data-driven insights for station safety improvements',
    ],
    tech: ['Python', 'ML', 'Data Analytics', 'Clustering'],
  },
];

export type Certification = {
  name: string;
  issuer: string;
  color: string;
};

export const CERTIFICATIONS: Certification[] = [
  { name: 'Cisco CyberOps Associate', issuer: 'Cisco', color: 'from-sky-500 to-blue-600' },
  { name: 'GIS Basics', issuer: 'Esri', color: 'from-emerald-500 to-teal-600' },
  { name: 'Data Science & Analytics', issuer: 'HP LIFE', color: 'from-violet-500 to-purple-600' },
  { name: 'Digital Business Skills', issuer: 'HP LIFE', color: 'from-fuchsia-500 to-pink-600' },
  { name: 'Inventory Management', issuer: 'HP LIFE', color: 'from-indigo-500 to-violet-600' },
];

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
];
