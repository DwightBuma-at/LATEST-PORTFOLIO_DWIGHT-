/**
 * Cute, modern click sounds made with the Web Audio API, so there are no audio files to load.
 *
 * - pop: one soft bubble, for buttons, downloads, email, and links to other sites
 * - hop: two quick bubbles going up, for moving to another page
 *
 * Light "8D" effect: each sound starts at the side of the button and circles the listener's head.
 */
export type ClickSound = 'pop' | 'hop';

const VOLUME = 0.5;
const REVERB_LEVEL = 0.12;
const REVERB_SECONDS = 0.45;
const ORBIT_STEPS = 24;
/** Seconds each sound takes to travel once around the head. */
const ORBIT_SECONDS: Record<ClickSound, number> = { pop: 0.3, hop: 0.45 };

/** Notes from one happy scale (C major pentatonic). Pops step through them so they stay fresh. */
const POP_NOTES = [523.25, 587.33, 659.25, 587.33];
const HOP_NOTES = [440, 587.33];

interface Mixer {
  dry: AudioNode;
  reverb: AudioNode;
}

let context: AudioContext | null = null;
let mixer: Mixer | null = null;
let clickCount = 0;

/** A very short, soft room, so the sounds feel clean instead of echoey. */
function createRoom(audio: BaseAudioContext): AudioBuffer {
  const length = Math.ceil(audio.sampleRate * REVERB_SECONDS);
  const room = audio.createBuffer(2, length, audio.sampleRate);
  for (let channel = 0; channel < 2; channel += 1) {
    const samples = room.getChannelData(channel);
    let smoothed = 0;
    for (let i = 0; i < length; i += 1) {
      smoothed += (Math.random() * 2 - 1 - smoothed) * 0.35;
      samples[i] = smoothed * Math.exp((-7 * i) / length);
    }
  }
  return room;
}

/** Shared output: a touch of reverb, plus a limiter that keeps fast clicking from getting loud. */
export function createMixer(audio: BaseAudioContext): Mixer {
  const limiter = audio.createDynamicsCompressor();
  limiter.threshold.value = -14;
  limiter.ratio.value = 8;
  limiter.attack.value = 0.002;
  limiter.release.value = 0.12;
  limiter.connect(audio.destination);

  const dry = audio.createGain();
  dry.gain.value = VOLUME;
  dry.connect(limiter);

  const reverb = audio.createConvolver();
  reverb.buffer = createRoom(audio);
  const reverbLevel = audio.createGain();
  reverbLevel.gain.value = VOLUME * REVERB_LEVEL;
  reverb.connect(reverbLevel).connect(limiter);

  return { dry, reverb };
}

/** Bubble: a round tone that quickly slides up to its note, then fades. */
function addBubble(
  audio: BaseAudioContext,
  output: AudioNode,
  time: number,
  note: number,
  level: number,
  decay: number,
) {
  const oscillator = audio.createOscillator();
  const envelope = audio.createGain();
  oscillator.frequency.setValueAtTime(note * 0.55, time);
  oscillator.frequency.exponentialRampToValueAtTime(note, time + 0.045);
  oscillator.frequency.exponentialRampToValueAtTime(note * 1.12, time + 0.12);
  envelope.gain.setValueAtTime(0, time);
  envelope.gain.linearRampToValueAtTime(level, time + 0.008);
  envelope.gain.setTargetAtTime(0, time + 0.03, decay);
  oscillator.connect(envelope).connect(output);
  oscillator.start(time);
  oscillator.stop(time + 0.03 + decay * 8);
}

/** Adds one sound to an audio context. `side` goes from -1 (left) to 1 (right). */
export function scheduleSound(
  audio: BaseAudioContext,
  output: Mixer,
  sound: ClickSound,
  start: number,
  side: number,
  index: number,
) {
  const panner = audio.createPanner();
  panner.panningModel = 'HRTF';
  panner.rolloffFactor = 0;
  panner.connect(output.dry);
  panner.connect(output.reverb);

  // One full circle around the head, changing direction on every click.
  const direction = index % 2 === 0 ? 1 : -1;
  const startAngle = Math.asin(Math.max(-1, Math.min(1, side)));
  panner.positionX.setValueAtTime(Math.sin(startAngle), start);
  panner.positionZ.setValueAtTime(-Math.cos(startAngle), start);
  for (let step = 1; step <= ORBIT_STEPS; step += 1) {
    const progress = step / ORBIT_STEPS;
    const angle = startAngle + direction * progress * Math.PI * 2;
    const time = start + progress * ORBIT_SECONDS[sound];
    panner.positionX.linearRampToValueAtTime(Math.sin(angle), time);
    panner.positionZ.linearRampToValueAtTime(-Math.cos(angle), time);
  }

  if (sound === 'pop') {
    addBubble(audio, panner, start, POP_NOTES[index % POP_NOTES.length], 0.6, 0.045);
  } else {
    HOP_NOTES.forEach((note, order) =>
      addBubble(audio, panner, start + order * 0.085, note, 0.52, 0.05),
    );
  }

  return () => panner.disconnect();
}

export function playClickSound(sound: ClickSound, side = 0) {
  if (typeof window === 'undefined' || !window.AudioContext) return;
  try {
    context ??= new AudioContext({ latencyHint: 'interactive' });
    mixer ??= createMixer(context);
    const audio = context;
    const output = mixer;
    const index = clickCount;
    clickCount += 1;
    const play = () => {
      const cleanUp = scheduleSound(audio, output, sound, audio.currentTime + 0.005, side, index);
      window.setTimeout(cleanUp, 1500);
    };
    if (audio.state === 'running') play();
    else void audio.resume().then(play, () => undefined);
  } catch {
    // Sound is optional, so a blocked or missing audio device is ignored.
  }
}
