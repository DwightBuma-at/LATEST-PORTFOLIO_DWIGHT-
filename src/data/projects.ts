import type { Project } from '@/types';

const CMS_MEDIA = '/projects/complaint-management-system';

export const projects: Project[] = [
  {
    id: 'complaint-management-system',
    title: 'Complaint Management System',
    summary:
      'A full-stack complaint system for districts in Davao City. Residents submit and follow complaints, district staff manage them and export report logs, and a Super Admin portal oversees districts and users.',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express', 'Firestore'],
    featured: true,
    repoUrl: 'https://github.com/DwightBuma-at/Complaint-Management-System-V2',
    liveUrl: 'https://cms-davao.vercel.app/',
    category: 'Web System',
    role: 'Full-stack development, UI design, database, API, testing and deployment.',
    focus: ['Web System', 'Full-Stack Development', 'Complaint Tracking & Reports'],
    year: '2025',
    sections: [
      {
        title: 'Problem and purpose',
        paragraphs: [
          'When someone reports a flooded street or a broken street light, they may never hear what happened next. Reports are easy to lose, and it is hard to tell who is handling them.',
          'The purpose of this system is to give every complaint a clear path. Residents know where their report stands, districts know what to act on, and the Super Admin sees the whole city in one place.',
        ],
      },
      {
        title: 'Solution',
        paragraphs: [
          'One web system with a separate portal for residents, districts, and the Super Admin. A resident files a complaint, the district works on it step by step, and the resident sees each change of status.',
          'When a complaint is closed, it moves to the report logs, so there is always a record to look back on.',
        ],
      },
      {
        title: 'Why it is useful',
        items: [
          {
            label: 'Report from anywhere',
            text: 'Residents file a complaint online with a description and up to 3 photos.',
          },
          {
            label: 'Always know the status',
            text: 'Every complaint has a timeline that shows each step and when it happened.',
          },
          {
            label: 'Clear next steps',
            text: 'District staff can only choose the actions that fit the current status of a complaint.',
          },
          {
            label: 'Easy to share',
            text: 'Districts can pick a date range and export their report logs to PDF.',
          },
        ],
      },
      {
        title: 'What I built',
        bullets: [
          'Complaint form with categories, a description, and up to 3 photos',
          'Status flow: Pending, Under Review, In Progress, and Resolved',
          'Options to endorse a complaint to a higher office or reject it with a reason',
          'Process timeline for every complaint',
          'Notifications for new complaints and status changes',
          'Report logs with search and PDF export',
          'Charts for complaint categories, status, and active districts',
          'Registration for district and resident accounts',
          'Searchable dropdown of all 182 districts in Davao City',
          'Account settings for profile, email, and password',
        ],
      },
      {
        title: 'Interfaces',
        items: [
          {
            label: 'Resident Portal',
            text: 'For reporting a problem and following it. Pages: Submit a Complaint, View My Complaints, Report Logs, and Settings.',
          },
          {
            label: 'District Portal',
            text: 'For staff who handle complaints. Pages: Overview, Complaints, Residents, Report Logs, and Settings.',
          },
          {
            label: 'Super Admin',
            text: 'For registering accounts and overseeing every district. Pages: Dashboard, Registration, District Management, Resident Management, and Settings.',
          },
        ],
      },
      {
        title: 'Architecture',
        paragraphs: [
          'The frontend is a React and TypeScript single-page app. It talks to a Node.js and Express REST API, which is the only part that reads and writes data. Both are deployed together on Vercel.',
        ],
        items: [
          {
            label: 'Frontend',
            text: 'Pages for each role, shared components, and protected routes.',
          },
          { label: 'API', text: 'Routes for login, accounts, complaints, and notifications.' },
          {
            label: 'Data layer',
            text: 'Repositories that keep database code away from the routes.',
          },
          {
            label: 'Database',
            text: 'Cloud Firestore, which stores users, complaints, and notifications.',
          },
        ],
      },
      {
        title: 'Backend and data',
        bullets: [
          'Users, complaints, and notifications are stored in their own Firestore collections',
          'Each complaint keeps its full status history with timestamps',
          'Zod checks complaint, status, and login data before it is saved or used',
          'Sign-in uses a JSON Web Token in an HTTP-only cookie that lasts 15 minutes',
          'Requests that change data are only accepted from allowed website origins',
        ],
      },
      {
        title: 'Technical challenges',
        items: [
          {
            label: 'Unique complaint numbers',
            text: 'Two people can submit at the same moment, so a Firestore transaction gives out each complaint number.',
          },
          {
            label: 'Keeping screens up to date',
            text: 'The app checks for changes every 3 seconds and again when the user returns to the tab.',
          },
          {
            label: 'Keeping the active list clean',
            text: 'Resolved complaints move to the report logs on their own shortly after they are closed.',
          },
        ],
      },
      {
        title: 'Tech stack',
        items: [
          {
            label: 'Frontend',
            text: 'React, TypeScript, Vite, Tailwind CSS, React Router, Axios, Lucide Icons',
          },
          { label: 'PDF export', text: 'jsPDF, jsPDF-AutoTable' },
          { label: 'Backend', text: 'Node.js, Express, REST API, Zod' },
          { label: 'Database', text: 'Cloud Firestore, Firebase Admin SDK' },
          {
            label: 'Login and API',
            text: 'JSON Web Tokens, bcrypt.js, cookie-parser, Helmet, CORS',
          },
          { label: 'Tools', text: 'ESLint, Concurrently, dotenv, Git, GitHub' },
          { label: 'Hosting', text: 'Vercel' },
        ],
      },
      {
        title: 'Outcome',
        paragraphs: [
          'The system is live as a portfolio showcase with sample data. It covers the full path of a complaint, from the moment a resident files it to the PDF record a district can export.',
        ],
      },
    ],
    media: {
      video: {
        src: `${CMS_MEDIA}/demo.mp4`,
        poster: `${CMS_MEDIA}/demo-poster.jpg`,
      },
      preview: {
        src: `${CMS_MEDIA}/preview.mp4`,
        poster: `${CMS_MEDIA}/preview-poster.jpg`,
      },
      images: [
        {
          src: `${CMS_MEDIA}/1-what-happened.webp`,
          alt: 'You reported it. So what happened? Follow your complaint from the day you file it to the day it closes.',
        },
        {
          src: `${CMS_MEDIA}/2-report.webp`,
          alt: 'See it. Report it. The complaint form on a phone, with flooding, street lights, waste, and road repair as examples.',
        },
        {
          src: `${CMS_MEDIA}/3-track-status.webp`,
          alt: 'Know where it stands. Four steps: Pending, Under Review, In Progress, and Completed.',
        },
        {
          src: `${CMS_MEDIA}/4-one-dashboard.webp`,
          alt: 'Every district. One dashboard. The admin dashboard on a tablet.',
        },
        {
          src: `${CMS_MEDIA}/5-report-act-resolve.webp`,
          alt: 'Report. Act. Resolve. Residents file and track, districts review and act, admins oversee it all.',
        },
      ],
    },
  },
  {
    id: 'project-placeholder-2',
    title: '[Featured Project 2]',
    summary: 'Placeholder project description. Replace with actual project scope and outcomes.',
    tags: ['Vite', 'UI Architecture'],
    featured: true,
    year: 'YYYY',
  },
  {
    id: 'project-placeholder-3',
    title: '[Featured Project 3]',
    summary: 'Placeholder project description. Replace with actual project scope and outcomes.',
    tags: ['Full Stack', 'API'],
    featured: true,
    year: 'YYYY',
  },
  {
    id: 'project-placeholder-4',
    title: '[Featured Project 4]',
    summary: 'Placeholder project description. Replace with actual project scope and outcomes.',
    tags: ['TypeScript', 'Design System'],
    featured: true,
    year: 'YYYY',
  },
  {
    id: 'project-placeholder-5',
    title: '[Featured Project 5]',
    summary: 'Placeholder project description. Replace with actual project scope and outcomes.',
    tags: ['React', 'Performance'],
    featured: true,
    year: 'YYYY',
  },
];
