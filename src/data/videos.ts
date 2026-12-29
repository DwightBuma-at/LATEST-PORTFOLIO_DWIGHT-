export interface VideoFolder {
  id: string;
  title: string;
  summary: string;
  /** Whether the videos in it are tall (9:16) or wide (16:9). */
  shape: 'vertical' | 'wide';
  /** Words that open this folder from the search field. */
  keywords: string[];
}

export interface VideoProject {
  id: string;
  /** Which folder it goes in, such as 'ugc-ads'. */
  folder: string;
  title: string;
  summary: string;
  type: string;
  length: string;
  src: string;
  poster: string;
}

/** The folders on the Projects page while Video Editing is on. */
export const videoFolders: VideoFolder[] = [
  {
    id: 'motion-graphics',
    title: 'Motion Graphics',
    summary: 'Animated product demos and explainers for apps and websites.',
    shape: 'wide',
    keywords: ['motion', 'animation', 'animated', 'explainer', 'demo', 'demos'],
  },
  {
    id: 'ugc-ads',
    title: 'E-commerce and UGC Ads',
    summary: 'Short product ads and creator-style videos for social media.',
    shape: 'vertical',
    keywords: ['ugc', 'ad', 'ads', 'ecommerce', 'e commerce', 'product'],
  },
  {
    id: 'reels-and-shorts',
    title: 'Reels and Shorts',
    summary: 'Quick vertical videos for Instagram, TikTok, and YouTube.',
    shape: 'vertical',
    keywords: ['reel', 'reels', 'short', 'shorts', 'tiktok'],
  },
  {
    id: 'clips',
    title: 'Clips from Long Videos',
    summary: 'The best moments of podcasts, interviews, and long videos, cut into clips.',
    shape: 'vertical',
    keywords: ['clip', 'clips', 'podcast', 'interview'],
  },
  {
    id: 'real-estate',
    title: 'Real Estate Videos',
    summary: 'Property tours and listing videos.',
    shape: 'wide',
    keywords: ['real estate', 'property', 'listing', 'house'],
  },
  {
    id: 'faceless-youtube',
    title: 'Faceless YouTube',
    summary: 'Narrated videos for channels where nobody appears on camera.',
    shape: 'wide',
    keywords: ['faceless', 'youtube', 'documentary'],
  },
];

/**
 * Only video work goes here, not the web development projects. Each one shows as a row in its folder:
 * the player on the left, then the title, type, length, and summary on the right. To add one, put the video and a cover
 * image in public/videos/, then add:
 *
 * {
 *   id: 'my-video',
 *   folder: 'ugc-ads',
 *   title: 'My video',
 *   summary: 'One or two sentences about it.',
 *   type: 'Sample ad',
 *   length: '0:30',
 *   src: '/videos/my-video.mp4',
 *   poster: '/videos/my-video.jpg',
 * }
 */
export const videos: VideoProject[] = [];
