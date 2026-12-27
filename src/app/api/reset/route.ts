import { z } from "zod";
import { questionIdsIn } from "@/lib/catalog";
import { db } from "@/lib/db";
import { currentStudent } from "@/lib/student";

/** Clears this student's answers for one practice set or one chapter exercise. */
export async function POST(req: Request) {
  const student = await currentStudent();
  if (!student) return Response.json({ error: "Please start again from the first page." }, { status: 401 });
  const body = z.object({ scope: z.string() }).safeParse(await req.json().catch(() => null));
  const ids = body.success ? questionIdsIn(body.data.scope) : undefined;
  if (!ids) return Response.json({ error: "Not found." }, { status: 400 });
  await (await db()).execute({
    sql: `DELETE FROM answers WHERE student_id = ? AND question_id IN (${ids.map(() => "?").join(",")})`,
    args: [student.id, ...ids],
  });
  return Response.json({ ok: true });
}
