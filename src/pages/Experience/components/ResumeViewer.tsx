import { useLayoutEffect, useRef, useState } from 'react';
import { Download, ExternalLink, Eye, X, ZoomIn, ZoomOut } from 'lucide-react';
import resumeImage from '@/assets/resume-view.svg';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

const MIN_ZOOM = 50;
const MAX_ZOOM = 300;
const ZOOM_STEP = 25;

const FOCUS_RING = 'focus-visible:ring-2 focus-visible:ring-[#D97757] focus-visible:outline-none';
const TOOL_BUTTON = `inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#2E2D2A] transition-colors hover:bg-[#F2F2EF] disabled:pointer-events-none disabled:opacity-40 ${FOCUS_RING}`;

/** Scrollable resume page. 100% fits the width of the window, up to the size of a letter page. */
function ResumePage({ zoom }: { zoom: number }) {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const previousZoom = useRef(zoom);

  // Keep the same part of the resume in the middle of the view while zooming.
  useLayoutEffect(() => {
    const element = scrollRef.current;
    if (!element || previousZoom.current === zoom) return;
    const ratio = zoom / previousZoom.current;
    previousZoom.current = zoom;
    element.scrollTop = (element.scrollTop + element.clientHeight / 2) * ratio - element.clientHeight / 2;
    element.scrollLeft = (element.scrollWidth - element.clientWidth) / 2;
  }, [zoom]);

  return (
    <div
      ref={scrollRef}
      tabIndex={0}
      role="region"
      aria-label="Resume page"
      className="min-h-0 flex-1 overflow-auto bg-[#ECECE8] p-3 focus-visible:ring-2 focus-visible:ring-[#D97757] focus-visible:outline-none focus-visible:ring-inset sm:p-5"
    >
      <img
        src={resumeImage}
        alt="Resume of Dwight Anthony C. Buma-at. The work history is also listed on this page."
        width={612}
        height={792}
        style={{ width: `calc(min(100%, 816px) * ${zoom / 100})` }}
        className="mx-auto h-auto max-w-none bg-white shadow-[0_2px_12px_rgba(0,0,0,0.12)]"
      />
    </div>
  );
}

export function ResumeViewer({ pdfUrl, fileName }: { pdfUrl: string; fileName: string }) {
  const [zoom, setZoom] = useState(100);

  return (
    <Dialog onOpenChange={(open) => open && setZoom(100)}>
      <DialogTrigger asChild>
        <button
          type="button"
          className={`inline-flex h-10 items-center gap-2 rounded-xl bg-[#D97757] px-4 text-[14px] font-medium text-[#141413] transition-colors hover:bg-[#E28765] focus-visible:ring-offset-2 ${FOCUS_RING}`}
        >
          <Eye className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
          View resume
        </button>
      </DialogTrigger>

      <DialogContent
        showCloseButton={false}
        className="flex h-[calc(100dvh-1rem)] w-[calc(100vw-1rem)] max-w-[1000px] flex-col gap-0 overflow-hidden rounded-2xl border-[#E5E5E0] bg-white p-0 font-[family-name:var(--font-geist)] text-[#141413] sm:h-[calc(100dvh-3rem)] sm:w-[calc(100vw-3rem)] sm:max-w-[1000px]"
      >
        <div className="flex shrink-0 items-center justify-between gap-2 border-b border-[#E5E5E0] px-2 py-2 sm:px-4">
          <DialogTitle className="sr-only text-[14.5px] leading-normal font-medium sm:not-sr-only">
            Resume
          </DialogTitle>
          <DialogDescription className="sr-only">
            Zoom in or out, open the PDF in a new tab, or download it.
          </DialogDescription>

          <div role="group" aria-label="Zoom" className="flex items-center gap-0.5">
            <button
              type="button"
              aria-label="Zoom out"
              disabled={zoom <= MIN_ZOOM}
              onClick={() => setZoom((value) => Math.max(MIN_ZOOM, value - ZOOM_STEP))}
              className={TOOL_BUTTON}
            >
              <ZoomOut className="h-4.5 w-4.5" strokeWidth={1.8} aria-hidden="true" />
            </button>
            <button
              type="button"
              title="Reset zoom"
              onClick={() => setZoom(100)}
              className={`h-9 w-14 rounded-lg text-[13px] font-medium tabular-nums transition-colors hover:bg-[#F2F2EF] ${FOCUS_RING}`}
            >
              <span aria-live="polite">{zoom}%</span>
              <span className="sr-only">, reset zoom</span>
            </button>
            <button
              type="button"
              aria-label="Zoom in"
              disabled={zoom >= MAX_ZOOM}
              onClick={() => setZoom((value) => Math.min(MAX_ZOOM, value + ZOOM_STEP))}
              className={TOOL_BUTTON}
            >
              <ZoomIn className="h-4.5 w-4.5" strokeWidth={1.8} aria-hidden="true" />
            </button>
          </div>

          <div className="flex items-center gap-0.5">
            <a
              href={pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open PDF in a new tab"
              title="Open PDF in a new tab"
              className={TOOL_BUTTON}
            >
              <ExternalLink className="h-4.5 w-4.5" strokeWidth={1.8} aria-hidden="true" />
            </a>
            <a
              href={pdfUrl}
              download={fileName}
              aria-label="Download resume"
              title="Download resume"
              className={TOOL_BUTTON}
            >
              <Download className="h-4.5 w-4.5" strokeWidth={1.8} aria-hidden="true" />
            </a>
            <DialogClose className={TOOL_BUTTON} aria-label="Close">
              <X className="h-4.5 w-4.5" strokeWidth={1.8} aria-hidden="true" />
            </DialogClose>
          </div>
        </div>

        <ResumePage zoom={zoom} />
      </DialogContent>
    </Dialog>
  );
}
