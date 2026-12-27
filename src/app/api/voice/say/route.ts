import { z } from "zod";
import { savedAnswer } from "@/lib/chat";
import { lineStream } from "@/lib/lineStream";
import { reader, voiceReady } from "@/lib/sarvam";
import { isSpokenTamil, VOICE_IDS } from "@/lib/speech";
import { currentStudent } from "@/lib/student";

const Body = z.object({ id: z.number().int().positive(), voice: z.enum(VOICE_IDS) });
const fail = (error: string, status: number) => Response.json({ error }, { status });

/** Reads a saved answer of the tutor aloud. Only saved answers: the voice cannot be used for any other text. */
export async function POST(req: Request) {
  const student = await currentStudent();
  if (!student) return fail("Please start again from the first page.", 401);
  if (!voiceReady()) return fail("The voice is not switched on yet.", 503);
  const body = Body.safeParse(await req.json().catch(() => null));
  const text = body.success ? await savedAnswer(student.id, body.data.id) : null;
  if (!body.success || !text) return fail("Not found.", 404);
  return lineStream(req, async (send, signal) => {
    const voice = reader({ studentId: student.id, voice: body.data.voice, tamil: isSpokenTamil(text), send, signal });
    voice.add(text);
    await voice.end();
  });
}
