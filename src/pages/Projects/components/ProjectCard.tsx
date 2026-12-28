import { useId } from 'react';
import { ArrowRight, BusFront, ChevronDown, Folder, ShieldCheck } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion, type Variants } from 'motion/react';
import { Link } from 'react-router';
import { BorderBeam } from '@/components/magicui/border-beam';
import { EASE_OUT } from '@/pages/Projects/components/motion';
import type { Project, ProjectIcon } from '@/types';

const ICONS: Record<ProjectIcon, typeof Folder> = { shield: ShieldCheck, bus: BusFront };

const BODY_VARIANTS: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.12 } },
};

const ITEM_VARIANTS: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE_OUT } },
};

const CHIP_VARIANTS: Variants = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.3, ease: EASE_OUT } },
};

interface ProjectCardProps {
  project: Project;
  isWarmBeige: boolean;
  isOpen: boolean;
  onToggle: () => void;
}

export function ProjectCard({ project, isWarmBeige, isOpen, onToggle }: ProjectCardProps) {
  const bodyId = useId();
  const reducedMotion = useReducedMotion();
  const { title, summary, tags, year, category, liveUrl, media, icon, themeColor } = project;
  const Icon = icon ? ICONS[icon] : Folder;
  const themed = Boolean(themeColor);
  const plainLineClass = isWarmBeige ? 'border-[#DFDBD0]' : 'border-[#E5E5E0]';
  const plainTileClass = isWarmBeige ? 'bg-[#F1EDE3]' : 'bg-[#F7F7F5]';
  const lineClass = themed ? 'border-white/20' : plainLineClass;
  const tileClass = themed ? 'bg-white/10' : plainTileClass;
  const titleClass = themed ? 'text-white' : 'text-[#141413]';
  const mutedClass = themed ? 'text-white/90' : 'text-[#5C5B57]';
  const accentClass = themed ? 'text-[#FFC93C]' : 'text-[#C15F3C]';

  return (
    <article
      style={themeColor ? { backgroundColor: themeColor } : undefined}
      className={`group/card relative rounded-2xl border font-[family-name:var(--font-geist)] transition-[border-color,box-shadow,translate] duration-300 ${
        isWarmBeige ? 'bg-[#FAF8F3]' : 'bg-white'
      } ${
        isOpen
          ? 'border-[#D97757]/50 shadow-[0_10px_32px_rgba(217,119,87,0.12)]'
          : `${lineClass} hover:-translate-y-0.5 hover:border-[#D97757]/50 hover:shadow-[0_6px_20px_rgba(0,0,0,0.05)]`
      }`}
    >
      <h2>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={bodyId}
          className="flex w-full items-center gap-3.5 rounded-2xl p-4 text-left outline-none focus-visible:ring-2 focus-visible:ring-[#D97757] sm:gap-4"
        >
          <span
            className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border ${accentClass} ${lineClass} ${tileClass}`}
          >
            <Icon
              className="h-5 w-5 transition-transform duration-300 group-hover/card:scale-110 group-hover/card:-rotate-6"
              strokeWidth={1.8}
              aria-hidden="true"
            />
          </span>
          <span className="min-w-0 flex-1">
            <span className={`block text-[16px] font-medium lg:truncate ${titleClass}`}>
              {title}
            </span>
            <span className={`mt-0.5 line-clamp-2 text-[14px] lg:line-clamp-1 ${mutedClass}`}>
              {summary}
            </span>
          </span>
          <span className="hidden shrink-0 flex-col items-end gap-1 sm:flex">
            {liveUrl ? (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#15803D]/35 bg-white px-2.5 py-0.5 text-[12px] font-medium text-[#166534]">
                <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#15803D] opacity-60" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#15803D]" />
                </span>
                Live
              </span>
            ) : null}
            {category ? (
              <span className={`text-[12.5px] ${themed ? 'text-white/90' : 'text-[#6B6A65]'}`}>
                {category}
              </span>
            ) : null}
          </span>
          <ChevronDown
            className={`h-[18px] w-[18px] shrink-0 transition-transform duration-300 ${accentClass} ${
              isOpen ? 'rotate-180' : ''
            }`}
            strokeWidth={1.8}
            aria-hidden="true"
          />
        </button>
      </h2>

      <div id={bodyId}>
        <AnimatePresence initial={false}>
          {isOpen ? (
            <motion.div
              key="body"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: reducedMotion ? 0 : 0.4, ease: EASE_OUT }}
              className="overflow-hidden"
            >
              <motion.div
                variants={BODY_VARIANTS}
                initial="hidden"
                animate="visible"
                className={`flex flex-col gap-5 border-t p-4 lg:flex-row ${lineClass}`}
              >
                {media ? (
                  <motion.div
                    variants={ITEM_VARIANTS}
                    className="shrink-0 overflow-hidden rounded-xl bg-[#04102B] lg:w-[42%] lg:self-start"
                  >
                    <video
                      src={media.preview.src}
                      poster={media.preview.poster}
                      autoPlay={!reducedMotion}
                      muted
                      loop
                      playsInline
                      preload="none"
                      width={640}
                      height={360}
                      aria-hidden="true"
                      className="aspect-video h-auto w-full transition-transform duration-700 ease-out group-hover/card:scale-[1.04]"
                    />
                  </motion.div>
                ) : null}

                <div className="min-w-0 flex-1 space-y-3">
                  <motion.p
                    variants={ITEM_VARIANTS}
                    className={`font-mono text-[12.5px] ${themed ? 'text-[#FFC93C]' : 'text-[#A84B2B]'}`}
                  >
                    {[category, year].filter(Boolean).join(' · ')}
                  </motion.p>
                  <motion.p
                    variants={ITEM_VARIANTS}
                    className={`text-[15px] leading-[1.65] ${themed ? 'text-white' : 'text-[#2E2D2A]'}`}
                  >
                    {summary}
                  </motion.p>
                  <motion.ul variants={BODY_VARIANTS} className="flex flex-wrap gap-2">
                    {tags.map((tag) => (
                      <motion.li
                        key={tag}
                        variants={CHIP_VARIANTS}
                        className={`rounded-lg border px-2.5 py-1 font-mono text-[12.5px] ${themed ? 'text-white' : 'text-[#3D3C38]'} ${lineClass} ${tileClass}`}
                      >
                        {tag}
                      </motion.li>
                    ))}
                  </motion.ul>
                  <motion.div variants={ITEM_VARIANTS} className="pt-1">
                    <Link
                      to={`/projects?project=${project.id}`}
                      state={{ recentLabel: title, skipThinking: true }}
                      aria-label={`Open case study: ${title}`}
                      className="group/link inline-flex h-10 items-center gap-2 rounded-full bg-[#D97757] px-4.5 text-[14.5px] font-medium text-[#141413] transition-all outline-none hover:bg-[#E28765] hover:shadow-[0_4px_14px_rgba(217,119,87,0.35)] focus-visible:ring-2 focus-visible:ring-[#141413] focus-visible:ring-offset-2"
                    >
                      Open case study
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-1"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </Link>
                  </motion.div>
                </div>
              </motion.div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>

      {isOpen && !reducedMotion ? (
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
          aria-hidden="true"
        >
          <BorderBeam
            size={120}
            duration={7}
            colorFrom="#F0B08F"
            colorTo="#D97757"
            borderWidth={1.5}
          />
        </div>
      ) : null}
    </article>
  );
}
