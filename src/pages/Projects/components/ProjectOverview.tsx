import { useId, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Reveal } from '@/pages/Projects/components/Reveal';
import { EASE_OUT } from '@/pages/Projects/components/motion';
import type { ProjectSection } from '@/types';

function SectionBody({ section }: { section: ProjectSection }) {
  return (
    <div className="space-y-4 px-4 pt-1 pb-6 sm:px-5">
      {section.paragraphs?.map((paragraph) => (
        <p key={paragraph} className="text-[15.5px] leading-[1.7] text-[#2E2D2A]">
          {paragraph}
        </p>
      ))}
      {section.bullets ? (
        <ul className="list-disc space-y-2 pl-5 marker:text-[#D97757]">
          {section.bullets.map((bullet) => (
            <li key={bullet} className="pl-1 text-[15px] leading-[1.6] text-[#2E2D2A]">
              {bullet}
            </li>
          ))}
        </ul>
      ) : null}
      {section.items ? (
        <dl className="space-y-4 sm:space-y-3">
          {section.items.map((item) => (
            <div key={item.label} className="flex flex-col gap-0.5 sm:flex-row sm:gap-6">
              <dt className="shrink-0 text-[15px] leading-[1.6] font-medium text-[#141413] sm:w-44">
                {item.label}
              </dt>
              <dd className="text-[15px] leading-[1.6] text-[#4A4945]">{item.text}</dd>
            </div>
          ))}
        </dl>
      ) : null}
    </div>
  );
}

function SectionDropdown({ section, number }: { section: ProjectSection; number: string }) {
  const [isOpen, setIsOpen] = useState(number === '01');
  const reducedMotion = useReducedMotion();
  const bodyId = useId();

  return (
    <div>
      <h2>
        <button
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          aria-expanded={isOpen}
          aria-controls={bodyId}
          className="group flex w-full items-center gap-4 rounded-2xl px-4 py-4 text-left outline-none focus-visible:ring-2 focus-visible:ring-[#D97757] focus-visible:ring-inset sm:px-5"
        >
          <span className="font-mono text-[13px] text-[#A84B2B]" aria-hidden="true">
            {number}
          </span>
          <span className="flex-1 text-[15.5px] font-medium text-[#141413] transition-transform duration-300 group-hover:translate-x-1">
            {section.title}
          </span>
          <ChevronDown
            className={`h-[18px] w-[18px] shrink-0 text-[#6B6A65] transition duration-300 group-hover:text-[#C15F3C] ${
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
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: reducedMotion ? 0 : 0.4, ease: EASE_OUT }}
              className="overflow-hidden"
            >
              <SectionBody section={section} />
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
}

export function ProjectOverview({
  sections,
  isWarmBeige,
}: {
  sections: ProjectSection[];
  isWarmBeige: boolean;
}) {
  return (
    <Reveal
      className={`divide-y rounded-2xl border transition-colors ${
        isWarmBeige
          ? 'divide-[#E6E1D6] border-[#DFDBD0] bg-[#FAF8F3]'
          : 'divide-[#EFEFED] border-[#E5E5E0] bg-white'
      }`}
    >
      {sections.map((section, index) => (
        <SectionDropdown
          key={section.title}
          section={section}
          number={String(index + 1).padStart(2, '0')}
        />
      ))}
    </Reveal>
  );
}
