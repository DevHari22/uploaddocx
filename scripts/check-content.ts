/** Checks chapter content for mistakes that TypeScript cannot see. Run: npm run check:content */
import { existsSync, readFileSync } from "node:fs";
import outline from "../src/content/outline.json";
import { allUnits, UNITS } from "../src/content/units";
import { outlineOf } from "../src/lib/outline";
import { KITS } from "../src/units";
import { isRight } from "../src/lib/grade";
import type { Box, Question } from "../src/lib/types";

const problems: string[] = [];
const bad = (ok: boolean, msg: string) => { if (!ok) problems.push(msg); };

async function main() {
const units = await allUnits();
bad(JSON.stringify(units.map(outlineOf)) === JSON.stringify(outline), "outline.json is old: run npm run outline");
bad(Object.keys(KITS).join() === Object.keys(UNITS).join(), "src/units and src/content/units.ts list different units");
const ids = new Set<string>(); // ids must differ in the whole app
for (const chapter of units) {
  const { kit } = await KITS[chapter.id]();
  bad(!ids.has(chapter.id), `${chapter.id}: used twice`); ids.add(chapter.id);
  const page = (n: number, where: string) => bad(existsSync(`public${chapter.pageBase}/${n}.webp`), `${where}: page image ${n} is missing`);
  const box = ([x, y, w, h]: Box, where: string) => bad(x >= 11 && y >= 8 && x + w <= 89 && y + h <= 94, `${where}: box is outside the cropped page`);
  const question = (q: Question) => {
    bad(!ids.has(q.id), `${q.id}: used twice`); ids.add(q.id);
    if (q.type === "choice") { bad(q.answer in q.options, `${q.id}: answer is not an option`); bad(new Set(q.options).size === q.options.length, `${q.id}: repeated option`); if (q.image) { page(q.image.page, q.id); box(q.image.box, q.id); } }
    if (q.type === "blank") bad(isRight(q, q.show) === true || q.show.includes("("), `${q.id}: the answer we show would be marked wrong`);
    if (q.type === "match") bad([...q.answer].sort().join() === q.right.map((_, i) => i).join(), `${q.id}: answer must use each right-hand item once`);
    if (q.type !== "written" && !(q.type === "choice" && q.options.length === 2) && q.type !== "match") bad(!!q.hint, `${q.id}: needs a hint`);
  };
  for (const l of chapter.lessons) {
    bad(!ids.has(l.id), `${l.id}: used twice`); ids.add(l.id);
    for (const p of l.learn) { page(p.page, l.id); box(p.box, `${l.id} / ${p.title}`); bad(p.en.length === p.ta.length, `${l.id} / ${p.title}: English and Tamil differ in length`); }
    bad(kit.art[l.id]?.length === l.another.scenes.length, `${l.id}: ${l.another.scenes.length} story texts but ${kit.art[l.id]?.length ?? 0} pictures`);
    bad(l.another.activity.type in kit.activities, `${l.id}: no activity ${l.another.activity.type}`);
    l.practice.forEach(question);
  }
  chapter.exercise.flatMap((s) => s.questions).forEach(question);
  for (const q of chapter.exercise.flatMap((s) => s.questions)) { bad(!!chapter.spots[q.id], `${q.id}: spots.json does not say where it is printed`); if (chapter.spots[q.id]) { page(chapter.spots[q.id][0], q.id); box(chapter.spots[q.id][1], q.id); } }
  // Every line printed on the lesson pages must be inside a part that explains it.
  const lines: Record<string, [number, number, number, number, string][]> = JSON.parse(readFileSync(`public${chapter.pageBase}/lines.json`, "utf8"));
  const parts = chapter.lessons.flatMap((l) => l.learn), lastPage = Math.max(...parts.map((p) => p.page)), firstPage = Math.min(...parts.map((p) => p.page));
  const spots = Object.values(chapter.spots), firstExercise = Math.min(...spots.map(([p]) => p)), exerciseTop = (n: number) => Math.min(...spots.filter(([p]) => p === n).map(([, b]) => b[1]));
  let seen = 0;
  for (let n = firstPage; n <= lastPage; n++) if (n <= firstExercise || parts.some((p) => p.page === n)) for (const [x0, y0, x1, y1, text] of lines[n]) {
    const x = (x0 + x1) / 2, y = (y0 + y1) / 2;
    if (y > 91.5 || (n === firstPage && y < 18) || y > exerciseTop(n) - 9) continue; // page footer, chapter title, exercise
    seen++;
    bad(parts.some((p) => p.page === n && x >= p.box[0] && x <= p.box[0] + p.box[2] && y >= p.box[1] && y <= p.box[1] + p.box[3]), `page ${n}: nothing explains “${text}” (${x.toFixed(1)}, ${y.toFixed(1)})`);
  }
  console.log(`${parts.length} explained parts cover ${seen} printed lines on pages ${firstPage} to ${lastPage}`);
  console.log(`${chapter.title}: ${chapter.lessons.length} lessons, ${chapter.lessons.flatMap((l) => l.practice).length} practice, ${chapter.exercise.flatMap((s) => s.questions).length} exercise questions`);
}
if (problems.length) { console.error(problems.join("\n")); process.exit(1); }
console.log("Content OK");
}
main();
