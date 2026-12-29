import type { Experience } from '@/types';

/** Taken from the resume in src/assets/. Update both together. */
export const experiences: Experience[] = [
  {
    id: 'sibs-software-developer',
    role: 'Software Developer',
    organization: 'SiBS',
    type: 'Full-time',
    period: 'Jul 2026 – Present',
    highlights: [
      'Build internal systems for the company, including web applications and dashboards.',
      'Develop APIs and system integrations for internal company tools.',
      'Automate routine tasks and reports using n8n.',
    ],
    tech: ['React', 'Express', 'MySQL', 'Tailwind CSS', 'Docker', 'n8n', 'Hermes'],
  },
  {
    id: 'lap-software-engineer',
    role: 'Software Engineer I',
    organization: 'LAP I.T. Solutions Inc.',
    type: 'Contract, Remote',
    period: 'May 2026 – Dec 2026',
    highlights: [
      'Built a full-stack POS and venue management system with reservations, inventory and billing.',
      'Engineered live session timers, cash-drawer reconciliation and end-of-day closeout.',
      'Set up authentication and role-based access control across 13 modules.',
    ],
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Prisma', 'PostgreSQL'],
  },
  {
    id: 'lap-software-engineer-intern',
    role: 'Software Engineer Intern',
    organization: 'LAP I.T. Solutions Inc.',
    period: 'Dec 2025 – Apr 2026',
    highlights: [
      'Built and deployed a live, public bus tracking MVP for Davao City, from front end to back end.',
      'Developed the superadmin web app and led front-end work on the quotation system.',
    ],
    tech: ['React', 'Node.js', 'FastAPI', 'Django', 'WebSockets', 'Redis', 'Supabase'],
  },
];
