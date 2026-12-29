import { useId } from 'react';
import { motion } from 'motion/react';
import { FOCUS_MODES, useFocusMode } from '@/lib/focusMode';

/** Web Development / Video Editing switch, with a highlight that slides between the two. */
export function FocusModeTabs({ className = '' }: { className?: string }) {
  const { mode, setMode } = useFocusMode();
  const highlightId = useId();

  return (
    <div
      role="group"
      aria-label="Portfolio focus mode"
      className={`inline-flex max-w-full [scrollbar-width:none] items-center overflow-x-auto rounded-[8px] border border-[#E5E5E0] bg-[#F4F4F2] p-0.5 [&::-webkit-scrollbar]:hidden ${className}`}
    >
      {FOCUS_MODES.map((item) => {
        const isSelected = mode === item.id;
        return (
          <button
            key={item.id}
            type="button"
            aria-pressed={isSelected}
            onClick={() => setMode(item.id)}
            className={`relative shrink-0 rounded-[6px] px-2.5 py-1 text-[12px] font-medium whitespace-nowrap transition-colors duration-300 lg:py-0.5 ${
              isSelected ? 'text-white' : 'text-[#3D3C38] hover:text-[#141413]'
            }`}
          >
            {isSelected ? (
              <motion.span
                layoutId={highlightId}
                aria-hidden="true"
                transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                className="absolute inset-0 rounded-[6px] bg-[#D97757] shadow-xs"
              />
            ) : null}
            <span className="relative">{item.label}</span>
          </button>
        );
      })}
    </div>
  );
}
