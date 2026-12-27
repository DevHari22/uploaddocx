import { createHash } from "node:crypto";
import { z } from "zod";
import { findPlace } from "@/lib/catalog";
import { addAnswer, addQuestion, chatMessages, clearChat, flagQuestion, rewriteQuestion, removeQuestion } from "@/lib/chat";
import { answer, inTanglish, moderate, TutorError, tutorReady } from "@/lib/openai";
import { chapterProgress, questionsOf } from "@/lib/progress";
import { lineStream } from "@/lib/lineStream";
import { reader, voiceReady } from "@/lib/sarvam";
import { hasTanglish, isTamil, VOICE_IDS } from "@/lib/speech";
import { currentStudent } from "@/lib/student";
import { instructions, SAFE_REPLY, turns } from "@/lib/tutor";
import { ASK_KINDS } from "@/lib/types";

const Body = z.object({
  place: z.string().max(80), at: z.string().max(80), text: z.string().trim().min(1).max(600),
  lang: z.enum(["en", "ta"]), kind: z.enum(ASK_KINDS), page: z.number().int().positive().max(1000).optional(),
  voice: z.enum(VOICE_IDS).optional(), spoken: z.boolean().optional(), pick: z.array(z.string().max(200)).max(60).optional(),
});
const letters = (t: string) => t.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
const fail = (error: string, status: number) => Response.json({ error }, { status });

/** Streams the tutor's answer as one JSON object per line: {t} text, {replace} new full text, {q} the spoken question in English letters, {done} saved message id, {error}. */
export async function POST(req: Request) {
  const student = await currentStudent();
  if (!student) return fail("Please start again from the first page.", 401);
  if (!tutorReady()) return fail("The AI tutor is not switched on yet.", 503);
  const body = Body.safeParse(await req.json().catch(() => null));
  const where = body.success ? await findPlace(body.data.place) : undefined;
  if (!body.success || !where) return fail("Please type a question of up to 600 letters.", 400);
  const { place, at, text, lang, kind, page, voice, spoken, pick } = body.data;
  const { chapter, lesson } = where;
  // Selected lines must really be printed on that page.
  const printed = letters(chapter.pageText[page ?? 0] ?? "");
  if (pick?.some((l) => !printed.includes(letters(l)))) return fail("Please select the text in the book again.", 400);
  const quote = pick?.join(" ").replace(/\s+/g, " ").trim();
  const question = questionsOf(chapter).find((q) => q.id === at);
  const [history, progress] = await Promise.all([chatMessages(student.id, place, 10), question ? chapterProgress(student.id, chapter) : null]);

  const id = await addQuestion(student.id, place, at, text, quote);
  if (id === null) return fail("That is all the tutor questions for today. You can go on with the lesson and ask more tomorrow.", 429);

  return lineStream(req, async (send, signal) => {
    try {
      let full = "", flagged = false, asked: Promise<void> | undefined;
      const verdict = await moderate(text, signal);
      if (verdict !== "ok") { flagged = true; await flagQuestion(id); }
      // A piece of the answer is only heard after the whole answer up to there was found safe.
      const aloud = voice && voiceReady() ? reader({ studentId: student.id, voice, tamil: lang === "ta" || hasTanglish(text) || undefined, send, signal, safe: flagged ? undefined : async (t) => (await moderate(t, signal)) === "ok" }) : null;
      if (verdict !== "ok") {
        full = SAFE_REPLY[verdict][lang];
        send({ t: full }); aloud?.add(full);
      } else {
        // Only a hash of the random student id goes to OpenAI. The name is never sent.
        const user = createHash("sha256").update(student.id).digest("hex");
        // Speech comes back in Tamil script. It is shown in English letters, without holding up the answer.
        if (spoken && isTamil(text)) asked = inTanglish(text, signal).then(async (q) => { if (q !== text) { await rewriteQuestion(id, q); send({ q }); } }).catch(() => {});
        const input = turns({ chapter, lesson, at, page, kind, lang, question, fb: question && progress?.feedback[question.id], history, text, quote, aloud: !!aloud });
        for await (const t of answer({ instructions: instructions(chapter), input, user, quick: !!aloud }, signal)) { full += t; send({ t }); aloud?.add(t); }
        if (!full.trim()) throw new TutorError(502, "The tutor gave no answer. Please ask again.");
        if ((await moderate(full, signal)) !== "ok") {
          flagged = true; aloud?.stop();
          full = SAFE_REPLY.blocked[lang];
          send({ replace: full });
        }
      }
      await asked;
      send({ done: await addAnswer(student.id, place, at, full, flagged), asked: id });
      await aloud?.end();
    } catch (e) {
      await removeQuestion(id).catch(() => {});
      if (!(e instanceof TutorError) && !signal.aborted) console.error("[tutor]", e);
      send({ error: e instanceof TutorError ? e.message : "The tutor took too long. Please ask again." });
    }
  });
}

export async function DELETE(req: Request) {
  const student = await currentStudent();
  if (!student) return fail("Please start again from the first page.", 401);
  const body = z.object({ place: z.string().max(80) }).safeParse(await req.json().catch(() => null));
  if (!body.success) return fail("Not found.", 400);
  await clearChat(student.id, body.data.place);
  return Response.json({ ok: true });
}
