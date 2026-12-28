import type { Project } from '@/types';

const CMS_MEDIA = '/projects/complaint-management-system';
const DC_BUS_MEDIA = '/projects/dc-bus';

export const projects: Project[] = [
  {
    id: 'complaint-management-system',
    title: 'Complaint Management System',
    summary:
      'A full-stack complaint system for districts in Davao City. Residents submit and follow complaints, district staff manage them and export report logs, and a Super Admin portal oversees districts and users.',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express', 'Firestore'],
    featured: true,
    icon: 'shield',
    themeColor: '#0A1C4D',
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
    id: 'dc-bus',
    title: 'DC Bus Live',
    summary:
      'A bus tracking web app for the free Davao City Interim Bus Service. Commuters see the routes, stops, and estimated arrival times on one map, so they know whether to wait or go.',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Three.js', 'Express', 'WebSockets', 'SQLite'],
    featured: true,
    icon: 'bus',
    themeColor: '#1257E0',
    repoUrl: 'https://github.com/DwightBuma-at/DC-BUS',
    liveUrl: 'https://dc-bus.vercel.app/',
    category: 'Web System',
    focus: ['Web System', 'Maps & Tracking', 'Public Transport'],
    year: '2026',
    sections: [
      {
        title: 'Problem and purpose',
        paragraphs: [
          'The DC Bus is a free ride in Davao City, but commuters often do not know where the bus is. They wait, guess, or pay for another ride.',
          'The purpose of this system is to take away the guessing. Commuters open one map, find their stop, and decide whether to wait or go.',
        ],
      },
      {
        title: 'Solution',
        paragraphs: [
          'One web app that shows the bus routes, the stops, and how many minutes away the next bus is. It works on a phone or a computer, and commuters do not need an account.',
          'Buses on the map follow the service schedule for now. The backend is ready to receive real GPS locations, which is the next step.',
        ],
      },
      {
        title: 'Why it is useful',
        items: [
          {
            label: 'Know before you wait',
            text: 'Every stop shows the next buses and the estimated minutes until they arrive.',
          },
          {
            label: 'Find the right stop',
            text: 'Commuters can search for a stop or let the app list the ones nearest to them.',
          },
          {
            label: 'Follow one bus',
            text: 'The map stays on the chosen bus and lists its next stops.',
          },
          {
            label: 'See the route first',
            text: 'A 3D ride shows the trip from outside the bus or from the driver’s view.',
          },
        ],
      },
      {
        title: 'What I built',
        bullets: [
          'Map with 9 routes and 59 stops in Davao City',
          'Estimated arrival times for every stop',
          'Search for stops and routes',
          'List of the nearest stops, using the location of the device',
          'Morning and evening trips for each route',
          'Follow mode for a moving bus',
          '3D ride along a route, with outside and driver views',
          'Preview of the next trips when no buses are running',
        ],
      },
      {
        title: 'Interfaces',
        items: [
          {
            label: 'Map',
            text: 'For finding a stop, checking arrival times, and following a bus.',
          },
          { label: 'Routes', text: 'For looking up each route with its stops and times.' },
          {
            label: 'About',
            text: 'For the service hours, where the data comes from, and what the estimates mean.',
          },
        ],
      },
      {
        title: 'Architecture',
        paragraphs: [
          'The frontend is a React and TypeScript single-page app. The public site can run without a server, because the routes, stops, and timetable are saved as files and the browser places each bus by the time of day.',
        ],
        items: [
          { label: 'Frontend', text: 'The map, the route pages, and the 3D ride.' },
          {
            label: 'API',
            text: 'Express routes for transit data, login, fleet, trips, ridership, and tracking.',
          },
          {
            label: 'Live updates',
            text: 'A WebSocket server that sends new bus locations to every open map.',
          },
          {
            label: 'Database',
            text: 'SQLite, which stores routes, stops, buses, drivers, trips, and locations.',
          },
        ],
      },
      {
        title: 'Backend and data',
        bullets: [
          'Each GPS device has its own key and can only report for its own bus',
          'Zod checks every location before it is saved',
          'A bus is marked live, stale, or offline by the age of its last location',
          'Login uses JSON Web Tokens with admin, dispatcher, and driver roles',
          'The number of location requests is limited to protect the server',
        ],
      },
      {
        title: 'Technical challenges',
        items: [
          {
            label: 'No timetable per route',
            text: 'The city publishes service hours only, so the system estimates each trip and labels the times as estimates.',
          },
          {
            label: 'Late GPS updates',
            text: 'An older location is kept in the history but never replaces a newer one on the map.',
          },
          {
            label: 'Hosting without a server',
            text: 'The public site uses exported data files, so it can be hosted as a static website.',
          },
        ],
      },
      {
        title: 'Tech stack',
        items: [
          {
            label: 'Frontend',
            text: 'React, TypeScript, Vite, Tailwind CSS, React Router, TanStack Query, Zustand',
          },
          { label: 'Map and 3D', text: 'Leaflet, MapLibre GL, OpenStreetMap data, Three.js' },
          { label: 'Backend', text: 'Node.js, Express, REST API, WebSockets, Zod, Swagger UI' },
          { label: 'Database', text: 'SQLite' },
          { label: 'Login and API', text: 'JSON Web Tokens, bcrypt.js, Helmet, CORS' },
          { label: 'Tools', text: 'Vitest, ESLint, Git, GitHub' },
          { label: 'Hosting', text: 'Vercel' },
        ],
      },
      {
        title: 'Outcome',
        paragraphs: [
          'An internship project that is live online, with a working map, routes, stops, and estimated arrival times. The next step is GPS on every bus, so the map can show real locations.',
          'This is an independent project and is not run by the City Government of Davao.',
        ],
      },
    ],
    media: {
      video: {
        src: `${DC_BUS_MEDIA}/demo.mp4`,
        poster: `${DC_BUS_MEDIA}/demo-poster.jpg`,
      },
      preview: {
        src: `${DC_BUS_MEDIA}/preview.mp4`,
        poster: `${DC_BUS_MEDIA}/preview-poster.jpg`,
      },
      images: [
        {
          src: `${DC_BUS_MEDIA}/1-see-your-bus.webp`,
          alt: 'See your bus coming. Free rides. One live map. A blue DC Bus in Davao City, arriving in 4 minutes.',
        },
        {
          src: `${DC_BUS_MEDIA}/2-one-live-map.webp`,
          alt: 'One city. One live map. The DC Bus routes across Davao City, with 9 routes and 59 stops.',
        },
        {
          src: `${DC_BUS_MEDIA}/3-wait-or-go.webp`,
          alt: 'Wait or go? Now you know. A phone shows the next buses at Matina Crossing.',
        },
        {
          src: `${DC_BUS_MEDIA}/4-bus-map-you.webp`,
          alt: 'Bus. Map. You. The bus shares its location, the map moves with it, and you know when it comes.',
        },
        {
          src: `${DC_BUS_MEDIA}/5-made-in-davao.webp`,
          alt: 'Made in Davao. Made to travel. A DC Bus on top of a globe, with Davao City marked.',
        },
      ],
    },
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
