import { findPlace } from "@/lib/catalog";
import { TutorError } from "@/lib/openai";
import { hear, voiceReady } from "@/lib/sarvam";
import { MAX_SPOKEN, RATE } from "@/lib/speech";
import { currentStudent } from "@/lib/student";

const fail = (error: string, status: number) => Response.json({ error }, { status });
const HEAD = 44, MOST = HEAD + (MAX_SPOKEN + 1) * RATE * 2;

/** Turns a spoken question (a WAV file, 16,000 samples a second) into text. */
export async function POST(req: Request) {
  const student = await currentStudent();
  if (!student) return fail("Please start again from the first page.", 401);
  if (!voiceReady()) return fail("The voice is not switched on yet.", 503);
  const query = new URL(req.url).searchParams, where = await findPlace(query.get("place") ?? "");
  if (!where || Number(req.headers.get("content-length") ?? 0) > MOST) return fail("That recording cannot be used.", 400);
  const wav = await req.arrayBuffer();
  const v = new DataView(wav);
  // The length is taken from the sound itself, because it counts towards the daily limit.
  if (wav.byteLength < HEAD + RATE / 2 || wav.byteLength > MOST || v.getUint32(0) !== 0x52494646 || v.getUint32(24, true) !== RATE || v.getUint16(22, true) !== 1 || v.getUint16(34, true) !== 16) return fail("That recording cannot be used.", 400);
  try {
    const { chapter } = where;
    const text = await hear(student.id, wav, ((wav.byteLength - HEAD) / 2 / RATE) * 1000, query.get("lang") === "ta" ? "ta" : "en", [chapter.title, ...chapter.lessons.map((l) => l.title)], AbortSignal.any([req.signal, AbortSignal.timeout(20_000)]));
    return Response.json({ text: text.slice(0, 600) });
  } catch (e) {
    if (e instanceof TutorError) return fail(e.message, e.status);
    console.error("[voice]", e);
    return fail("The voice did not work. Please try again.", 500);
  }
}
