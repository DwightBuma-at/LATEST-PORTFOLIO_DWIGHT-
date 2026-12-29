import { Fragment, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Link, useOutletContext } from 'react-router';
import portraitPhoto from '@/assets/my pic.webp';
import canalPhoto from '@/assets/mypic2.png';
import barongPhoto from '@/assets/mypic3.png';
import { ClaudeResponseShell } from '@/components/common/ClaudeResponseShell';
import { KeepExploring } from '@/components/common/KeepExploring';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { portfolio } from '@/data/portfolio';
import type { MainLayoutOutletContext } from '@/layouts/MainLayout';
import { useFocusMode, VIDEO_BASE } from '@/lib/focusMode';

const ADDU_LABEL = 'Ateneo de Davao University';
const ADDU_URL =
  'https://www.addu.edu.ph/addu-tops-mindanao-private-universities-qs-asia-rankings-2027/';

const PHOTOS = [
  {
    id: 1,
    label: 'Portrait',
    src: portraitPhoto,
    alt: 'Graduation portrait of Dwight in a black academic gown with a gold hood',
  },
  {
    id: 2,
    label: 'By the canal',
    src: canalPhoto,
    alt: 'Dwight in a white polo shirt, leaning on a railing beside a canal with colorful buildings',
  },
  {
    id: 3,
    label: 'In a barong',
    src: barongPhoto,
    alt: 'Mirror photo of Dwight wearing an embroidered cream barong',
  },
] as const;

const ARROW_BUTTON =
  'inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#5C5B57] transition-colors hover:bg-[#F2F2EF] hover:text-[#141413] focus-visible:ring-2 focus-visible:ring-[#D97757] focus-visible:outline-none';

const VIDEO_LINK_LABEL = 'view projects';
const BIO_LINK_CLASS =
  'rounded-sm font-medium text-[#1D4ED8] underline underline-offset-2 transition-colors hover:text-[#1E40AF] focus-visible:ring-2 focus-visible:ring-[#D97757] focus-visible:outline-none';

/** Turns the university name and "view projects" into links. */
function BioText({ text }: { text: string }) {
  return text.split(new RegExp(`(${ADDU_LABEL}|${VIDEO_LINK_LABEL})`)).map((part, index) => {
    if (part === ADDU_LABEL) {
      return (
        <Tooltip key={index}>
          <TooltipTrigger asChild>
            <a href={ADDU_URL} target="_blank" rel="noopener noreferrer" className={BIO_LINK_CLASS}>
              {part}
            </a>
          </TooltipTrigger>
          <TooltipContent side="top">Visit link</TooltipContent>
        </Tooltip>
      );
    }
    if (part === VIDEO_LINK_LABEL) {
      return (
        <Link
          key={index}
          to={`${VIDEO_BASE}/projects`}
          aria-label="View video editing projects"
          className={BIO_LINK_CLASS}
        >
          {part}
        </Link>
      );
    }
    return <Fragment key={index}>{part}</Fragment>;
  });
}

