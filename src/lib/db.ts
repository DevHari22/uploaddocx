import "server-only";
import { mkdirSync } from "node:fs";
import { createClient, type Client } from "@libsql/client";

const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS students (
    id TEXT PRIMARY KEY, name TEXT NOT NULL, class_level INTEGER NOT NULL,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`,
  `CREATE TABLE IF NOT EXISTS answers (
    student_id TEXT NOT NULL REFERENCES students(id) ON DELETE CASCADE,
    question_id TEXT NOT NULL, tries INTEGER NOT NULL, status TEXT NOT NULL CHECK (status IN ('open','right','shown')),
    answer TEXT NOT NULL, updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (student_id, question_id))`,
  `CREATE TABLE IF NOT EXISTS lesson_steps (
    student_id TEXT NOT NULL REFERENCES students(id) ON DELETE CASCADE,
    lesson_id TEXT NOT NULL, step TEXT NOT NULL CHECK (step IN ('learn','another')),
    done_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (student_id, lesson_id, step))`,
  // Time spent in lessons for each day in India. beat_at is when the last piece arrived (milliseconds since 1970).
  `CREATE TABLE IF NOT EXISTS study_time (
    student_id TEXT NOT NULL REFERENCES students(id) ON DELETE CASCADE,
    day TEXT NOT NULL, ms INTEGER NOT NULL, beat_at INTEGER NOT NULL,
    PRIMARY KEY (student_id, day))`,
  // Seconds of the voice tutor used on each day in India, speaking and listening together (in milliseconds).
  `CREATE TABLE IF NOT EXISTS voice_use (
    student_id TEXT NOT NULL REFERENCES students(id) ON DELETE CASCADE,
    day TEXT NOT NULL, ms INTEGER NOT NULL,
    PRIMARY KEY (student_id, day))`,
  // A cleared message keeps its row (without its text) so that clearing does not reset the daily limit.
  `CREATE TABLE IF NOT EXISTS chat (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    student_id TEXT NOT NULL REFERENCES students(id) ON DELETE CASCADE,
    place TEXT NOT NULL, at TEXT NOT NULL, role TEXT NOT NULL CHECK (role IN ('student','tutor')),
    text TEXT NOT NULL, quote TEXT NOT NULL DEFAULT '', flagged INTEGER NOT NULL DEFAULT 0, hidden INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`,
  "CREATE INDEX IF NOT EXISTS chat_place ON chat (student_id, place, id)",
  "CREATE INDEX IF NOT EXISTS chat_day ON chat (created_at)",
];

async function open(): Promise<Client> {
  const url = process.env.DATABASE_URL || "file:data/app.db";
  if (url === "file:data/app.db") mkdirSync("data", { recursive: true });
  const client = createClient({ url, authToken: process.env.DATABASE_AUTH_TOKEN || undefined });
  await client.batch(SCHEMA, "write");
  // Databases made before the student could select a passage.
  const { rows } = await client.execute("PRAGMA table_info(chat)");
  if (!rows.some((r) => r.name === "quote")) await client.execute("ALTER TABLE chat ADD COLUMN quote TEXT NOT NULL DEFAULT ''").catch((e) => { if (!/duplicate/i.test(String(e))) throw e; });
  return client;
}

// Kept across hot reloads in development, but opened again when anything in SCHEMA changes.
const store = globalThis as unknown as { __db?: { schema: string; client: Promise<Client> } };
export function db(): Promise<Client> {
  const schema = SCHEMA.join();
  if (store.__db?.schema !== schema) {
    const client = open();
    store.__db = { schema, client };
    client.catch(() => { store.__db = undefined; });
  }
  return store.__db.client;
}
