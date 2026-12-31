import { experiences } from '@/data/experience';
import { hardwareGear, softwareGear } from '@/data/gear';
import { portfolio } from '@/data/portfolio';
import { projects } from '@/data/projects';
import { skillGroups } from '@/data/skills';
import { findProjects, toWords } from '@/lib/searchRoute';

/**
 * Zero's answers. He is not a live AI: he looks for keywords and replies with facts from src/data/,
 * so he never makes anything up. Nothing visitors type leaves their browser.
 */
export interface ZeroAnswer {
  text: string;
  link?: { label: string; to: string };
}

const EMAIL_LINK = { label: 'Email Dwight', to: `mailto:${portfolio.email}` };
const finishedProjects = projects.filter((project) => project.sections);

function joinList(items: string[]) {
  if (items.length < 2) return items.join('');
  return `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`;
}

/** "Node.js" also matches "node", and "React.js" also matches "react". */
function getToolNames(tool: string) {
  const name = toWords(tool).trim();
  return [name, name.replace(/ js$/, '')];
}

const TOOLS = [
  ...new Set([
    ...skillGroups.flatMap((group) => group.items),
    ...experiences.flatMap((item) => item.tech),
    ...finishedProjects.flatMap((project) => project.tags),
  ]),
];

function answerTool(words: string): ZeroAnswer | null {
  const query = words.replace(/ postgres /, ' postgresql ').replace(/ tailwind /, ' tailwind css ');
  const isNamed = (tool: string) => getToolNames(tool).some((name) => query.includes(` ${name} `));
  // The longest name wins, so "React Native" is not answered as "React".
  const tool = TOOLS.filter(isNamed).sort((a, b) => b.length - a.length)[0];
  if (!tool) return null;

  const names = getToolNames(tool);
  const isSame = (other: string) => getToolNames(other).some((name) => names.includes(name));
  const jobs = experiences
    .filter((item) => item.tech.some(isSame))
    .map((item) => `${item.role} at ${item.organization}`);
  const builds = finishedProjects
    .filter((project) => project.tags.some(isSame))
    .map((project) => project.title);

  const parts = [`Yes, ${tool} is one of the tools Dwight uses.`];
  if (jobs.length) parts.push(`He used it as ${joinList(jobs)}.`.replace('..', '.'));
  if (builds.length) parts.push(`It is also in ${joinList(builds)}.`);
  return { text: parts.join(' '), link: { label: 'See his tech stack', to: '/tech-stack' } };
}

interface Topic {
  words: string[];
  answer: () => ZeroAnswer;
}

