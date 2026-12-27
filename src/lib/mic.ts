import { unlockSound } from "./speak";
import { MAX_SPOKEN, RATE } from "./speech";

export type Mic = {
  /** Records one question. It ends by itself when the student stops talking. Gives null when nobody spoke. */
  listen: (onLevel: (loud: number) => void) => Promise<Blob | null>;
  /** Ends the question now, for students who tap instead of waiting. */
  finish: () => void;
  close: () => void;
};
const WAIT = 9, PAUSE = 1.5; // seconds: until the first word, and of silence after the last one

export async function openMic(): Promise<Mic> {
  if (!navigator.mediaDevices?.getUserMedia) throw new Error("This browser cannot use the microphone here. You can type your question.");
  const c = unlockSound();
  let stream: MediaStream;
  try {
    stream = await navigator.mediaDevices.getUserMedia({ audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
  } catch (e) {
    throw new Error((e as Error).name === "NotFoundError" ? "No microphone was found. You can type your question." : "The microphone is blocked. Allow it in the browser, or type your question.");
  }
  try { await c.audioWorklet.addModule("/mic.js"); } catch { stream.getTracks().forEach((t) => t.stop()); throw new Error("The microphone did not start. Please try again."); }
  const from = c.createMediaStreamSource(stream), node = new AudioWorkletNode(c, "mic");
  from.connect(node);
  let heard: ((x: Float32Array) => void) | null = null, finish: ((send: boolean) => void) | null = null;
  node.port.onmessage = (e: MessageEvent<Float32Array>) => heard?.(e.data);

  return {
    listen: (onLevel) => new Promise((ok) => {
      const blocks: Float32Array[] = [], step = 2048 / c.sampleRate;
      let room = 0.02, time = 0, spoken = 0, quiet = 0, start = -1;
      finish = (send) => {
        heard = finish = null; onLevel(0);
        const all = blocks.slice(Math.max(0, start - Math.ceil(0.4 / step)));
        ok(send && start >= 0 && spoken > 0.2 ? toWav(all, c.sampleRate) : null);
      };
      heard = (x) => {
        const loud = Math.sqrt(x.reduce((s, v) => s + v * v, 0) / x.length);
        blocks.push(x); time += step;
        // Speech is clearly louder than the room. The room level follows the quiet moments.
        const talking = loud > Math.max(0.012, room * 2.8);
        if (!talking) room += (loud - room) * 0.12;
        onLevel(Math.min(1, loud * 9));
        if (talking) { if (start < 0) start = blocks.length; spoken += step; quiet = 0; } else quiet += step;
        if (start >= 0 && spoken < 0.2 && quiet > 0.6) { start = -1; spoken = 0; } // a knock or a cough
        const length = start < 0 ? 0 : (blocks.length - start) * step;
        if (start >= 0 ? quiet > PAUSE || length > MAX_SPOKEN - 1 : time > WAIT) finish?.(true);
      };
    }),
    finish: () => finish?.(true),
    close() { finish?.(false); heard = null; from.disconnect(); node.disconnect(); stream.getTracks().forEach((t) => t.stop()); },
  };
}

/** One channel, 16 bit, 16,000 samples a second. */
function toWav(blocks: Float32Array[], rate: number): Blob {
  const every = rate / RATE, total = blocks.length * 2048, n = Math.floor(total / every);
  const at = (i: number) => blocks[i >> 11][i & 2047];
  const out = new DataView(new ArrayBuffer(44 + n * 2)), word = (p: number, s: string) => [...s].forEach((x, i) => out.setUint8(p + i, x.charCodeAt(0)));
  word(0, "RIFF"); out.setUint32(4, 36 + n * 2, true); word(8, "WAVEfmt "); out.setUint32(16, 16, true); out.setUint16(20, 1, true); out.setUint16(22, 1, true);
  out.setUint32(24, RATE, true); out.setUint32(28, RATE * 2, true); out.setUint16(32, 2, true); out.setUint16(34, 16, true); word(36, "data"); out.setUint32(40, n * 2, true);
  for (let i = 0; i < n; i++) {
    const a = Math.floor(i * every), b = Math.min(total, Math.max(a + 1, Math.floor((i + 1) * every)));
    let s = 0; for (let k = a; k < b; k++) s += at(k);
    out.setInt16(44 + i * 2, Math.max(-1, Math.min(1, s / (b - a))) * 32767, true);
  }
  return new Blob([out.buffer], { type: "audio/wav" });
}
