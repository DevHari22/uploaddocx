import "server-only";
import { limit } from "./chat";
import { studyDay } from "./dashboard";
import { db } from "./db";
import { forTamilVoice, TutorError, tutorReady } from "./openai";
import { hearOpenAI, sayOpenAI } from "./openaiVoice";
import { hasTanglish, isTamil, spokenText, takeSentences, VOICES, type VoiceId } from "./speech";

/** Speech to text and text to speech by Sarvam AI. While Sarvam has no key or no credit, OpenAI does it instead. */
const base = () => process.env.SARVAM_BASE_URL || "https://api.sarvam.ai";
export const voiceReady = () => !!process.env.SARVAM_API_KEY || tutorReady();

class SarvamDown extends TutorError {}
let downUntil = 0; // after a refusal Sarvam is asked again a few minutes later
/** Uses Sarvam. When it fails for any reason OpenAI does that piece; without credit or a valid key Sarvam then rests for a few minutes. */
async function either<T>(signal: AbortSignal, sarvam: () => Promise<T>, openai: () => Promise<T>): Promise<T> {
  if (!process.env.SARVAM_API_KEY || (Date.now() < downUntil && tutorReady())) return openai();
  try { return await sarvam(); } catch (e) {
    if (signal.aborted || !tutorReady()) throw e;
    if (e instanceof SarvamDown) downUntil = Date.now() + (Number(process.env.SARVAM_RETRY_SECONDS) || 180) * 1000;
    console.warn(`[voice] OpenAI is used ${e instanceof SarvamDown ? "until Sarvam works again" : "for this piece"}`);
    return openai();
  }
}

async function call(path: string, init: { headers?: Record<string, string>; body: BodyInit }, signal: AbortSignal): Promise<Response> {
  let res: Response;
  try {
    res = await fetch(base() + path, { method: "POST", cache: "no-store", signal, body: init.body, headers: { ...init.headers, "api-subscription-key": process.env.SARVAM_API_KEY! } });
  } catch (e) {
    if (!signal.aborted) console.error("[voice] could not reach Sarvam:", (e as Error).message);
    throw new TutorError(502, "The voice service could not be reached. You can type your question.");
  }
  if (!res.ok) {
    const why = (await res.json().catch(() => null))?.error, code = [why?.code ?? "no code", why?.message].filter(Boolean).join(": ").slice(0, 300);
    console.error(`[voice] Sarvam refused ${path}: ${res.status} (${code})${res.status === 402 ? " - add credits at indus.sarvam.ai/billing" : res.status === 403 ? " - check SARVAM_API_KEY" : ""}`);
    if ([401, 402, 403].includes(res.status)) throw new SarvamDown(503, "The voice is not available right now. You can type your question.");
    throw new TutorError(503, res.status === 429 ? "The voice is busy now. Please try again in a minute." : "The voice is not available right now. You can type your question.");
  }
  return res;
}

/** Takes voice time off today's limits. Returns false when a limit is reached; checked in one statement so parallel requests cannot pass it. */
export async function spendVoice(studentId: string, ms: number): Promise<boolean> {
  const day = studyDay(0);
  const { rows } = await (await db()).execute({
    sql: `INSERT INTO voice_use (student_id, day, ms)
          SELECT :s, :d, :ms
          WHERE COALESCE((SELECT ms FROM voice_use WHERE student_id = :s AND day = :d), 0) + :ms <= :one
            AND COALESCE((SELECT SUM(ms) FROM voice_use WHERE day = :d), 0) + :ms <= :all
          ON CONFLICT (student_id, day) DO UPDATE SET ms = ms + excluded.ms RETURNING ms`,
    args: { s: studentId, d: day, ms: Math.round(ms), one: limit("VOICE_MINUTES_STUDENT", 10) * 60_000, all: limit("VOICE_MINUTES_TOTAL", 300) * 60_000 },
  });
  return rows.length > 0;
}
/** Counts voice time without a limit: for the rest of an answer that has begun, so it is never cut in the middle. */
async function countVoice(studentId: string, ms: number) {
  await (await db()).execute({ sql: "INSERT INTO voice_use (student_id, day, ms) VALUES (?, ?, ?) ON CONFLICT (student_id, day) DO UPDATE SET ms = ms + excluded.ms", args: [studentId, studyDay(0), Math.round(ms)] });
}
const giveBack = async (studentId: string, ms: number) => { await (await db()).execute({ sql: "UPDATE voice_use SET ms = MAX(0, ms - ?) WHERE student_id = ? AND day = ?", args: [Math.round(ms), studentId, studyDay(0)] }); };
export const VOICE_USED_UP = "Your voice time for today is used up. You can still type your questions.";

