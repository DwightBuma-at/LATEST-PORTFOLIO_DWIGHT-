export type Theme = 'light' | 'dark';

export type SocialPlatform = 'github' | 'linkedin' | 'email' | 'website' | 'x';

export interface SocialLink {
  id: string;
  label: string;
  platform: SocialPlatform;
  href: string;
}

export interface PortfolioProfile {
  name: string;
  fullName: string;
  role: string;
  specialty: string;
  tagline: string;
  location: string;
  email: string;
  aboutSummary: string;
  aboutParagraphs: string[];
  /** Shown on the About page while Video Editing is on. */
  video: { role: string; specialty: string; aboutParagraphs: string[] };
  availability: string;
  socialLinks: SocialLink[];
}

export interface ProjectImage {
  src: string;
  alt: string;
}

export interface ProjectMedia {
  video: { src: string; poster: string };
  preview: { src: string; poster: string };
  images: ProjectImage[];
}

/** One numbered dropdown on the project page. */
export interface ProjectSection {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  items?: { label: string; text: string }[];
}

export type ProjectIcon = 'shield' | 'bus';

export interface Project {
  id: string;
  title: string;
  /** Other names people may type in the search field. */
  keywords?: string[];
  summary: string;
  tags: string[];
  featured: boolean;
  /** Icon on the project card. Projects without one show a folder. */
  icon?: ProjectIcon;
  /** The project's own dark color, used as the card background. Card text turns white on it. */
  themeColor?: string;
  repoUrl?: string;
  liveUrl?: string;
  year: string;
  media?: ProjectMedia;
  sections?: ProjectSection[];
  /** Short label shown on the right of the project card. */
  category?: string;
  /** What Dwight did on the project. Leave it out until it is confirmed. */
  role?: string;
  focus?: string[];
}

export interface Experience {
  id: string;
  role: string;
  organization: string;
  /** Short note such as Full-time or Contract, Remote. */
  type?: string;
  period: string;
  highlights: string[];
  tech: string[];
}

export type SkillCategory = 'Frontend' | 'Backend' | 'Tooling' | 'Design';

export interface Skill {
  id: string;
  name: string;
  category: SkillCategory;
}