export default function About() {
  const { isWarmBeige } = useOutletContext<MainLayoutOutletContext>();
  const { isVideo } = useFocusMode();
  const bio = isVideo ? portfolio.video : portfolio;
  const [activeIndex, setActiveIndex] = useState(0);

  const stepPhoto = (step: number) =>
    setActiveIndex((index) => (index + step + PHOTOS.length) % PHOTOS.length);

  const currentPhoto = PHOTOS[activeIndex];

  return (
    <ClaudeResponseShell
      prompt="Who is Dwight?"
      isWarmBeige={isWarmBeige}
      ariaLabelledBy="about-heading"
    >
      <div className="space-y-6">
        {/* Header */}
        <div className="space-y-1.5">
          <h1
            id="about-heading"
            className="font-serif text-[28px] leading-[1.18] font-normal tracking-[-0.015em] text-[#141413] sm:text-[34px]"
          >
            {portfolio.fullName}
          </h1>
          <p className="flex flex-wrap items-center gap-1.5 font-[family-name:var(--font-geist)] text-[14px] font-medium text-[#5C5B57]">
            <span>{bio.role}</span>
            <span aria-hidden="true">&middot;</span>
            <span>{bio.specialty}</span>
          </p>
        </div>

        {/* Stacked photo deck directly below subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.48, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-start gap-3"
        >
          <div className="relative aspect-square w-full max-w-[420px]">
            {/* Back-most subtle stacked card */}
            <div
              aria-hidden="true"
              className={`absolute inset-0 translate-x-2.5 translate-y-1.5 rotate-[3deg] rounded-2xl border transition-colors ${
                isWarmBeige
                  ? 'border-[#DFDBD0] bg-[#E8E3D8]'
                  : 'border-[#E6E6E2] bg-[#EFEFED]'
              }`}
            />
            {/* Middle subtle stacked card */}
            <div
              aria-hidden="true"
              className={`absolute inset-0 -translate-x-1.5 translate-y-1 -rotate-[2.5deg] rounded-2xl border transition-colors ${
                isWarmBeige
                  ? 'border-[#D8D3C7] bg-[#EFEBE2]'
                  : 'border-[#E2E2DD] bg-[#F5F5F3]'
              }`}
            />

            {/* Active photo card, click for the next photo */}
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.button
                key={currentPhoto.id}
                type="button"
                onClick={() => stepPhoto(1)}
                aria-label={`${currentPhoto.alt}. Click for the next photo.`}
                initial={{ opacity: 0, scale: 0.94, x: 24, rotate: 2.5 }}
                animate={{ opacity: 1, scale: 1, x: 0, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.94, x: -28, rotate: -3 }}
                transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                className={`absolute inset-0 w-full cursor-pointer overflow-hidden rounded-2xl border shadow-[0_6px_24px_rgba(0,0,0,0.06)] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97757] ${
                  isWarmBeige ? 'border-[#DFDBD0]' : 'border-[#E2E2DD]'
                }`}
              >
                <img
                  src={currentPhoto.src}
                  alt={currentPhoto.alt}
                  className="h-full w-full object-cover"
                />
              </motion.button>
            </AnimatePresence>

            {/* Full screen view */}
            <Dialog>
              <DialogTrigger asChild>
                <button
                  type="button"
                  aria-label="View photo full screen"
                  title="View full screen"
                  className="absolute top-3 right-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#141413] shadow-[0_1px_4px_rgba(0,0,0,0.2)] transition-colors hover:bg-white focus-visible:ring-2 focus-visible:ring-[#D97757] focus-visible:outline-none"
                >
                  <Maximize2 className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                </button>
              </DialogTrigger>
              <DialogContent className="w-fit max-w-none border-0 bg-transparent p-0 shadow-none sm:max-w-none [&>[data-slot=dialog-close]]:rounded-full [&>[data-slot=dialog-close]]:bg-white [&>[data-slot=dialog-close]]:p-2 [&>[data-slot=dialog-close]]:text-[#141413] [&>[data-slot=dialog-close]]:opacity-100">
                <DialogTitle className="sr-only">{currentPhoto.label}</DialogTitle>
                <DialogDescription className="sr-only">{currentPhoto.alt}</DialogDescription>
                <img
                  src={currentPhoto.src}
                  alt=""
                  className="h-[min(calc(100dvh-2rem),calc(100vw-2rem))] w-auto max-w-[calc(100vw-2rem)] rounded-2xl object-contain"
                />
              </DialogContent>
            </Dialog>
          </div>

          {/* Previous, dots, next */}
          <div className="flex w-full max-w-[420px] items-center justify-center gap-3 pt-1">
            <button
              type="button"
              aria-label="Previous photo"
              onClick={() => stepPhoto(-1)}
              className={ARROW_BUTTON}
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <div className="flex items-center gap-2" role="tablist" aria-label="Select photo">
              {PHOTOS.map((slot, index) => {
                const isSelected = index === activeIndex;
                return (
                  <button
                    key={slot.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={slot.label}
                    onClick={() => setActiveIndex(index)}
                    className={`relative h-1.5 rounded-full transition-all before:absolute before:-inset-x-[4px] before:-inset-y-[10px] ${
                      isSelected ? 'w-5 bg-[#D97757]' : 'w-1.5 bg-[#CFCAC0] hover:bg-[#9C978D]'
                    }`}
                  />
                );
              })}
            </div>
            <button
              type="button"
              aria-label="Next photo"
              onClick={() => stepPhoto(1)}
              className={ARROW_BUTTON}
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </motion.div>

        {/* Staggered Bio paragraphs */}
        <div className="space-y-4 font-[family-name:var(--font-geist)] text-[15.5px] leading-[1.78] text-[#2E2D2A]">
          {bio.aboutParagraphs.map((paragraph, index) => (
            <motion.p
              key={paragraph}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.08 * (index + 1), ease: [0.16, 1, 0.3, 1] }}
            >
              <BioText text={paragraph} />
            </motion.p>
          ))}
        </div>

        <KeepExploring
          links={[
            { label: "What is Dwight's experience?", to: '/experience' },
            { label: 'What has Dwight built?', to: '/projects' },
            { label: 'What gear does Dwight use?', to: '/gear' },
          ]}
          delay={0.22}
        />
      </div>
    </ClaudeResponseShell>
  );
}
