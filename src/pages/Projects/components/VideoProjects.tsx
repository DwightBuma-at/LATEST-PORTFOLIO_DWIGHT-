import { useEffect, useRef } from 'react';
import { ArrowLeft, Mail } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Link, useSearchParams } from 'react-router';
import { KeepExploring } from '@/components/common/KeepExploring';
import { portfolio } from '@/data/portfolio';
import { videoFolders, videos, type VideoFolder } from '@/data/videos';
import { useFocusMode } from '@/lib/focusMode';
import { EASE_OUT } from '@/pages/Projects/components/motion';
import { VideoFolderCard } from '@/pages/Projects/components/VideoFolderCard';

const FOLLOW_UP_LINKS = [
  { label: 'Who is Dwight?', to: '/about' },
  { label: 'How can I hire Dwight?', to: '/contact' },
] as const;

const HEADING_CLASS =
  'font-serif text-[28px] leading-[1.18] font-normal tracking-[-0.015em] text-[#141413] sm:text-[34px]';

function listClass(isWarmBeige: boolean) {
  return `divide-y overflow-hidden rounded-2xl border ${
    isWarmBeige
      ? 'divide-[#E6E1D6] border-[#DFDBD0] bg-[#FAF8F3]'
      : 'divide-[#EFEFED] border-[#E5E5E0] bg-white'
  }`;
}

/** Only one video plays at a time. */
function pauseOthers(current: HTMLVideoElement) {
  document.querySelectorAll('video').forEach((video) => {
    if (video !== current) video.pause();
  });
}

function FolderList() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 id="projects-heading" className={HEADING_CLASS}>
          Video projects
        </h1>
        <p className="text-[15.5px] leading-[1.7] text-[#2E2D2A]">
          Open a folder to see the videos inside.
        </p>
      </div>
      <ul className="-mx-3 grid grid-cols-2 gap-x-2 gap-y-4 sm:grid-cols-3">
        {videoFolders.map((folder, index) => (
          <motion.li
            key={folder.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05 + index * 0.06, ease: EASE_OUT }}
          >
            <VideoFolderCard folder={folder} />
          </motion.li>
        ))}
      </ul>
    </div>
  );
}

function OpenFolder({ folder, isWarmBeige }: { folder: VideoFolder; isWarmBeige: boolean }) {
  const { toPath } = useFocusMode();
  const items = videos.filter((video) => video.folder === folder.id);
  const isVertical = folder.shape === 'vertical';

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <Link
          to={toPath('/projects')}
          state={{ skipThinking: true }}
          className="inline-flex items-center gap-1.5 rounded-sm py-1 text-[14px] text-[#5C5B57] transition-colors hover:text-[#141413] focus-visible:ring-2 focus-visible:ring-[#D97757] focus-visible:outline-none"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
          All folders
        </Link>
        <h1 id="projects-heading" className={HEADING_CLASS}>
          {folder.title}
        </h1>
        <p className="text-[15.5px] leading-[1.7] text-[#2E2D2A]">{folder.summary}</p>
      </div>

      {items.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-[#CFCAC0] px-5 py-12 text-center text-[15px] text-[#5C5B57]">
          Videos for this folder are on the way.
        </p>
      ) : (
        <ul className={listClass(isWarmBeige)}>
          {items.map((video, index) => (
            <motion.li
              key={video.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05 + index * 0.06, ease: EASE_OUT }}
              className="flex flex-col gap-4 p-4 sm:flex-row sm:gap-6 sm:p-5"
            >
              <video
                controls
                playsInline
                preload="none"
                poster={video.poster}
                onPlay={(event) => pauseOthers(event.currentTarget)}
                aria-label={`${video.title}, ${video.type}`}
                className={`shrink-0 self-start rounded-xl bg-[#141413] focus-visible:ring-2 focus-visible:ring-[#D97757] focus-visible:outline-none ${
                  isVertical
                    ? 'aspect-[9/16] w-full max-w-[240px]'
                    : 'aspect-video w-full sm:w-[48%]'
                }`}
              >
                <source src={video.src} type="video/mp4" />
              </video>
              <div className="min-w-0 space-y-1.5">
                <h2 className="font-serif text-[20px] leading-snug text-[#141413]">
                  {video.title}
                </h2>
                <p className="text-[13.5px] text-[#5C5B57] tabular-nums">
                  {video.type} &middot; {video.length}
                </p>
                <p className="text-[14.5px] leading-[1.65] text-[#2E2D2A]">{video.summary}</p>
              </div>
            </motion.li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function VideoProjects({ isWarmBeige }: { isWarmBeige: boolean }) {
  const [searchParams] = useSearchParams();
  const rootRef = useRef<HTMLDivElement | null>(null);
  const folderId = searchParams.get('folder');
  // An unknown folder falls back to the full list.
  const folder = videoFolders.find((item) => item.id === folderId);

  useEffect(() => {
    rootRef.current?.closest('article')?.scrollIntoView();
  }, [folder]);

  return (
    <div ref={rootRef} className="space-y-8 font-[family-name:var(--font-geist)]">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={folder?.id ?? 'folders'}
          initial={{ opacity: 0, scale: folder ? 0.96 : 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: folder ? 0.96 : 1.03 }}
          transition={{ duration: 0.22, ease: EASE_OUT }}
        >
          {folder ? <OpenFolder folder={folder} isWarmBeige={isWarmBeige} /> : <FolderList />}
        </motion.div>
      </AnimatePresence>

      <div
        className={`flex flex-col items-start justify-between gap-4 rounded-2xl border p-5 sm:flex-row sm:items-center ${
          isWarmBeige ? 'border-[#DFDBD0] bg-[#FAF8F3]' : 'border-[#E5E5E0] bg-[#F9F9F7]'
        }`}
      >
        <p className="font-serif text-[20px] text-[#141413]">Have a video in mind?</p>
        <a
          href={`mailto:${portfolio.email}`}
          className="inline-flex h-10 shrink-0 items-center gap-2 rounded-full bg-[#D97757] px-4.5 text-[14.5px] font-medium text-[#141413] transition-all hover:bg-[#E28765] focus-visible:ring-2 focus-visible:ring-[#D97757] focus-visible:outline-none"
        >
          <Mail className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
          Email Dwight
        </a>
      </div>

      <KeepExploring links={FOLLOW_UP_LINKS} delay={0.14} />
    </div>
  );
}
