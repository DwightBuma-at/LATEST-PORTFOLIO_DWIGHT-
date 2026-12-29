import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ZeroIcon } from '@/components/common/ZeroIcon';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { VIDEO_WELCOME, WEB_WELCOME } from '@/data/zero';

const EASE_OUT = [0.22, 1, 0.36, 1] as const;
const FOCUS_RING =
  'focus-visible:ring-2 focus-visible:ring-[#D97757] focus-visible:ring-offset-2 focus-visible:outline-none';
const PRIMARY = `inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#D97757] px-5 text-[14.5px] font-medium text-[#141413] transition-colors hover:bg-[#E28765] ${FOCUS_RING}`;
const SECONDARY = `inline-flex h-11 items-center justify-center gap-2 rounded-xl px-4 text-[14.5px] font-medium text-[#3D3C38] transition-colors hover:bg-[#F2F2EF] ${FOCUS_RING}`;

/** The last two buttons share one full row on phones. */
const LAST_BUTTON = 'whitespace-nowrap max-sm:flex-1 max-sm:px-2';

/** Zero's pose on each slide: wave, look over the list, dive, and hop. */
const POSES = [
  { rotate: [0, -14, 14, -14, 14, 0], x: 0, y: 0 },
  { rotate: [0, 10, 10, 0], x: 0, y: [0, 6, 6, 0] },
  { rotate: [0, 90, 82, 96, 90, 0], x: [0, -40, 0, 40, 40, 0], y: 0 },
  { rotate: 0, x: 0, y: [0, -8, 4, -8, 0] },
];

interface ZeroWelcomeProps {
  isOpen: boolean;
  isVideo: boolean;
  onClose: () => void;
  onStartTour: () => void;
}

/** Zero's introduction. It opens on a first visit, and again from his panel. */
export function ZeroWelcome({ isOpen, isVideo, onClose, onStartTour }: ZeroWelcomeProps) {
  const [index, setIndex] = useState(0);
  const slides = isVideo ? VIDEO_WELCOME : WEB_WELCOME;
  const slide = slides[Math.min(index, slides.length - 1)];
  const isLast = index >= slides.length - 1;

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent
        showCloseButton={false}
        onOpenAutoFocus={(event) => {
          // Start on the dialog itself, so Enter does not skip by accident.
          event.preventDefault();
          (event.currentTarget as HTMLElement).focus();
        }}
        onPointerDownOutside={(event) => event.preventDefault()}
        onAnimationEnd={() => {
          if (!isOpen) setIndex(0);
        }}
        className="flex max-h-[calc(100dvh-2rem)] w-[calc(100vw-2rem)] max-w-[520px] flex-col gap-0 overflow-hidden rounded-3xl border-0 bg-white p-0 font-[family-name:var(--font-geist)] text-[#141413] outline-none sm:max-w-[520px]"
      >
        {/* Stage */}
        <div className="relative flex h-[176px] shrink-0 items-center justify-center overflow-hidden bg-[#F5EDE3] sm:h-[200px] [@media(max-height:480px)]:h-[84px]! [@media(max-height:640px)]:h-[124px]">
          <span
            aria-hidden="true"
            className="absolute -bottom-[150px] h-[260px] w-[420px] rounded-[50%] bg-[#D97757]/25"
          />
          <motion.div
            key={index}
            className="mt-4 [@media(max-height:480px)]:mt-3!"
            animate={POSES[index % POSES.length]}
            transition={{ duration: 1.9, delay: 0.25, ease: 'easeInOut' }}
          >
            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ZeroIcon className="h-[116px] w-[116px] [@media(max-height:480px)]:h-[56px]! [@media(max-height:480px)]:w-[56px]! [@media(max-height:640px)]:h-[80px] [@media(max-height:640px)]:w-[80px]" />
            </motion.div>
          </motion.div>
          <button
            type="button"
            onClick={onClose}
            className={`absolute top-3 right-3 inline-flex h-9 items-center rounded-lg px-3 text-[14px] font-medium text-[#3D3C38] transition-colors hover:bg-white/70 ${FOCUS_RING}`}
          >
            Skip
          </button>
        </div>

        {/* Words */}
        <div className="min-h-0 flex-1 overflow-y-auto px-6 pt-6 sm:px-8 sm:pt-7">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={slide.title}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.22, ease: EASE_OUT }}
              className="sm:min-h-[150px]"
            >
              <DialogTitle className="font-serif text-[26px] leading-[1.2] font-normal tracking-[-0.015em] sm:text-[30px]">
                {slide.title}
              </DialogTitle>
              <DialogDescription className="mt-2 text-[15.5px] leading-[1.6] text-[#3D3C38]">
                {slide.text}
              </DialogDescription>
              {slide.pages ? (
                <dl className="mt-4 divide-y divide-[#EFEFED] border-y border-[#EFEFED]">
                  {slide.pages.map((page, order) => (
                    <motion.div
                      key={page.name}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: 0.1 + order * 0.05, ease: EASE_OUT }}
                      className="flex items-baseline gap-4 py-2 text-[14.5px]"
                    >
                      <dt className="w-[92px] shrink-0 font-medium">{page.name}</dt>
                      <dd className="text-[#5C5B57]">{page.text}</dd>
                    </motion.div>
                  ))}
                </dl>
              ) : null}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Steps and buttons */}
        <div className="flex shrink-0 flex-wrap items-center justify-between gap-x-3 gap-y-3 px-6 pt-5 pb-6 sm:px-8 sm:pb-7">
          <div className="flex items-center gap-1.5">
            <span className="sr-only">
              Step {index + 1} of {slides.length}
            </span>
            {slides.map((item, order) => (
              <span
                key={item.title}
                aria-hidden="true"
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  order === index ? 'w-6 bg-[#D97757]' : 'w-1.5 bg-[#D6D2C8]'
                }`}
              />
            ))}
          </div>
          <div className={`ml-auto flex items-center gap-1.5 ${isLast ? 'w-full sm:w-auto' : ''}`}>
            {isLast ? (
              <>
                <button type="button" onClick={onClose} className={`${SECONDARY} ${LAST_BUTTON}`}>
                  Explore on my own
                </button>
                <button type="button" onClick={onStartTour} className={`${PRIMARY} ${LAST_BUTTON}`}>
                  Show me around
                </button>
              </>
            ) : (
              <>
                {index > 0 ? (
                  <button
                    type="button"
                    onClick={() => setIndex((value) => value - 1)}
                    className={SECONDARY}
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    Back
                  </button>
                ) : null}
                <button
                  type="button"
                  onClick={() => setIndex((value) => value + 1)}
                  className={PRIMARY}
                >
                  Next
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
