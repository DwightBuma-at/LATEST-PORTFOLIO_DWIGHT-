/** Everything Zero, the portfolio's tour guide, can say. Edit his lines here. */
export const ZERO_NAME = 'Zero';

/** He says the first line when the site opens, then the next one every minute. */
export const ZERO_GREETING = [
  "Hi, I'm Zero!",
  "I look after Dwight's portfolio.",
  'Want me to show you around?',
];

export const ZERO_CASE_STUDY =
  'You are inside one of his projects. Watch the demo, then open the sections for the details.';

export interface ZeroStop {
  page: string;
  text: string;
}

export const TOUR: ZeroStop[] = [
  { page: '/about', text: 'First stop: meet Dwight. Click his photo to see more of them.' },
  {
    page: '/projects',
    text: 'These are the systems Dwight has built. Open one to see how it works.',
  },
  {
    page: '/experience',
    text: 'This is where Dwight has worked. You can view his resume here, zoom in, or download it.',
  },
  {
    page: '/tech-stack',
    text: 'These are the tools he builds with, from the frontend to AI and automation.',
  },
  { page: '/gear', text: 'And this is the hardware and software on his desk.' },
  {
    page: '/contact',
    text: 'Last stop! If you like what you see, you can reach Dwight from here.',
  },
];

export interface WelcomeSlide {
  title: string;
  text: string;
  /** Pages with a short explanation each. */
  pages?: { name: string; text: string }[];
}

/** The introduction that opens from the "Meet Zero" button. */
export const WELCOME: WelcomeSlide[] = [
  {
    title: "Hi, I'm Zero!",
    text: "Welcome to Dwight's portfolio. I'm his friendly guide, and I'll show you what's inside.",
  },
  {
    title: "Here's what you can explore",
    text: 'Everything is in the menu.',
    pages: [
      { name: 'About', text: 'Who Dwight is' },
      { name: 'Projects', text: 'Systems he has built' },
      { name: 'Experience', text: 'Where he has worked, and his resume' },
      { name: 'Tech Stack', text: 'The tools he builds with' },
      { name: 'Gear', text: 'The setup on his desk' },
      { name: 'Contact', text: 'How to reach him' },
    ],
  },
  {
    title: 'Need anything? Ask me',
    text: "I'm always at the top right. Click me and a chat opens right below, so you can ask about Dwight's work.",
  },
];

export const CHAT_SUGGESTIONS = [
  'What has Dwight built?',
  'Does he know React?',
  'Is he available?',
];