const TOPICS: Topic[] = [
  {
    words: [
      'who are you',
      'your name',
      'real ai',
      'an ai',
      'are you ai',
      'are you a bot',
      'are you real',
      'chatbot',
      'zero',
    ],
    answer: () => ({
      text: "I'm Zero, Dwight's guide. I'm not a live AI. I answer from what is written in this portfolio, so I won't make things up.",
    }),
  },
  {
    words: ['resume', 'cv'],
    answer: () => ({
      text: 'You can view, zoom, and download his resume on the Experience page.',
      link: { label: 'Open Experience', to: '/experience' },
    }),
  },
  {
    words: ['price', 'pricing', 'rate', 'rates', 'cost', 'charge', 'budget', 'salary', 'how much'],
    answer: () => ({
      text: 'His rates are not listed here. Send him what you need and your timeline, and he can give you a price.',
      link: EMAIL_LINK,
    }),
  },
  {
    words: ['available', 'availability', 'hire', 'hiring', 'open to work', 'freelance'],
    answer: () => ({
      text: 'Yes, Dwight is open to freelance projects and full time opportunities. Email is a good way to start.',
      link: EMAIL_LINK,
    }),
  },
  {
    words: [
      'contact',
      'email',
      'reach',
      'message',
      'phone',
      'call',
      'linkedin',
      'facebook',
      'concern',
    ],
    answer: () => ({
      text: `You can email Dwight at ${portfolio.email}. His other profiles are on the Contact page.`,
      link: { label: 'Open Contact', to: '/contact' },
    }),
  },
  {
    words: [
      'school',
      'study',
      'studied',
      'degree',
      'university',
      'college',
      'education',
      'graduate',
    ],
    answer: () => ({
      text: "Dwight holds a Bachelor's degree in Information Technology, major in Software Development, from Ateneo de Davao University.",
      link: { label: 'Open About', to: '/about' },
    }),
  },
  {
    words: [
      'located',
      'location',
      'based',
      'live',
      'country',
      'timezone',
      'time zone',
      'where is he from',
    ],
    answer: () => ({ text: 'Dwight is based in the Philippines, in the GMT+8 time zone.' }),
  },
  {
    words: ['gear', 'laptop', 'computer', 'setup', 'monitor', 'software'],
    answer: () => ({
      text: `He works on ${joinList(hardwareGear.filter((item) => item.icon === 'laptop').map((item) => item.name.split(' · ')[0]))}, with tools like ${softwareGear[0].name.split(' · ').slice(0, 3).join(', ')}.`,
      link: { label: 'See his gear', to: '/gear' },
    }),
  },
  {
    words: ['video', 'videos', 'edit', 'editing', 'ugc', 'reel', 'reels', 'motion graphics', 'ads'],
    answer: () => ({
      text: "This portfolio is about Dwight's web development work. For video work, it's best to email him.",
      link: EMAIL_LINK,
    }),
  },
  {
    words: [
      'experience',
      'work',
      'worked',
      'working',
      'job',
      'jobs',
      'company',
      'career',
      'intern',
    ],
    answer: () => ({
      text: `Right now he is a ${experiences[0].role} at ${experiences[0].organization}. Before that, he worked with ${experiences[1].organization}`.replace(
        /\.?$/,
        '.',
      ),
      link: { label: 'Open Experience', to: '/experience' },
    }),
  },
  {
    words: [
      'skill',
      'skills',
      'tech',
      'stack',
      'technology',
      'technologies',
      'tools',
      'languages',
      'know',
    ],
    answer: () => ({
      text: `I can only confirm the tools on his Tech Stack page, like ${joinList(['React', 'Node.js', 'Django', 'PostgreSQL', 'n8n'])}. For anything else, it's best to ask him.`,
      link: { label: 'See his tech stack', to: '/tech-stack' },
    }),
  },
  {
    words: ['project', 'projects', 'built', 'build', 'made', 'portfolio', 'systems', 'apps'],
    answer: () => ({
      text: `His featured projects are ${joinList(finishedProjects.map((project) => project.title))}. Ask me about either one.`,
      link: { label: 'See his projects', to: '/projects' },
    }),
  },
  {
    words: ['hobby', 'hobbies', 'free time', 'fun', 'interests'],
    answer: () => ({
      text: 'Outside of work, he enjoys the gym, running, exploring new places, and great coffee.',
    }),
  },
  {
    words: ['dwight', 'who', 'about', 'him', 'bio'],
    answer: () => ({
      text: portfolio.aboutSummary,
      link: { label: 'Open About', to: '/about' },
    }),
  },
  {
    words: ['thanks', 'thank you', 'salamat', 'nice', 'cool', 'great'],
    answer: () => ({ text: "You're welcome! I'm right here if you need me." }),
  },
  {
    words: ['hi', 'hello', 'hey', 'kumusta', 'good morning', 'good afternoon', 'good evening'],
    answer: () => ({ text: "Hello! Ask me about Dwight's projects, skills, or how to hire him." }),
  },
];

export function getZeroAnswer(question: string): ZeroAnswer {
  const words = toWords(question);
  const [project] = findProjects(question);
  if (project) {
    return {
      text: project.summary,
      link: { label: `Open ${project.title}`, to: `/projects?project=${project.id}` },
    };
  }
  const topic = TOPICS.find((item) => item.words.some((name) => words.includes(` ${name} `)));
  // "How do I hire him for a React project?" is about hiring, not about React.
  const isAboutHiring = topic?.words.includes('hire') || topic?.words.includes('price');
  const tool = isAboutHiring ? null : answerTool(words);
  if (tool) return tool;

  return (
    topic?.answer() ?? {
      text: "I don't have that one in my notes. Dwight can answer it himself, so it's best to email him.",
      link: EMAIL_LINK,
    }
  );
}
