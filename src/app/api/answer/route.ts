import { z } from "zod";
import { findQuestion } from "@/lib/catalog";
import { db } from "@/lib/db";
import { feedback, isRight, maxTries } from "@/lib/grade";
import { currentStudent } from "@/lib/student";
import type { AnswerValue, Feedback } from "@/lib/types";

const Body = z.object({ questionId: z.string().max(80), answer: z.union([z.number(), z.string().max(4000), z.array(z.number()).max(20)]) });

export async function POST(req: Request) {
  const student = await currentStudent();
  if (!student) return Response.json({ error: "Please start again from the first page." }, { status: 401 });
  const body = Body.safeParse(await req.json().catch(() => null));
  const q = body.success ? await findQuestion(body.data.questionId) : undefined;
  if (!body.success || !q) return Response.json({ error: "Question not found." }, { status: 400 });
  const right = isRight(q, body.data.answer);
  if (right === null) return Response.json({ error: "Please complete your answer first." }, { status: 400 });

  // One statement, so two quick taps cannot both count as the first try. A finished question stays finished.
  const { rows } = await (await db()).execute({
    sql: `INSERT INTO answers (student_id, question_id, tries, status, answer) VALUES (:s, :q, 1, :first, :a)
          ON CONFLICT (student_id, question_id) DO UPDATE SET
            answer = CASE WHEN status = 'open' THEN excluded.answer ELSE answer END,
            tries = CASE WHEN status = 'open' THEN tries + 1 ELSE tries END,
            status = CASE WHEN status <> 'open' THEN status WHEN :right THEN 'right' WHEN tries + 1 >= :max THEN 'shown' ELSE 'open' END,
            updated_at = CURRENT_TIMESTAMP
          RETURNING status, answer`,
    args: {
      s: student.id, q: q.id, a: JSON.stringify(body.data.answer), right: right ? 1 : 0, max: maxTries(q),
      first: right ? "right" : maxTries(q) === 1 ? "shown" : "open",
    },
  });
  return Response.json(feedback(q, String(rows[0].status) as Feedback["status"], JSON.parse(String(rows[0].answer)) as AnswerValue));
}
