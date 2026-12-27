import "server-only";
import { db } from "./db";
import { feedback } from "./grade";
import type { Outline } from "./outline";
import type { AnswerValue, Chapter, Feedback, Question } from "./types";

export type ChapterProgress = {
  feedback: Record<string, Feedback>;
  steps: Set<string>; // "lessonId:step"
};

export const questionsOf = (c: Chapter): Question[] => [...c.lessons.flatMap((l) => l.practice), ...c.exercise.flatMap((s) => s.questions)];

export async function chapterProgress(studentId: string, chapter: Chapter): Promise<ChapterProgress> {
  const [answers, steps] = await (await db()).batch([
    { sql: "SELECT question_id, status, answer FROM answers WHERE student_id = ?", args: [studentId] },
    { sql: "SELECT lesson_id, step FROM lesson_steps WHERE student_id = ?", args: [studentId] },
  ], "read");
  const byId = new Map(questionsOf(chapter).map((q) => [q.id, q]));
  const out: Record<string, Feedback> = {};
  for (const r of answers.rows) {
    const q = byId.get(String(r.question_id));
    if (q) out[q.id] = feedback(q, String(r.status) as Feedback["status"], JSON.parse(String(r.answer)) as AnswerValue);
  }
  return { feedback: out, steps: new Set(steps.rows.map((r) => `${r.lesson_id}:${r.step}`)) };
}

/** What the student has finished in all units, without reading the lessons. */
export type StudentProgress = { finished: Set<string>; steps: Set<string> };
export async function studentProgress(studentId: string): Promise<StudentProgress> {
  const [answers, steps] = await (await db()).batch([
    { sql: "SELECT question_id FROM answers WHERE student_id = ? AND status <> 'open'", args: [studentId] },
    { sql: "SELECT lesson_id, step FROM lesson_steps WHERE student_id = ?", args: [studentId] },
  ], "read");
  return { finished: new Set(answers.rows.map((r) => String(r.question_id))), steps: new Set(steps.rows.map((r) => `${r.lesson_id}:${r.step}`)) };
}

export const tally = (ids: string[], finished: Set<string>) => ({ done: ids.filter((id) => finished.has(id)).length, total: ids.length });

/** Lessons and exercise of one unit with what is done, for the dashboard, the unit table and the contents list. */
export function unitSummary(subjectId: string, u: Outline, p: StudentProgress) {
  const base = `/books/${subjectId}/${u.id}`;
  const contents = u.lessons.map((l) => {
    const t = tally(l.practice.ids, p.finished);
    const learn = p.steps.has(`${l.id}:learn`), another = p.steps.has(`${l.id}:another`), steps = [learn, another, t.done === t.total];
    return { id: l.id, title: l.title, pages: l.pages, start: l.start, learn, another, practice: t, href: `${base}/${l.id}`, state: steps.every(Boolean) ? "done" as const : steps.some(Boolean) || t.done ? "started" as const : "new" as const };
  });
  return {
    pageBase: u.pageBase, firstPage: u.firstPage, contents,
    exercise: { ...tally(u.exercise.flatMap((s) => s.ids), p.finished), href: `${base}/exercise` },
    sections: u.exercise.map((s) => ({ id: s.id, title: s.title, ...tally(s.ids, p.finished) })),
  };
}
export type UnitSummary = ReturnType<typeof unitSummary>;
