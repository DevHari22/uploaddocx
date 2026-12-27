import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import { db } from "./db";

export const STUDENT_COOKIE = "student";
export type Student = { id: string; name: string; classLevel: number };

export const currentStudent = cache(async (): Promise<Student | null> => {
  const id = (await cookies()).get(STUDENT_COOKIE)?.value;
  if (!id) return null;
  const { rows } = await (await db()).execute({ sql: "SELECT id, name, class_level FROM students WHERE id = ?", args: [id] });
  return rows[0] ? { id: String(rows[0].id), name: String(rows[0].name), classLevel: Number(rows[0].class_level) } : null;
});

export async function requireStudent(): Promise<Student> {
  return (await currentStudent()) ?? redirect("/");
}
