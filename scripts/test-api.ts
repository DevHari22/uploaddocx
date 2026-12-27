/** Answers every question through a running server. It creates test students, so use a test DATABASE_URL.
 *  Run: BASE=http://localhost:3000 npx tsx scripts/test-api.ts */
import { allUnits } from "../src/content/units";
import type { AnswerValue, Question } from "../src/lib/types";

const base = process.env.BASE ?? "http://localhost:3000";
let bad = 0, n = 0;
const times: number[] = [];
const check = (ok: boolean, m: string) => { n++; if (!ok) { bad++; console.log("FAIL", m); } };
const call = async (url: string, body: unknown, cookie = "") => {
  const t0 = performance.now();
  const r = await fetch(base + url, { method: "POST", headers: { "Content-Type": "application/json", cookie }, body: JSON.stringify(body) });
  times.push(performance.now() - t0);
  return { status: r.status, cookie: r.headers.get("set-cookie")?.split(";")[0] ?? "", data: await r.json() };
};
const student = async (name: string) => (await call("/api/student", { name, classLevel: 8 })).cookie;
const good = (q: Question): AnswerValue =>
  q.type === "blank" ? `${q.accept[0].toUpperCase()} ` : q.type === "written" ? "my answer" : q.answer;
const wrong = (q: Question): AnswerValue =>
  q.type === "choice" ? (q.answer + 1) % q.options.length : q.type === "number" ? q.answer + 7 : q.type === "match" ? [...q.answer].reverse() : "banana";

async function main() {
  check((await call("/api/answer", { questionId: "x", answer: 1 })).status === 401, "needs a student");
  check((await call("/api/student", { name: " ", classLevel: 8 })).status === 400, "empty name refused");
  check((await call("/api/student", { name: "A", classLevel: 9 })).status === 400, "closed class refused");
  const [s1, s2, s3] = await Promise.all(["One", "Two", "Three"].map(student));
  const qs = (await allUnits()).flatMap((c) => [...c.lessons.flatMap((l) => l.practice), ...c.exercise.flatMap((s) => s.questions)]);
  const testOne = async (q: Question) => {
    const answer = (a: AnswerValue, who: string) => call("/api/answer", { questionId: q.id, answer: a }, who);
    const r = await answer(good(q), s1);
    check(r.data.status === "right", `${q.id} right answer: ${JSON.stringify(r.data)}`);
    if (q.type === "written") return;
    const w = await answer(wrong(q), s2);
    if (q.type === "choice" && q.options.length === 2) check(w.data.status === "shown", `${q.id} has one try`);
    else {
      check(w.data.status === "open" && !w.data.correct, `${q.id} first wrong gives a hint only`);
      const w2 = await answer(wrong(q), s2);
      check(w2.data.status === "shown" && !!w2.data.correct, `${q.id} second wrong shows the answer`);
    }
    check((await answer(good(q), s2)).data.status === "shown", `${q.id} stays finished`);
  };
  // Eight at a time, like a few students working together.
  const queue = [...qs];
  await Promise.all(Array.from({ length: 8 }, async () => { for (let q = queue.shift(); q; q = queue.shift()) await testOne(q); }));
  times.sort((a, b) => a - b);
  console.log(`${times.length} requests, median ${times[times.length >> 1].toFixed(0)} ms, slowest ${times.at(-1)!.toFixed(0)} ms`);
  check((await call("/api/answer", { questionId: qs[0].id, answer: "text" }, s3)).status === 400, "wrong shape refused");
  const html = await (await fetch(`${base}/books/science/measurement/measurement-temperature`, { headers: { cookie: s3 } })).text();
  check(html.includes("Convert 27°C") && !html.includes("27 + 273 = 300 K."), "answers are not sent to the browser early");
  console.log(`${n} API checks, ${bad} failed`);
  process.exitCode = bad ? 1 : 0;
}
main();
