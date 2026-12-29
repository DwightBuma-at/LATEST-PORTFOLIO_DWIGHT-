import { useEffect, useRef } from 'react';
import { animate, useReducedMotion, type AnimationPlaybackControls } from 'motion/react';

/** How far Zero swims to the left, in pixels. */
const SWIM_DISTANCE = { desktop: 300, phone: 90 };

/** Every 5th time Zero goes back to his place, he spins there. Nothing interrupts the spin. */
const SPIN_EVERY = 5;
const SPINS = 4;

/** One move: [second, value]. */
type Moves = [number, number][];

interface Scene {
  seconds: number;
  /** Left and right. */
  x: Moves;
  /** Up and down. */
  y: Moves;
  rotate: Moves;
}

/** Float, sway, dive and swim left lying flat, then look around. */
function swimOut(distance: number): Scene {
  return {
    seconds: 9.6,
    x: [
      [0, 0],
      [1, 0],
      [1.6, -5],
      [2.3, 5],
      [3, -5],
      [3.7, 5],
      [4.3, 0],
      [4.7, 4],
      [8, -distance],
      [9.6, -distance],
    ],
    y: [
      [0, 0],
      [0.5, -2],
      [1, 0],
      [2.3, -2],
      [3.7, 0],
      [4.3, 0],
      // Jump, dive, and ride the waves
      [4.7, 2],
      [5, -6],
      [5.6, 6],
      [6.2, -3],
      [6.8, 6],
      [7.4, -3],
      [8.1, 0],
      [8.8, -3],
      [9.6, 0],
    ],
    rotate: [
      [0, 0],
      [1, 0],
      [1.6, -13],
      [2.3, 13],
      [3, -13],
      [3.7, 13],
      [4.3, 0],
      // Lean back, then lie flat with the head pointing left
      [4.7, 14],
      [5.2, -98],
      [5.7, -80],
      [6.2, -98],
      [6.7, -80],
      [7.2, -96],
      [7.6, -84],
      [8.1, 0],
      [8.5, 10],
      [9, -10],
      [9.6, 0],
    ],
  };
}

/** Lean back, then swim home lying flat with the head pointing right. */
function swimBack(x: number): Scene {
  return {
    seconds: 3.6,
    x: [
      [0, x],
      [0.4, x - 4],
      [3.6, 0],
    ],
    y: [
      [0, 0],
      [0.4, 2],
      [0.7, -6],
      [1.3, 6],
      [1.9, -3],
      [2.5, 6],
      [3.1, -3],
      [3.6, 0],
    ],
    rotate: [
      [0, 0],
      [0.4, -14],
      [0.9, 98],
      [1.4, 80],
      [1.9, 98],
      [2.4, 80],
      [2.8, 96],
      [3.1, 84],
      [3.6, 0],
    ],
  };
}

/** Spin all the way home from wherever he is. */
function spinBack(x: number, y: number, angle: number): Scene {
  return {
    seconds: 3,
    x: [
      [0, x],
      [3, 0],
    ],
    y: [
      [0, y],
      [0.8, 4],
      [1.6, -4],
      [2.3, 4],
      [3, 0],
    ],
    rotate: [
      [0, angle],
      [3, SPINS * 360],
    ],
  };
}

/** Go straight home and stand up. */
function hurryHome(x: number, y: number, angle: number): Scene {
  return {
    seconds: 0.45,
    x: [
      [0, x],
      [0.45, 0],
    ],
    y: [
      [0, y],
      [0.45, 0],
    ],
    rotate: [
      [0, angle],
      [0.45, 0],
    ],
  };
}

/** Dance side to side with little hops, then rest. */
const DANCE: Scene = {
  seconds: 5.8,
  x: [
    [0, 0],
    [0.5, -9],
    [1, 9],
    [1.5, -9],
    [2, 9],
    [2.5, -9],
    [3, 0],
    [5.8, 0],
  ],
  y: [
    [0, 0],
    [0.25, -5],
    [0.5, 0],
    [0.75, -5],
    [1, 0],
    [1.25, -5],
    [1.5, 0],
    [1.75, -5],
    [2, 0],
    [2.25, -5],
    [2.5, 0],
    [3, 0],
    [3.9, -2.5],
    [4.8, 0.5],
    [5.8, 0],
  ],
  rotate: [
    [0, 0],
    [0.5, -18],
    [1, 18],
    [1.5, -18],
    [2, 18],
    [2.5, -18],
    [3, 0],
    [5.8, 0],
  ],
};

