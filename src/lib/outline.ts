import type { Box, Chapter, Question } from "./types";

type Set = { ids: string[]; /** Written answers have no right or wrong. */ written: string[] };
/** The short list of a unit: enough for the dashboard and the unit table without reading its lessons. */
export type Outline = {
  id: string; pageBase: string; firstPage: number;
  lessons: { id: string; title: string; pages: string; start: { page: number; box: Box }; practice: Set }[];
  exercise: ({ id: string; title: string } & Set)[];
};
const set = (qs: Question[]): Set => ({ ids: qs.map((q) => q.id), written: qs.filter((q) => q.type === "written").map((q) => q.id) });

/** Used by scripts/outline.ts, which saves the result in src/content/outline.json. */
export const outlineOf = (c: Chapter): Outline => ({
  id: c.id, pageBase: c.pageBase, firstPage: c.spots[c.exercise[0].questions[0].id]?.[0] ?? 1,
  lessons: c.lessons.map((l) => ({ id: l.id, title: l.title, pages: l.pages, start: { page: l.learn[0].page, box: l.learn[0].box }, practice: set(l.practice) })),
  exercise: c.exercise.map((s) => ({ id: s.id, title: s.title, ...set(s.questions) })),
});
