import "server-only";
import { db } from "./db";
import type { Outline } from "./outline";

const INDIA = 330; // minutes ahead of UTC: a study day starts at midnight in India
export const studyDay = (daysAgo: number) => new Date(Date.now() + INDIA * 60_000 - daysAgo * 86_400_000).toISOString().slice(0, 10);

export type Day = { date: string; answers: number; steps: number; asked: number; total: number; ms: number };

/** Figures for the My books page. They all come from saved work, so a new student sees zeros. */
export async function dashboard(studentId: string, units: Outline[]) {
  const on = (column: string) => `date(${column}, '+${INDIA} minutes')`;
  const [answers, steps, chat, time] = await (await db()).batch([
    { sql: `SELECT question_id, status, tries, ${on("updated_at")} AS day FROM answers WHERE student_id = ?`, args: [studentId] },
    { sql: `SELECT ${on("done_at")} AS day FROM lesson_steps WHERE student_id = ?`, args: [studentId] },
    { sql: `SELECT ${on("created_at")} AS day FROM chat WHERE student_id = ? AND role = 'student'`, args: [studentId] },
    { sql: "SELECT day, ms FROM study_time WHERE student_id = ? AND day >= ?", args: [studentId, studyDay(6)] },
  ], "read");

  const week: Day[] = [6, 5, 4, 3, 2, 1, 0].map((n) => {
    const date = studyDay(n), count = (rows: typeof answers.rows) => rows.filter((r) => r.day === date).length;
    const d = { answers: count(answers.rows), steps: count(steps.rows), asked: count(chat.rows) };
    return { date, ...d, total: d.answers + d.steps + d.asked, ms: Number(time.rows.find((r) => r.day === date)?.ms ?? 0) };
  });

  // Written answers have no right or wrong, so they are left out of the score.
  const saved = new Map(answers.rows.map((r) => [String(r.question_id), String(r.status)]));
  const marks = units.flatMap((u) => [...u.lessons.map((l) => l.practice), ...u.exercise]).flatMap((s) => s.ids.filter((id) => !s.written.includes(id))).flatMap((id) => saved.get(id) ?? []).filter((m) => m !== "open");
  return { week, weekMs: week.reduce((a, d) => a + d.ms, 0), todayMs: week[6].ms, right: marks.filter((m) => m === "right").length, marked: marks.length, asked: chat.rows.length };
}
