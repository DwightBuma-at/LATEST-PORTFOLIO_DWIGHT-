import type { Ref } from 'react';
import zeroImage from '@/assets/zero.webp';

/** Zero wears his Santa hat from December 1 to January 6. */
function isChristmasSeason(today = new Date()) {
  const month = today.getMonth();
  return month === 11 || (month === 0 && today.getDate() <= 6);
}

function SantaHat() {
  return (
    <svg
      viewBox="0 0 48 32"
      fill="none"
      stroke="#141413"
      strokeWidth="2"
      strokeLinejoin="round"
      data-zero-hat
      className="absolute -top-[20%] left-[8%] w-[88%] -rotate-6 overflow-visible"
    >
      <path
        d="M8 23C9 12 16 4 25 4c8 0 13 5 16 13l-6 1.500c1 1.500 1.500 3 1.500 5Z"
        fill="#D23B2A"
      />
      <rect x="4" y="21" width="36" height="8" rx="4" fill="#FFFFFF" />
      <circle cx="41" cy="18.500" r="4.500" fill="#FFFFFF" />
    </svg>
  );
}

/** Zero, a small friendly ghost. His moves are in useZeroMoves.ts. */
export function ZeroIcon({
  className = '',
  ref,
}: {
  className?: string;
  ref?: Ref<HTMLSpanElement>;
}) {
  return (
    <span ref={ref} aria-hidden="true" className={`relative block ${className}`}>
      <img
        src={zeroImage}
        alt=""
        width={192}
        height={192}
        draggable={false}
        className="h-full w-full"
      />
      {isChristmasSeason() ? <SantaHat /> : null}
    </span>
  );
}
