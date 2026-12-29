import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useLocation, useNavigate } from 'react-router';
import { ZeroChat, type ChatMessage } from '@/components/common/ZeroChat';
import { ZeroIcon } from '@/components/common/ZeroIcon';
import { ZeroLine } from '@/components/common/ZeroLine';
import { ZeroWelcome } from '@/components/common/ZeroWelcome';
import { VIDEO_TOUR, WEB_TOUR, ZERO_GREETING, ZERO_NAME } from '@/data/zero';
import { useFocusMode } from '@/lib/focusMode';
import { useZeroMoves } from '@/lib/useZeroMoves';

const WELCOME_STORAGE_KEY = 'portfolio-zero-welcome';
/** Zero says one line soon after the site opens, then the next line every minute. */
const FIRST_LINE_MS = 1500;
const LINE_EVERY_MS = 60_000;
const LINE_VISIBLE_MS = 6000;

const FOCUS_RING = 'focus-visible:ring-2 focus-visible:ring-[#D97757] focus-visible:outline-none';
const PRIMARY = `inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#D97757] px-3.5 text-[13.5px] font-medium text-[#141413] transition-colors hover:bg-[#E28765] ${FOCUS_RING}`;
const SECONDARY = `inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#E2E2DD] bg-white px-3 text-[13.5px] font-medium text-[#141413] transition-colors hover:bg-[#F4F4F2] ${FOCUS_RING}`;

function hasSeenWelcome() {
  try {
    return window.localStorage.getItem(WELCOME_STORAGE_KEY) === 'yes';
  } catch {
    return true;
  }
}

interface ZeroGuideProps {
  isWarmBeige: boolean;
  onToggleWarm: () => void;
}

