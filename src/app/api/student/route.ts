import { randomUUID } from "node:crypto";
import { cookies } from "next/headers";
import { z } from "zod";
import { OPEN_CLASSES } from "@/lib/catalog";
import { db } from "@/lib/db";
import { STUDENT_COOKIE } from "@/lib/student";

const Body = z.object({ name: z.string().trim().min(1).max(40), classLevel: z.number().refine((n) => OPEN_CLASSES.includes(n)) });

export async function POST(req: Request) {
  const body = Body.safeParse(await req.json().catch(() => null));
  if (!body.success) return Response.json({ error: "Type your name and choose your class." }, { status: 400 });
  const id = randomUUID();
  await (await db()).execute({ sql: "INSERT INTO students (id, name, class_level) VALUES (?, ?, ?)", args: [id, body.data.name, body.data.classLevel] });
  (await cookies()).set(STUDENT_COOKIE, id, {
    httpOnly: true, sameSite: "lax", secure: new URL(req.url).protocol === "https:", path: "/", maxAge: 60 * 60 * 24 * 365,
  });
  return Response.json({ ok: true }, { status: 201 });
}
