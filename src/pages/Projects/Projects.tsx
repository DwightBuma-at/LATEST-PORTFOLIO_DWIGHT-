import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Mail } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Link, useOutletContext, useSearchParams } from 'react-router';
import { ClaudeResponseShell } from '@/components/common/ClaudeResponseShell';
import { KeepExploring } from '@/components/common/KeepExploring';
import { portfolio } from '@/data/portfolio';
import { projects } from '@/data/projects';
import type { MainLayoutOutletContext } from '@/layouts/MainLayout';
import { useFocusMode } from '@/lib/focusMode';
import { ProjectCard } from '@/pages/Projects/components/ProjectCard';
import { ProjectFacts } from '@/pages/Projects/components/ProjectFacts';
import { ProjectGallery } from '@/pages/Projects/components/ProjectGallery';
import { ProjectOverview } from '@/pages/Projects/components/ProjectOverview';
import { Reveal } from '@/pages/Projects/components/Reveal';
import { VideoProjects } from '@/pages/Projects/components/VideoProjects';
import { EASE_OUT } from '@/pages/Projects/components/motion';
import type { Project } from '@/types';

const FOLLOW_UP_LINKS = [
  { label: 'What technologies does Dwight use?', to: '/tech-stack' },
  { label: "What is Dwight's experience?", to: '/experience' },
  { label: 'How can I hire Dwight?', to: '/contact' },
] as const;

const FOCUS_RING = 'focus-visible:ring-2 focus-visible:ring-[#D97757] focus-visible:outline-none';

/** The next finished project, going back to the first after the last. Skips empty placeholders. */
function getNextProject(current: Project): Project | undefined {
  const finished = projects.filter((item) => item.sections);
  const next = finished[(finished.indexOf(current) + 1) % finished.length];
  return next?.id === current.id ? undefined : next;
}

function ProjectList({ isWarmBeige }: { isWarmBeige: boolean }) {
  const [openId, setOpenId] = useState<string | null>(projects[0]?.id ?? null);

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1
          id="projects-heading"
          className="font-serif text-[28px] leading-[1.18] font-normal tracking-[-0.015em] text-[#141413] sm:text-[34px]"
        >
          Projects
        </h1>
        <p className="font-[family-name:var(--font-geist)] text-[15.5px] leading-[1.7] text-[#2E2D2A]">
          A selection of what Dwight has built. Open a project for the details.
        </p>
      </div>

      <ul className="space-y-3">
        {projects.map((project, index) => (
          <motion.li
            key={project.id}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 + index * 0.07, ease: EASE_OUT }}
          >
            <ProjectCard
              project={project}
              isWarmBeige={isWarmBeige}
              isOpen={openId === project.id}
              onToggle={() => setOpenId((id) => (id === project.id ? null : project.id))}
            />
          </motion.li>
        ))}
      </ul>

      <KeepExploring links={FOLLOW_UP_LINKS} delay={0.14} />
    </div>
  );
}

