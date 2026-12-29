import { useState } from 'react';
import { Outlet, useLocation } from 'react-router';
import { PortfolioPromptBar } from '@/components/common/PortfolioPromptBar';
import { ZeroGuide } from '@/components/common/ZeroGuide';
import Sidebar from '@/layouts/Sidebar';
import { useFocusMode } from '@/lib/focusMode';
import { useClickSounds } from '@/lib/useClickSounds';

export interface MainLayoutOutletContext {
  isWarmBeige: boolean;
}

const WARM_STORAGE_KEY = 'portfolio-warm-surface';

const MODULE_TITLES: Record<string, string> = {
  '/about': 'Who is Dwight?',
  '/projects': 'What has Dwight built?',
  '/experience': 'Where has Dwight worked?',
  '/tech-stack': 'What technologies does Dwight use?',
  '/gear': 'What gear does Dwight use?',
  '/contact': 'How can I hire Dwight?',
};

function getInitialWarmState(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(WARM_STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

export default function MainLayout() {
  useClickSounds();
  const { search } = useLocation();
  const { isVideo, page } = useFocusMode();
  const [isWarmBeige, setIsWarmBeige] = useState<boolean>(getInitialWarmState);
  const showBottomPromptBar = page !== '/';

  const headerTitle =
    page === '/search'
      ? new URLSearchParams(search).get('q')?.trim() || 'Search'
      : isVideo && page === '/projects'
        ? 'What videos has Dwight made?'
        : MODULE_TITLES[page];

  const toggleWarmBeige = () => {
    setIsWarmBeige((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(WARM_STORAGE_KEY, String(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  return (
    <div
      className={`flex h-dvh overflow-hidden text-[#141413] transition-colors duration-200 ${
        isWarmBeige ? 'bg-[#F5F2EB]' : 'bg-white'
      }`}
    >
      <Sidebar />
      <main
        id="main-content"
        className="relative flex h-dvh min-w-0 flex-1 flex-col overflow-hidden"
      >
        {headerTitle ? (
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute top-0 right-0 left-0 z-20 h-12 transition-colors md:right-3 ${
              isWarmBeige ? 'bg-[#F5F2EB]' : 'bg-white'
            }`}
          />
        ) : null}
        {headerTitle ? (
          <div className="pointer-events-none absolute top-3.5 left-13 z-30 max-w-[calc(100%-7rem)] md:left-6">
            <p className="truncate font-[family-name:var(--font-geist)] text-[13.5px] font-medium text-[#5C5B57] select-none">
              {headerTitle}
            </p>
          </div>
        ) : null}

        <ZeroGuide isWarmBeige={isWarmBeige} onToggleWarm={toggleWarmBeige} />

        <div className="flex-1 [scrollbar-gutter:stable] overflow-y-auto">
          <Outlet context={{ isWarmBeige } satisfies MainLayoutOutletContext} />
        </div>

        {showBottomPromptBar ? (
          <div
            className={`shrink-0 px-4 pt-2 pb-5 transition-colors sm:px-8 [@media(max-height:480px)]:pb-2 ${
              isWarmBeige ? 'bg-[#F5F2EB]' : 'bg-white'
            }`}
          >
            <div className="mx-auto w-full max-w-[720px]">
              <PortfolioPromptBar
                isWarmBeige={isWarmBeige}
                placeholder="Ask a follow-up about Dwight..."
              />
            </div>
          </div>
        ) : null}
      </main>
    </div>
  );
}
