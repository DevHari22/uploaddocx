import { z } from "zod";
import { findLessonById } from "@/lib/catalog";
import { db } from "@/lib/db";
import { currentStudent } from "@/lib/student";

const Body = z.object({ lessonId: z.string(), step: z.enum(["learn", "another"]) });

export async function POST(req: Request) {
  const student = await currentStudent();
  if (!student) return Response.json({ error: "Please start again from the first page." }, { status: 401 });
  const body = Body.safeParse(await req.json().catch(() => null));
  if (!body.success || !findLessonById(body.data.lessonId)) return Response.json({ error: "Lesson not found." }, { status: 400 });
  await (await db()).execute({
    sql: "INSERT OR IGNORE INTO lesson_steps (student_id, lesson_id, step) VALUES (?, ?, ?)",
    args: [student.id, body.data.lessonId, body.data.step],
  });
  return Response.json({ ok: true });
}
