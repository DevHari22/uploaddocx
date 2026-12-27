import "server-only";

/** Small client for the two OpenAI endpoints we use. The official package needs Node 22; this works on Node 20. */
const base = () => process.env.OPENAI_BASE_URL || "https://api.openai.com/v1";
export const tutorReady = () => !!process.env.OPENAI_API_KEY;

export class TutorError extends Error {
  constructor(public status: number, message: string) { super(message); }
}

async function call(path: string, body: unknown, signal: AbortSignal): Promise<Response> {
  let res: Response;
  try {
    res = await fetch(base() + path, {
      method: "POST", signal, cache: "no-store",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${process.env.OPENAI_API_KEY}` },
      body: JSON.stringify(body),
    });
  } catch (e) {
    if (!signal.aborted) console.error("[tutor] could not reach OpenAI:", (e as Error).message);
    throw new TutorError(502, "The tutor could not be reached. Please try again.");
  }
  if (!res.ok) {
    const code = (await res.json().catch(() => null))?.error?.code ?? "no code";
    console.error(`[tutor] OpenAI refused ${path}: ${res.status} (${code})${res.status === 401 ? " - check OPENAI_API_KEY" : ""}`);
    throw res.status === 429
      ? new TutorError(503, "The tutor is busy now. Please try again in a minute.")
      : new TutorError(502, "The tutor is not available right now. You can go on with the lesson and ask again later.");
  }
  return res;
}

export type Verdict = "ok" | "self-harm" | "blocked";
export async function moderate(text: string, signal: AbortSignal): Promise<Verdict> {
  const data = await (await call("/moderations", { model: "omni-moderation-latest", input: text }, signal)).json();
  const r = data?.results?.[0];
  if (!r) throw new TutorError(502, "The tutor is not available right now. Please try again later.");
  if (!r.flagged) return "ok";
  return Object.entries(r.categories ?? {}).some(([k, v]) => v && k.startsWith("self-harm")) ? "self-harm" : "blocked";
}

/** What a student said in Tamil, written in English letters. Returns the same text when that does not work. */
export async function inTanglish(text: string, signal: AbortSignal): Promise<string> {
  try {
    const d = await (await call("/responses", {
      model: process.env.OPENAI_MODEL || "gpt-6.1-terra", reasoning: { effort: "none" }, max_output_tokens: 600, store: false,
      instructions: "Rewrite the student's words in Tanglish: the same Tamil words in English letters. English words written in Tamil letters go back to normal English spelling. Do not translate, answer or add anything. Write only the result. Example: பிரஷர்னா என்ன? ஒரு எக்ஸாம்பிள் சொல்லுங்க. -> Pressure na enna? Oru example sollunga.",
      input: text,
    }, signal)).json() as { output?: { content?: { text?: string }[] }[] };
    const got = d.output?.flatMap((o) => o.content ?? []).map((c) => c.text ?? "").join("").trim();
    return got && !/[஀-௿]/.test(got) && got.length < text.length * 3 + 40 ? got : text;
  } catch { return text; }
}

const FOR_VOICE = `You prepare text for a Tamil text-to-speech voice. The text is Tanglish: spoken Tamil in English letters mixed with English words.
Write every Tamil word in Tamil script, exactly as it is said in everyday talk (irukku -> இருக்கு, pannumbodhu -> பண்ணும்போது, adhanaala -> அதனால, neraya -> நிறைய). Never change it to written Tamil.
Keep every English word in English letters. Join a Tamil ending to its English word with a hyphen: Ice-a or ice-ai -> ice-ஐ, water-aa -> water-ஆ, particles-kku -> particles-க்கு, solid-la -> solid-ல, copper-oda -> copper-ஓட.
Do not add, remove, translate or answer anything. Keep the punctuation. Write only the result.`;
/** Tanglish with its Tamil words in Tamil script, which is how a Tamil voice says them well. Only for the voice, never shown.
 *  A small, fast model does it, because the student is waiting. Returns the same text when that does not work. */
export async function forTamilVoice(text: string, signal: AbortSignal): Promise<string> {
  try {
    const d = await (await call("/responses", {
      model: process.env.OPENAI_VOICE_TEXT_MODEL || "gpt-6-luna", reasoning: { effort: "none" }, max_output_tokens: 1500, store: false,
      instructions: FOR_VOICE, input: text,
    }, AbortSignal.any([signal, AbortSignal.timeout(5000)]))).json() as { output?: { content?: { text?: string }[] }[] };
    const got = d.output?.flatMap((o) => o.content ?? []).map((c) => c.text ?? "").join("").trim();
    return got && /[஀-௿]/.test(got) && got.length < text.length * 2 + 40 && got.length > text.length / 3 ? got : text;
  } catch { return text; }
}

type Turn = { role: "user" | "assistant" | "developer"; content: string };
/** Yields the answer piece by piece. */
export async function* answer(o: { instructions: string; input: Turn[]; user: string; quick?: boolean }, signal: AbortSignal): AsyncGenerator<string> {
  const res = await call("/responses", {
    model: process.env.OPENAI_MODEL || "gpt-6.1-terra",
    instructions: o.instructions, input: o.input,
    reasoning: { effort: o.quick ? "none" : "low" }, max_output_tokens: 2000,
    stream: true, store: false, safety_identifier: o.user,
  }, signal);
  const reader = res.body!.pipeThrough(new TextDecoderStream()).getReader();
  let buffer = "", finished = false;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += value;
    const lines = buffer.split(/\r?\n/);
    buffer = lines.pop()!;
    for (const line of lines) {
      if (!line.startsWith("data:")) continue;
      const raw = line.slice(5).trim();
      if (!raw || raw === "[DONE]") continue;
      const e = JSON.parse(raw);
      if (e.type === "response.output_text.delta" || e.type === "response.refusal.delta") yield e.delta as string;
      else if (e.type === "response.completed" || e.type === "response.incomplete") finished = true;
      else if (e.type === "response.failed" || e.type === "error") {
        console.error("[tutor] OpenAI stopped the answer:", e.response?.error?.code ?? e.code ?? "no code");
        throw new TutorError(502, "The tutor stopped in the middle. Please ask again.");
      }
    }
  }
  if (!finished) throw new TutorError(502, "The tutor stopped in the middle. Please ask again.");
}
