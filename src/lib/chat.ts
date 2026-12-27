import "server-only";
import { db } from "./db";
import type { ChatMessage } from "./types";

export const limit = (name: string, fallback: number) => {
  const n = Number(process.env[name] || fallback);
  return Number.isInteger(n) && n >= 0 ? n : fallback;
};

export async function chatMessages(studentId: string, place: string, last = 200): Promise<ChatMessage[]> {
  const { rows } = await (await db()).execute({
    sql: "SELECT id, at, role, text, quote FROM chat WHERE student_id = ? AND place = ? AND hidden = 0 ORDER BY id DESC LIMIT ?",
    args: [studentId, place, last],
  });
  return rows.reverse().map((r) => ({ id: Number(r.id), at: String(r.at), role: String(r.role) as ChatMessage["role"], text: String(r.text), quote: String(r.quote) || undefined }));
}

/** Saves a student's question. Returns null when a daily limit is reached; checked in one statement so parallel requests cannot pass it. */
export async function addQuestion(studentId: string, place: string, at: string, text: string, quote = ""): Promise<number | null> {
  const { rows } = await (await db()).execute({
    sql: `INSERT INTO chat (student_id, place, at, role, text, quote)
          SELECT :s, :p, :at, 'student', :t, :q
          WHERE (SELECT COUNT(*) FROM chat WHERE role = 'student' AND student_id = :s AND created_at > datetime('now','-1 day')) < :one
            AND (SELECT COUNT(*) FROM chat WHERE role = 'student' AND created_at > datetime('now','-1 day')) < :all
          RETURNING id`,
    args: { s: studentId, p: place, at, t: text, q: quote, one: limit("CHAT_LIMIT_STUDENT", 50), all: limit("CHAT_LIMIT_TOTAL", 1500) },
  });
  return rows[0] ? Number(rows[0].id) : null;
}

export async function addAnswer(studentId: string, place: string, at: string, text: string, flagged: boolean): Promise<number> {
  const { rows } = await (await db()).execute({
    sql: "INSERT INTO chat (student_id, place, at, role, text, flagged) VALUES (?, ?, ?, 'tutor', ?, ?) RETURNING id",
    args: [studentId, place, at, text, flagged ? 1 : 0],
  });
  return Number(rows[0].id);
}

export const flagQuestion = async (id: number) => { await (await db()).execute({ sql: "UPDATE chat SET flagged = 1 WHERE id = ?", args: [id] }); };
export const rewriteQuestion = async (id: number, text: string) => { await (await db()).execute({ sql: "UPDATE chat SET text = ? WHERE id = ? AND hidden = 0", args: [text.slice(0, 600), id] }); };
/** A question that got no answer is taken back, so it does not use up the daily limit. */
export const removeQuestion = async (id: number) => { await (await db()).execute({ sql: "DELETE FROM chat WHERE id = ?", args: [id] }); };
export const clearChat = async (studentId: string, place: string) => {
  await (await db()).execute({ sql: "UPDATE chat SET text = '', quote = '', hidden = 1 WHERE student_id = ? AND place = ?", args: [studentId, place] });
};
/** One saved answer of the tutor, for reading it aloud again. */
export async function savedAnswer(studentId: string, id: number): Promise<string | null> {
  const { rows } = await (await db()).execute({ sql: "SELECT text FROM chat WHERE id = ? AND student_id = ? AND role = 'tutor' AND hidden = 0", args: [id, studentId] });
  return rows[0] ? String(rows[0].text) : null;
}
