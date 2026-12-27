/** Plays one voice at a time in the browser: a recorded file when there is one, otherwise the best voice of the device. */
export type Speech = { text: string; lang: "en" | "ta"; url?: string };
// One player for everything: iPhones only let a player go on by itself after a tap has started that same player.
let player: HTMLAudioElement | null = null;
let current: (() => void) | null = null;
export const speaking = () => current !== null;
export function silence() { const c = current; current = null; c?.(); }

/** Natural voices first. Browsers list their old robotic voices beside the good ones. */
export function bestVoice(voices: SpeechSynthesisVoice[], lang: "en" | "ta") {
  const score = (v: SpeechSynthesisVoice) => (/natural|neural|premium|enhanced|siri/i.test(v.name) ? 8 : /google|online/i.test(v.name) ? 4 : 0) + (/IN$/i.test(v.lang) ? 2 : 0) + (/espeak|compact/i.test(v.name) ? -8 : 0);
  return voices.filter((v) => v.lang.toLowerCase().startsWith(lang)).sort((a, b) => score(b) - score(a))[0];
}
async function voiceList(): Promise<SpeechSynthesisVoice[]> {
  const s = window.speechSynthesis, now = s.getVoices();
  if (now.length) return now;
  // Chrome loads its list late.
  return new Promise((ok) => { const done = () => { clearTimeout(t); s.removeEventListener("voiceschanged", done); ok(s.getVoices()); }; const t = setTimeout(done, 1200); s.addEventListener("voiceschanged", done); });
}

/** onEnd gets true when the text was read to the end, false after an error. After silence() onStop is called instead. */
export function speak({ text, lang, url }: Speech, onEnd: (finished: boolean, problem?: string) => void, onStop?: () => void) {
  silence();
  let live = true;
  const stop = () => { live = false; onStop?.(); };
  const end = (ok: boolean, problem?: string) => { if (!live) return; live = false; current = null; onEnd(ok, problem); };
  async function device() {
    const s = window.speechSynthesis;
    if (!s) return end(false, "This browser cannot read aloud.");
    const voice = bestVoice(await voiceList(), lang);
    if (!live) return;
    if (!voice) return end(false, lang === "ta" ? "This device has no Tamil voice. Try Microsoft Edge." : "This device has no English voice.");
    const u = new SpeechSynthesisUtterance(text);
    u.voice = voice; u.lang = voice.lang; u.rate = 0.95;
    u.onend = () => end(true); u.onerror = () => end(false, "The voice stopped. Please try again.");
    current = () => { stop(); s.cancel(); };
    s.cancel(); s.speak(u);
  }
  current = stop;
  if (!url) { void device(); return; }
  const a = (player ??= new Audio());
  let failed = false;
  const fallback = () => { if (live && !failed) { failed = true; a.pause(); void device(); } };
  current = () => { stop(); a.pause(); };
  a.onended = () => end(true);
  a.onerror = fallback;
  a.src = url;
  a.play().catch(fallback);
}

// Live answers arrive in small pieces of sound. They are played one after the other without gaps.
let ctx: AudioContext | null = null;
/** Must be called from a tap or a key, otherwise browsers keep the sound off. */
export function unlockSound() { ctx ??= new AudioContext(); void ctx.resume(); return ctx; }

export type Pieces = { push: (base64: string) => void; end: () => void; /** True when everything was heard, false when it was stopped. */ done: Promise<boolean> };
export function speakPieces(): Pieces {
  silence();
  const c = unlockSound(), playing = new Set<AudioBufferSourceNode>();
  let live = true, open = true, waiting = 0, at = 0, line = Promise.resolve(), settle: (heard: boolean) => void;
  const done = new Promise<boolean>((ok) => { settle = ok; });
  const stop = () => { live = false; for (const s of playing) s.stop(); settle(false); };
  const check = () => { if (live && !open && !waiting) { live = false; if (current === stop) current = null; settle(true); } };
  current = stop;
  return {
    push(base64) {
      if (!live) return;
      waiting++;
      line = line.then(async () => {
        try {
          const sound = await c.decodeAudioData(Uint8Array.from(atob(base64), (x) => x.charCodeAt(0)).buffer);
          if (!live) return;
          const s = c.createBufferSource();
          s.buffer = sound; s.connect(c.destination);
          at = Math.max(at, c.currentTime + 0.05); s.start(at); at += sound.duration;
          playing.add(s); s.onended = () => { playing.delete(s); waiting--; check(); };
        } catch { waiting--; check(); }
      });
    },
    end() { open = false; check(); }, done,
  };
}