/** Zero's button at the top right, his panel, and the tour. */
export function ZeroGuide({ isWarmBeige, onToggleWarm }: ZeroGuideProps) {
  const { isVideo, page, toPath } = useFocusMode();
  const { search } = useLocation();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  // The line he is saying in his bubble, or null when he is quiet.
  const [line, setLine] = useState<number | null>(null);
  const nextLineRef = useRef(0);
  // Only the home page opens with the introduction. Direct links go straight to what was shared.
  const [isWelcomeSeen, setIsWelcomeSeen] = useState(hasSeenWelcome);
  const [isWelcomeReplayed, setIsWelcomeReplayed] = useState(false);
  const showWelcome = isWelcomeReplayed || (page === '/' && !isWelcomeSeen && !isOpen);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [tour, setTour] = useState<{ isVideo: boolean; index: number } | null>(null);

  const canTalk = !isOpen && !showWelcome;
  const isTalking = canTalk && line !== null;
  const lines = isVideo ? ZERO_GREETING.video : ZERO_GREETING.web;

  // Zero stays home while he is talking.
  const { buttonRef, bodyRef, hold, release } = useZeroMoves(!isOpen && !isTalking && !showWelcome);

  const stops = isVideo ? VIDEO_TOUR : WEB_TOUR;
  // Switching between web and video ends the tour, because the stops are different.
  const step = tour && tour.isVideo === isVideo ? tour.index : null;

  useEffect(() => {
    // He says hello in the introduction, so he goes on with the second line a minute later.
    if (showWelcome) nextLineRef.current = 1;
    if (!canTalk) return;

    let timer = 0;
    const speak = () => {
      setLine(nextLineRef.current % ZERO_GREETING.web.length);
      nextLineRef.current += 1;
      timer = window.setTimeout(() => {
        setLine(null);
        timer = window.setTimeout(speak, LINE_EVERY_MS - LINE_VISIBLE_MS);
      }, LINE_VISIBLE_MS);
    };
    timer = window.setTimeout(speak, nextLineRef.current === 0 ? FIRST_LINE_MS : LINE_EVERY_MS);
    return () => {
      window.clearTimeout(timer);
      setLine(null);
    };
  }, [canTalk, showWelcome]);

  useEffect(() => {
    if (!isOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || event.defaultPrevented) return;
      setIsOpen(false);
      setTour(null);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [isOpen]);

  const close = () => {
    setIsOpen(false);
    setTour(null);
  };

  const toggle = () => {
    if (isOpen) close();
    else setIsOpen(true);
  };

  const visit = (to: string) =>
    navigate(toPath(to), { state: { skipThinking: true, fromRecents: true } });

  const closeWelcome = () => {
    setIsWelcomeSeen(true);
    setIsWelcomeReplayed(false);
    try {
      window.localStorage.setItem(WELCOME_STORAGE_KEY, 'yes');
    } catch {
      // Ignore storage errors
    }
  };

  const openLink = (to: string) => {
    if (to.startsWith('mailto:')) window.location.href = to;
    else navigate(to, { state: { skipThinking: true, fromRecents: true } });
  };

  const goToStop = (index: number) => {
    // Someone who takes the tour has already met Zero.
    closeWelcome();
    setIsOpen(true);
    setTour({ isVideo, index });
    visit(stops[index].page);
  };

  const isCaseStudy = page === '/projects' && new URLSearchParams(search).has('project');
  const isLastStop = step === stops.length - 1;

  return (
    <div className="fixed top-2.5 right-4 z-40 font-[family-name:var(--font-geist)] sm:right-12">
      <div className="flex justify-end">
        <button
          ref={buttonRef}
          type="button"
          onClick={toggle}
          onPointerEnter={hold}
          onPointerLeave={release}
          onFocus={(event) => {
            // Only for keyboard focus. A click should not keep him frozen.
            if (event.currentTarget.matches(':focus-visible')) hold();
          }}
          onBlur={release}
          aria-expanded={isOpen}
          aria-controls="zero-panel"
          aria-label={`${ZERO_NAME}, your guide`}
          title={`${ZERO_NAME}, your guide`}
          className={`inline-flex h-11 w-11 items-center justify-center rounded-xl transition-colors ${FOCUS_RING} ${
            isWarmBeige ? 'hover:bg-[#EAE5DA]' : 'hover:bg-[#F2F2EF]'
          }`}
        >
          <ZeroIcon ref={bodyRef} className="h-9 w-9" />
        </button>
      </div>

      <AnimatePresence>
        {isTalking ? (
          <motion.div
            key="line"
            initial={{ opacity: 0, x: 10, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 10, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 420, damping: 28 }}
            className="absolute top-0 right-[54px] flex h-11 w-max origin-right items-center"
          >
            {/* The last line is a question, so clicking it starts the tour. The others open the chat. */}
            <button
              type="button"
              onClick={() => (line === lines.length - 1 ? goToStop(0) : toggle())}
              className={`relative rounded-2xl border border-[#E2E2DD] bg-white px-4 py-2 text-[14px] leading-[1.4] text-[#141413] shadow-[0_4px_16px_rgba(0,0,0,0.08)] transition-colors hover:bg-[#FAF8F3] ${FOCUS_RING}`}
            >
              <ZeroLine key={lines[line]} text={lines[line]} />
              {/* The corner that points at Zero */}
              <span
                aria-hidden="true"
                className="absolute top-1/2 -right-[6px] h-2.5 w-2.5 -translate-y-1/2 rotate-45 border-t border-r border-[#E2E2DD] bg-inherit"
              />
            </button>
          </motion.div>
        ) : null}

        {isOpen ? (
          <motion.section
            key="panel"
            id="zero-panel"
            aria-label={`${ZERO_NAME}, your guide`}
            initial={{ opacity: 0, y: -8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.95 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-[50px] right-0 w-[340px] max-w-[calc(100vw-32px)] origin-top-right rounded-2xl border border-[#E2E2DD] bg-white p-4 shadow-[0_12px_40px_rgba(0,0,0,0.14)]"
          >
            <div className="flex items-center justify-between">
              <p className="text-[13px] font-semibold text-[#141413]">
                {ZERO_NAME}
                {step !== null ? (
                  <span className="ml-2 font-normal text-[#5C5B57] tabular-nums">
                    Stop {step + 1} of {stops.length}
                  </span>
                ) : null}
              </p>
              <button
                type="button"
                onClick={close}
                aria-label={`Close ${ZERO_NAME}`}
                className={`-mt-1 -mr-1 inline-flex h-8 w-8 items-center justify-center rounded-md text-[#5C5B57] hover:bg-[#F2F2EF] ${FOCUS_RING}`}
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {step !== null ? (
              <>
                <p
                  aria-live="polite"
                  className="mt-1.5 text-[14.5px] leading-[1.55] text-[#141413]"
                >
                  <ZeroLine key={stops[step].text} text={stops[step].text} />
                </p>
                <div className="mt-4 flex items-center gap-2">
                  {step > 0 ? (
                    <button type="button" onClick={() => goToStop(step - 1)} className={SECONDARY}>
                      <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                      Back
                    </button>
                  ) : null}
                  {isLastStop ? (
                    <button type="button" onClick={close} className={PRIMARY}>
                      Thanks, {ZERO_NAME}!
                    </button>
                  ) : (
                    <button type="button" onClick={() => goToStop(step + 1)} className={PRIMARY}>
                      Next
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </>
            ) : (
              <>
                <div className="mt-2">
                  <ZeroChat
                    isVideo={isVideo}
                    isCaseStudy={isCaseStudy}
                    messages={messages}
                    onMessagesChange={setMessages}
                    onOpenLink={openLink}
                  />
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  <button type="button" onClick={() => goToStop(0)} className={SECONDARY}>
                    Take the tour
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      close();
                      setIsWelcomeReplayed(true);
                    }}
                    className={SECONDARY}
                  >
                    Meet {ZERO_NAME}
                  </button>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={isWarmBeige}
                  onClick={onToggleWarm}
                  className={`mt-4 flex w-full items-center justify-between rounded-md border-t border-[#EFEFED] pt-3 text-[13.5px] text-[#2E2D2A] ${FOCUS_RING}`}
                >
                  Warm background
                  <span
                    aria-hidden="true"
                    className={`flex h-5 w-9 items-center rounded-full p-0.5 transition-colors ${
                      isWarmBeige ? 'justify-end bg-[#D97757]' : 'justify-start bg-[#C9C8C2]'
                    }`}
                  >
                    <motion.span layout className="h-4 w-4 rounded-full bg-white shadow-sm" />
                  </span>
                </button>
              </>
            )}
          </motion.section>
        ) : null}
      </AnimatePresence>

      <ZeroWelcome
        isOpen={showWelcome}
        isVideo={isVideo}
        onClose={closeWelcome}
        onStartTour={() => goToStop(0)}
      />
    </div>
  );
}