function getPose(button: HTMLElement, body: HTMLElement) {
  const place = new DOMMatrixReadOnly(getComputedStyle(button).transform);
  const pose = new DOMMatrixReadOnly(getComputedStyle(body).transform);
  return { x: place.m41, y: pose.m42, angle: (Math.atan2(pose.b, pose.a) * 180) / Math.PI };
}

type Phase = 'home' | 'settling' | 'out' | 'returning' | 'dancing';

/** Runs Zero's scenes one after another and counts every trip home. */
function createZero(button: HTMLElement, body: HTMLElement) {
  let phase: Phase = 'home';
  let isFree = false;
  let isHeld = false;
  let isSpinning = false;
  let tripsHome = 0;
  let sceneId = 0;
  let playing: AnimationPlaybackControls[] = [];

  const stop = () => {
    sceneId += 1;
    playing.forEach((move) => move.stop());
    playing = [];
  };

  const perform = (scene: Scene, next: () => void) => {
    stop();
    const id = sceneId;
    const options = (moves: Moves) => ({
      duration: scene.seconds,
      times: moves.map(([second]) => second / scene.seconds),
      ease: 'easeInOut' as const,
    });
    const values = (moves: Moves) => moves.map(([, value]) => value);
    playing = [
      animate(body, { rotate: values(scene.rotate) }, options(scene.rotate)),
      animate(body, { y: values(scene.y) }, options(scene.y)),
      animate(
        button,
        { x: values(scene.x) },
        { ...options(scene.x), onComplete: () => id === sceneId && next() },
      ),
    ];
    if (isHeld && isFree && !isSpinning) playing.forEach((move) => move.pause());
  };

  const goOut = () => {
    phase = 'out';
    const isWide = window.innerWidth >= 768;
    perform(swimOut(isWide ? SWIM_DISTANCE.desktop : SWIM_DISTANCE.phone), () => goHome(false));
  };

  const arrive = () => {
    isSpinning = false;
    if (!isFree) {
      phase = 'home';
      return;
    }
    phase = 'dancing';
    perform(DANCE, goOut);
  };

  const goHome = (isHurrying: boolean) => {
    const { x, y, angle } = getPose(button, body);
    tripsHome += 1;
    phase = 'returning';
    isSpinning = tripsHome % SPIN_EVERY === 0;
    if (isSpinning) perform(spinBack(x, y, angle), arrive);
    else if (isHurrying) perform(hurryHome(x, y, angle), arrive);
    else perform(swimBack(x), arrive);
  };

  const settle = () => {
    const { x, y, angle } = getPose(button, body);
    phase = 'settling';
    perform(hurryHome(x, y, angle), () => {
      phase = 'home';
      if (isFree) goOut();
    });
  };

  return {
    setFree(next: boolean) {
      if (next === isFree) return;
      isFree = next;
      if (next) {
        // If he is still on his way home, he goes on from there by himself.
        if (phase === 'home') goOut();
        return;
      }
      if (isSpinning) return;
      const isAway = getPose(button, body).x < -20;
      if (phase === 'out' && isAway) goHome(true);
      else settle();
    },
    hold() {
      isHeld = true;
      if (isFree && !isSpinning) playing.forEach((move) => move.pause());
    },
    release() {
      isHeld = false;
      playing.forEach((move) => move.play());
    },
    stop,
  };
}

/**
 * Moves Zero around while `isFree` is true. When it turns false, he goes home. The button moves with
 * him, so he can be clicked anywhere. `hold` stops him in place and `release` lets him go on.
 */
export function useZeroMoves(isFree: boolean) {
  const reducedMotion = useReducedMotion();
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const bodyRef = useRef<HTMLSpanElement | null>(null);
  const zeroRef = useRef<ReturnType<typeof createZero> | null>(null);

  useEffect(() => {
    if (!buttonRef.current || !bodyRef.current || reducedMotion) return;
    const zero = createZero(buttonRef.current, bodyRef.current);
    zeroRef.current = zero;
    return () => {
      zero.stop();
      zeroRef.current = null;
    };
  }, [reducedMotion]);

  useEffect(() => {
    zeroRef.current?.setFree(isFree);
  }, [isFree, reducedMotion]);

  return {
    buttonRef,
    bodyRef,
    hold: () => zeroRef.current?.hold(),
    release: () => zeroRef.current?.release(),
  };
}
