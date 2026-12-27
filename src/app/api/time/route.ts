import { z } from "zod";
import { studyDay } from "@/lib/dashboard";
import { db } from "@/lib/db";
import { currentStudent } from "@/lib/student";
import { MAX_BEAT } from "@/lib/study";

const Body = z.object({ ms: z.number().int().min(1).max(MAX_BEAT) });

/** Adds study time to today. The screen sends it in small pieces while the student uses a lesson. */
export async function POST(req: Request) {
  const student = await currentStudent();
  if (!student) return Response.json({ error: "Please start again from the first page." }, { status: 401 });
  const body = Body.safeParse(await req.json().catch(() => null));
  if (!body.success) return Response.json({ error: "Time not saved." }, { status: 400 });
  // Never more than the time that really passed since the last piece, so two open windows do not count twice.
  await (await db()).execute({
    sql: `INSERT INTO study_time (student_id, day, ms, beat_at) VALUES (:s, :day, :ms, :now)
          ON CONFLICT (student_id, day) DO UPDATE SET ms = ms + MIN(:ms, MAX(0, :now - beat_at)), beat_at = :now`,
    args: { s: student.id, day: studyDay(0), ms: body.data.ms, now: Date.now() },
  });
  return Response.json({ ok: true });
}
