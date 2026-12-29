import { useEffect } from 'react';
import { playClickSound, type ClickSound } from '@/lib/clickSound';

const CLICKABLE = 'button, a[href], [role="menuitem"]';

/** Moving to another page hops. Everything else pops. */
function pickSound(target: Element): ClickSound {
  if (target instanceof HTMLAnchorElement) {
    const leavesSite = target.origin !== window.location.origin;
    return leavesSite || target.hasAttribute('download') || target.target === '_blank'
      ? 'pop'
      : 'hop';
  }
  return target.getAttribute('role') === 'menuitem' ? 'hop' : 'pop';
}

function handlePress(event: MouseEvent) {
  const target = event.target instanceof Element ? event.target.closest(CLICKABLE) : null;
  if (!target) return;
  // Menu buttons open on press, so the browser never sends them a click.
  const opensMenu = target.getAttribute('aria-haspopup') === 'menu';
  if (opensMenu !== (event.type === 'pointerdown')) return;
  const { left, width } = target.getBoundingClientRect();
  playClickSound(pickSound(target), ((left + width / 2) / window.innerWidth) * 2 - 1);
}

/** Plays a sound for every button and link on the site. */
export function useClickSounds() {
  useEffect(() => {
    document.addEventListener('click', handlePress, true);
    document.addEventListener('pointerdown', handlePress, true);
    return () => {
      document.removeEventListener('click', handlePress, true);
      document.removeEventListener('pointerdown', handlePress, true);
    };
  }, []);
}