function ProjectDetail({ project, isWarmBeige }: { project: Project; isWarmBeige: boolean }) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const nextProject = getNextProject(project);

  // Start at the top when moving from one project to the next.
  useEffect(() => {
    rootRef.current?.closest('article')?.scrollIntoView();
  }, []);

  return (
    <div ref={rootRef} className="space-y-8 font-[family-name:var(--font-geist)]">
      <div className="space-y-4">
        <Link
          to="/projects"
          state={{ skipThinking: true }}
          className={`inline-flex items-center gap-1.5 rounded-sm py-1 text-[14px] text-[#5C5B57] transition-colors hover:text-[#141413] ${FOCUS_RING}`}
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
          All projects
        </Link>
        <h1
          id="projects-heading"
          className="font-serif text-[28px] leading-[1.18] font-normal tracking-[-0.015em] break-words text-[#141413] sm:text-[34px]"
        >
          {project.title}
        </h1>
        {project.sections ? (
          <p className="text-[14px] text-[#5C5B57] tabular-nums">Built in {project.year}</p>
        ) : null}
        <p className="text-[15.5px] leading-[1.7] text-[#2E2D2A]">{project.summary}</p>
      </div>

      <ProjectFacts project={project} isWarmBeige={isWarmBeige} />

      {project.media ? (
        <Reveal>
          <video
            controls
            playsInline
            preload="none"
            poster={project.media.video.poster}
            width={1920}
            height={1080}
            aria-label={`${project.title} video with voice-over`}
            className={`aspect-video h-auto w-full rounded-2xl bg-[#04102B] ${FOCUS_RING}`}
          >
            <source src={project.media.video.src} type="video/mp4" />
          </video>
        </Reveal>
      ) : null}

      {project.sections ? (
        <ProjectOverview sections={project.sections} isWarmBeige={isWarmBeige} />
      ) : null}

      {project.media ? (
        <Reveal>
          <ProjectGallery title={project.title} images={project.media.images} />
        </Reveal>
      ) : null}

      {nextProject ? (
        <Reveal>
          <Link
            to={`/projects?project=${nextProject.id}`}
            state={{ skipThinking: true }}
            className={`group flex items-center justify-between gap-4 rounded-2xl border p-5 transition-colors ${FOCUS_RING} ${
              isWarmBeige
                ? 'border-[#DFDBD0] hover:bg-[#FAF8F3]'
                : 'border-[#E5E5E0] hover:bg-[#F9F9F7]'
            }`}
          >
            <span className="min-w-0">
              <span className="block text-[13px] text-[#5C5B57]">Next project</span>
              <span className="mt-0.5 block font-serif text-[20px] break-words text-[#141413]">
                {nextProject.title}
              </span>
            </span>
            <ArrowRight
              className="h-5 w-5 shrink-0 text-[#5C5B57] transition-transform group-hover:translate-x-1 group-hover:text-[#141413]"
              strokeWidth={1.8}
              aria-hidden="true"
            />
          </Link>
        </Reveal>
      ) : null}

      {project.sections ? (
        <Reveal>
          <div
            className={`flex flex-col items-start justify-between gap-4 rounded-2xl border p-5 sm:flex-row sm:items-center ${
              isWarmBeige ? 'border-[#DFDBD0] bg-[#FAF8F3]' : 'border-[#E5E5E0] bg-[#F9F9F7]'
            }`}
          >
            <p className="font-serif text-[20px] text-[#141413]">Need something like this built?</p>
            <a
              href={`mailto:${portfolio.email}`}
              className={`inline-flex h-10 shrink-0 items-center gap-2 rounded-full bg-[#D97757] px-4.5 text-[14.5px] font-medium text-[#141413] transition-all hover:bg-[#E28765] hover:shadow-[0_4px_14px_rgba(217,119,87,0.35)] ${FOCUS_RING}`}
            >
              <Mail className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
              Email Dwight
            </a>
          </div>
        </Reveal>
      ) : null}

      <KeepExploring links={FOLLOW_UP_LINKS} delay={0.08} />
    </div>
  );
}

export default function Projects() {
  const { isWarmBeige } = useOutletContext<MainLayoutOutletContext>();
  const { isVideo } = useFocusMode();
  const contentRef = useRef<HTMLDivElement | null>(null);
  const [searchParams] = useSearchParams();
  const projectId = searchParams.get('project');
  // An unknown id falls back to the full list.
  const project = projects.find((item) => item.id === projectId);

  // Start at the top when switching between web and video projects.
  useEffect(() => {
    contentRef.current?.closest('article')?.scrollIntoView();
  }, [isVideo]);

  const listPrompt = isVideo ? 'What videos has Dwight made?' : 'What has Dwight built?';

  return (
    <ClaudeResponseShell
      prompt={project ? `Tell me about ${project.title}` : listPrompt}
      isWarmBeige={isWarmBeige}
      ariaLabelledBy="projects-heading"
    >
      <div ref={contentRef}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={isVideo ? 'video' : 'web'}
            initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -12, filter: 'blur(6px)' }}
            transition={{ duration: 0.28, ease: EASE_OUT }}
          >
            {isVideo ? (
              <VideoProjects isWarmBeige={isWarmBeige} />
            ) : project ? (
              <ProjectDetail key={project.id} project={project} isWarmBeige={isWarmBeige} />
            ) : (
              <ProjectList isWarmBeige={isWarmBeige} />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </ClaudeResponseShell>
  );
}
