import "server-only";
import { TutorError } from "./openai";
import type { VoiceId } from "./speech";

/** Speech by OpenAI, used only while Sarvam cannot be used (no key or no credit).
 *  OpenAI switches the /audio/speech service off on 6 January 2027. After that the device's own voice reads the answers. */
const base = () => process.env.OPENAI_BASE_URL || "https://api.openai.com/v1";
const SPEAKER: Record<VoiceId, string> = { meena: "marin", nila: "coral", gokul: "cedar", arun: "ash" };
const STYLE = {
  ta: "The text is Tamil, often written in English letters (Tanglish) and mixed with English science words. Speak it with real Tamil pronunciation, not as English: natural Tamil as spoken by an educated teacher in Tamil Nadu. Warm and friendly, like explaining to one 13-year-old student. Calm pace, clear words. Say English science words the way Tamil teachers say them.",
  en: "Speak in warm, friendly Indian English, like a favourite teacher explaining to one 13-year-old student. Calm pace, clear words.",
};

async function call(path: string, init: { headers?: Record<string, string>; body: BodyInit }, signal: AbortSignal): Promise<Response> {
  let res: Response;
  try {
    res = await fetch(base() + path, { method: "POST", cache: "no-store", signal, body: init.body, headers: { ...init.headers, Authorization: `Bearer ${process.env.OPENAI_API_KEY}` } });
  } catch (e) {
    if (!signal.aborted) console.error("[voice] could not reach OpenAI:", (e as Error).message);
    throw new TutorError(502, "The voice service could not be reached. You can type your question.");
  }
  if (!res.ok) {
    console.error(`[voice] OpenAI refused ${path}: ${res.status} (${(await res.json().catch(() => null))?.error?.code ?? "no code"})`);
    throw new TutorError(503, res.status === 429 ? "The voice is busy now. Please try again in a minute." : "The voice is not available right now. You can type your question.");
  }
  return res;
}

export async function hearOpenAI(wav: ArrayBuffer, words: string[], signal: AbortSignal): Promise<string> {
  const f = new FormData();
  f.append("file", new Blob([wav], { type: "audio/wav" }), "question.wav");
  f.append("model", "gpt-transcribe");
  f.append("prompt", `A Class 8 student in Tamil Nadu asks about a school lesson in Tamil, English or both mixed. Words: ${words.join(", ")}.`);
  const d = await (await call("/audio/transcriptions", { body: f }, signal)).json() as { text?: string };
  return (d.text ?? "").trim();
}

/** Returns the sound as MP3. */
export async function sayOpenAI(text: string, voice: VoiceId, tamil: boolean, signal: AbortSignal): Promise<ArrayBuffer> {
  const res = await call("/audio/speech", {
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ model: "gpt-4o-mini-tts", voice: SPEAKER[voice], input: text, instructions: STYLE[tamil ? "ta" : "en"], response_format: "mp3" }),
  }, signal);
  return res.arrayBuffer();
}
