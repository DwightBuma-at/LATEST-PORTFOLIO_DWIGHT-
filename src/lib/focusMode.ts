import { createContext, useContext } from 'react';

export const FOCUS_MODES = [
  { id: 'web-development', label: 'Web Development', role: 'Full Stack Developer' },
  { id: 'video-editing', label: 'Video Editing', role: 'Video Editing' },
] as const;

export type FocusMode = (typeof FOCUS_MODES)[number]['id'];

/** Video Editing has its own links, so it can be shared: /video, /video/projects, and so on. */
export const VIDEO_BASE = '/video';

/** The only pages in the menus while Video Editing is on. */
const VIDEO_PAGES = ['/about', '/projects', '/gear', '/contact'];

export function isVideoPage(path: string) {
  return VIDEO_PAGES.includes(path);
}

export interface FocusModeValue {
  mode: FocusMode;
  isVideo: boolean;
  /** Shown next to Dwight's name. */
  role: string;
  setMode: (mode: FocusMode) => void;
  /** The current page without /video in front, such as /projects. */
  page: string;
  /** Adds /video in front of a link while Video Editing is on. */
  toPath: (path: string) => string;
}

export const FocusModeContext = createContext<FocusModeValue | null>(null);

export function useFocusMode(): FocusModeValue {
  const value = useContext(FocusModeContext);
  if (!value) throw new Error('useFocusMode must be used inside FocusModeProvider');
  return value;
}