/** Writes down what the student said. The recording is not saved. */
export async function hear(studentId: string, wav: ArrayBuffer, ms: number, lang: "en" | "ta", words: string[], signal: AbortSignal): Promise<string> {
  if (!(await spendVoice(studentId, ms))) throw new TutorError(429, VOICE_USED_UP);
  const listen = async (code: string) => {
    const f = new FormData();
    f.append("file", new Blob([wav], { type: "audio/wav" }), "question.wav");
    f.append("model", "saaras:v4"); f.append("mode", "translit"); f.append("language_code", code);
    f.append("keyterms", JSON.stringify(words.flatMap((w) => w.split(/[,;]/)).map((w) => w.trim().slice(0, 64)).filter(Boolean).slice(0, 50)));
    return (await call("/speech-to-text", { body: f }, signal)).json() as Promise<{ transcript?: string; language_code?: string | null }>;
  };
  const bySarvam = async () => {
    let heard = await listen(lang === "ta" ? "ta-IN" : "unknown");
    // A short Tamil question is sometimes taken for another Indian language.
    if (heard.language_code && !/^(en|ta)-IN$/.test(heard.language_code)) heard = await listen("ta-IN");
    return (heard.transcript ?? "").trim();
  };
  try { return await either(signal, bySarvam, () => hearOpenAI(wav, words, signal)); } catch (e) { await giveBack(studentId, ms); throw e; }
}

/** Who speaks an answer. Once a service was heard it stays until the end, so the voice never changes in the middle. */
type Engine = { by?: "sarvam" | "openai" };
async function sayPiece(plain: string, ta: boolean, voice: VoiceId, engine: Engine, signal: AbortSignal): Promise<string> {
  const text = ta && !isTamil(plain) ? await forTamilVoice(plain, signal) : plain;
  const who = VOICES.find((v) => v.id === voice)!;
  const bySarvam = async () => (await call("/text-to-speech/stream", {
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text: text.slice(0, 3000), language_code: ta ? "ta-IN" : "en-IN", model: "bulbul:v4-flash", speaker: who[ta ? "ta" : "en"], pace: 0.95, speech_sample_rate: 24000, output_audio_codec: "mp3", output_audio_bitrate: "96k", enable_preprocessing: ta }),
  }, signal)).arrayBuffer();
  const byOpenAI = async () => { const a = await sayOpenAI(text.slice(0, 3000), voice, ta, signal); engine.by ??= "openai"; return a; };
  // A short trouble (busy, a lost connection) is tried again before anything else.
  const patient = async () => {
    for (let n = 0; ; n++) {
      try { const a = await bySarvam(); engine.by ??= "sarvam"; return a; }
      catch (e) { if (n === 2 || signal.aborted || e instanceof SarvamDown || engine.by === "openai") throw e; await new Promise((ok) => setTimeout(ok, 300 * (n + 1))); }
    }
  };
  const sound = engine.by === "openai" ? await byOpenAI() : engine.by === "sarvam" ? await patient()
    : await either(signal, patient, () => { if (engine.by === "sarvam") throw new TutorError(503, "The voice stopped. You can read the rest of the answer here."); return byOpenAI(); });
  return Buffer.from(sound).toString("base64");
}

type Out = (o: { a: string } | { voice: string; quiet?: true }) => void;
/** Reads an answer aloud while it is still being written. Pieces are made side by side and sent in order.
 *  One speaker reads the whole answer: the Tamil one when `tamil` is true or the first words are Tamil.
 *  `safe` is asked about everything up to and including a piece before that piece is heard. */
export function reader(o: { studentId: string; voice: VoiceId; tamil?: boolean; send: Out; safe?: (soFar: string) => Promise<boolean>; signal: AbortSignal }) {
  const engine: Engine = {};
  let tamil = o.tamil, rest = "", all = "", count = 0, off = false, allowed: Promise<boolean> | undefined, line: Promise<void> = Promise.resolve();
  const piece = (raw: string) => {
    all += raw;
    const text = spokenText(raw), soFar = all;
    if (!text || off) return;
    tamil ??= hasTanglish(text); // the first words decide who reads the whole answer
    count++;
    const ta = tamil || isTamil(raw);
    const ms = text.length * 75; // about 13 letters a second
    // Only the start of an answer can be refused by the daily limit.
    const start = allowed; allowed ??= spendVoice(o.studentId, ms);
    const may = allowed;
    const job = (async () => {
      if (!(await may)) throw new TutorError(429, VOICE_USED_UP);
      if (start) await countVoice(o.studentId, ms);
      try {
        const [ok, sound] = await Promise.all([o.safe?.(soFar) ?? true, sayPiece(text, ta, o.voice, engine, o.signal)]);
        return ok ? sound : null;
      } catch (e) { await giveBack(o.studentId, ms); throw e; }
    })();
    job.catch(() => {});
    line = line.then(async () => {
      if (off) return;
      try { const a = await job; if (a) o.send({ a }); else off = true; } catch (e) {
        off = true;
        if (!o.signal.aborted) o.send({ voice: e instanceof TutorError ? e.message : "The voice stopped.", ...(e instanceof TutorError && e.message === VOICE_USED_UP && { quiet: true as const }) });
      }
    });
  };
  return {
    add(t: string) { rest += t; for (;;) { const [p, r] = takeSentences(rest, count); if (!p) return; rest = r; piece(p); } },
    async end() { piece(rest); rest = ""; await line; },
    stop() { off = true; },
  };
}
