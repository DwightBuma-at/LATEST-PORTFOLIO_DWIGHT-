import { useEffect, useState } from 'react';
import { useReducedMotion } from 'motion/react';

/** Types one of Zero's lines. Give it a new key for each line. */
export function ZeroLine({ text }: { text: string }) {
  const reducedMotion = useReducedMotion();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (reducedMotion || count >= text.length) return;
    const timer = window.setTimeout(() => setCount((value) => value + 1), 16);
    return () => window.clearTimeout(timer);
  }, [count, reducedMotion, text]);

  return (
    <span className="relative block">
      {/* The full line holds the space, so nothing grows while Zero types. */}
      <span className="invisible" aria-hidden="true">
        {text}
      </span>
      <span className="absolute inset-0" aria-hidden="true">
        {reducedMotion ? text : text.slice(0, count)}
      </span>
      <span className="sr-only">{text}</span>
    </span>
  );
}
