import { useEffect, type ReactNode } from 'react';
import { useLocation, useNavigate } from 'react-router';
import {
  FOCUS_MODES,
  FocusModeContext,
  isVideoPage,
  VIDEO_BASE,
  type FocusMode,
} from '@/lib/focusMode';

/** Pages that also exist under /video. */
function hasVideoVersion(path: string) {
  return path === '/' || path === '/search' || isVideoPage(path);
}

function addVideoBase(path: string) {
  const [pathname] = path.split('?');
  if (!hasVideoVersion(pathname) || path.includes('?project=')) return path;
  return path === '/' ? VIDEO_BASE : `${VIDEO_BASE}${path}`;
}

/** The link decides the mode: anything under /video is Video Editing. */
export function FocusModeProvider({ children }: { children: ReactNode }) {
  const { pathname, search } = useLocation();
  const navigate = useNavigate();

  const isVideo = pathname === VIDEO_BASE || pathname.startsWith(`${VIDEO_BASE}/`);
  const page = isVideo ? pathname.slice(VIDEO_BASE.length) || '/' : pathname;
  const mode: FocusMode = isVideo ? 'video-editing' : 'web-development';
  const role = FOCUS_MODES.find((item) => item.id === mode)?.role ?? FOCUS_MODES[0].role;

  useEffect(() => {
    document.title = `Dwight - ${role}`;
  }, [role]);

  const setMode = (next: FocusMode) => {
    if (next === mode) return;
    const target = `${page}${page === '/search' ? search : ''}`;
    const videoTarget = addVideoBase(hasVideoVersion(page) ? target : '/projects');
    navigate(next === 'video-editing' ? videoTarget : target, {
      // Switching modes is not a new question, so it stays out of Recents.
      state: { skipThinking: true, fromRecents: true },
    });
  };

  const toPath = (path: string) => (isVideo ? addVideoBase(path) : path);

  return (
    <FocusModeContext value={{ mode, isVideo, role, setMode, page, toPath }}>
      {children}
    </FocusModeContext>
  );
}
