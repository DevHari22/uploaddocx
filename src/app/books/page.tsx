import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { TopBar } from "@/components/TopBar";
import { WeekChart } from "@/components/WeekChart";
import { outlineFor, subjectsFor } from "@/lib/catalog";
import { boxStyle } from "@/lib/crop";
import { dashboard } from "@/lib/dashboard";
import { duration } from "@/lib/duration";
import { studentProgress, unitSummary, type UnitSummary } from "@/lib/progress";
import { requireStudent } from "@/lib/student";
import { pagesLabel } from "@/lib/pages";

export const metadata: Metadata = { title: "Dashboard" };

const sum = (list: number[]) => list.reduce((a, b) => a + b, 0);
const Bar = ({ done, total }: { done: number; total: number }) => <span className="home-meter" aria-hidden="true"><i style={{ width: `${total ? (done / total) * 100 : 0}%` }} /></span>;

type Lesson = UnitSummary["contents"][number];
const stepsDone = (l: Lesson) => [l.learn, l.another, l.practice.done === l.practice.total].filter(Boolean).length;
/** Three parts: Concept, Visual guide and Assessment. The last part fills as questions are done. */
const LessonBar = ({ l }: { l: Lesson }) => <span className="steps-bar" aria-hidden="true"><Bar done={Number(l.learn)} total={1} /><Bar done={Number(l.another)} total={1} /><Bar {...l.practice} /></span>;

export default async function Books() {
  const student = await requireStudent();
  const subjects = subjectsFor(student.classLevel);
  const [dash, progress] = await Promise.all([dashboard(student.id, subjects.flatMap((s) => s.chapters.flatMap((c) => outlineFor(c) ?? []))), studentProgress(student.id)]);
  const rows = subjects.map((s) => {
    const ready = s.chapters.flatMap((c) => { const u = outlineFor(c); return u ? [{ chapter: c, ...unitSummary(s.id, u, progress) }] : []; }), lessons = ready.flatMap((d) => d.contents);
    return { s, ready, lessons, done: lessons.filter((l) => l.state === "done").length, exDone: sum(ready.map((d) => d.exercise.done)), exTotal: sum(ready.map((d) => d.exercise.total)) };
  });
  rows.sort((a, b) => Number(b.ready.length > 0) - Number(a.ready.length > 0)); // books the student can open come first
  const units = rows.flatMap((r) => r.ready.map((d) => ({ s: r.s, d })));
  const now = units.find(({ d }) => d.contents.some((l) => l.state !== "done") || d.exercise.done < d.exercise.total) ?? units[0];
  const next = now?.d.contents.find((l) => l.state !== "done");
  const fresh = now?.d.contents.every((l) => l.state === "new");
  const lessons = rows.flatMap((r) => r.lessons), lessonsDone = sum(rows.map((r) => r.done));
  const practice = { done: sum(lessons.map((l) => l.practice.done)), total: sum(lessons.map((l) => l.practice.total)) };
  const exercise = { done: sum(rows.map((r) => r.exDone)), total: sum(rows.map((r) => r.exTotal)) };
  const start = next?.start ?? { page: now?.d.firstPage ?? 1, box: undefined };
  const top = start.box ? parseFloat(boxStyle(start.box).top) : 0;
  const today = new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", timeZone: "Asia/Kolkata" });
  return (
    <div className="book-shell">
      <TopBar student={student}>
        <p className="top-date">{today}</p>
      </TopBar>
      <main className={`page book-page home ${now ? "" : "no-lesson"}`}>
        <h1 className="only-read">Dashboard</h1>
        {now && (
          <section className="figures" aria-label="Your progress">
            {([["Lessons done", "book", lessonsDone, lessons.length], ["Assessment done", "list", practice.done, practice.total], ["Exercise done", "pencil", exercise.done, exercise.total]] as const).map(([name, icon, done, total]) => (
              <div key={name} className={`panel fig-${icon}`}><span className="step-icon"><Icon name={icon} size={22} /></span><div><p>{name}</p><p className="figure"><b>{done}</b> of {total}</p><Bar done={done} total={total} /></div></div>
            ))}
            <div className="panel fig-clock"><span className="step-icon"><Icon name="clock" size={22} /></span><div><p>Study time, 7 days</p><p className="figure">{duration(dash.weekMs).split(/(\d+)/).map((t, i) => (i % 2 ? <b key={i}>{t}</b> : t))}</p><p>{duration(dash.todayMs)} today</p></div></div>
            <div className="panel fig-target"><span className="step-icon"><Icon name="target" size={22} /></span><div><p>Right answers</p><p className="figure"><b>{dash.marked ? `${Math.round((dash.right / dash.marked) * 100)}%` : "–"}</b></p><p>{dash.marked ? `${dash.right} of ${dash.marked} marked` : "None marked yet"}</p></div></div>
            <div className="panel fig-chat"><span className="step-icon"><Icon name="chat" size={22} /></span><div><p>Doubts asked</p><p className="figure"><b>{dash.asked}</b></p><p>In the tutor chat</p></div></div>
          </section>
        )}
        {now && (
          <section className="panel resume" aria-labelledby="resume-title">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <div className="resume-page"><img src={`${now.d.pageBase}/${start.page}.webp`} alt={`Page ${start.page} of your ${now.s.name} book`} style={{ objectPosition: `50% ${top < 35 ? 0 : top}%` }} /></div>
            <div className="resume-text">
              <p className="resume-tag">{fresh ? "Start here" : "Continue learning"}</p>
              <h2 id="resume-title">{next?.title ?? "Chapter exercise"}</h2>
              <p>{now.s.name}, Unit {now.d.chapter.number}: {now.d.chapter.title} · {next ? pagesLabel(next.pages) : `${now.d.exercise.done} of ${now.d.exercise.total} questions done`}</p>
              {next && (
                <ul className="resume-steps">
                  {([["Concept", "book", next.learn, "To do"], ["Visual guide", "picture", next.another, "To do"], ["Assessment", "list", next.practice.done === next.practice.total, `${next.practice.done} of ${next.practice.total} done`]] as const).map(([name, icon, done, todo]) => (
                    <li key={name}><span className={`step-icon ${done ? "full" : ""}`}><Icon name={done ? "check" : icon} size={19} /></span><span>{name}<small>{done ? "Done" : todo}</small></span></li>
                  ))}
                </ul>
              )}
              <Link className="btn" href={next?.href ?? now.d.exercise.href}>{fresh ? "Start learning" : "Continue"}<Icon name="next" size={18} /></Link>
            </div>
          </section>
        )}
        {now && <section className="panel week-panel" aria-labelledby="activity"><WeekChart week={dash.week} /></section>}
        {now && (
          <section className="panel unit-lessons" aria-labelledby="unit-lessons">
            <div className="panel-head"><h2 id="unit-lessons">Unit {now.d.chapter.number}: {now.d.chapter.title}</h2><Link href={`/books/${now.s.id}`}>All units</Link></div>
            <ol>
              {now.d.contents.map((l, i) => (
                <li key={l.id} className={l.id === next?.id ? "now" : ""}><span className={`unit-n ${l.state === "done" ? "yes" : ""}`}>{l.state === "done" ? <Icon name="check" size={18} /> : i + 1}</span><div><h3><Link href={l.href}>{l.title}</Link></h3>
                  <p className="lesson-bar"><span>{pagesLabel(l.pages)}</span><LessonBar l={l} /><span className={`unit-status ${l.state === "done" ? "yes" : l.state === "started" ? "on" : ""}`}>{l.state === "done" ? "Done" : `${stepsDone(l)} of 3 steps`}</span></p></div></li>
              ))}
            </ol>
          </section>
        )}
        <section className="panel books" aria-labelledby="books">
          <div className="panel-head"><h2 id="books">My books</h2><p>Class {student.classLevel}</p></div>
          <ul className="shelf">
            {rows.map(({ s, ready, lessons, done, exDone, exTotal }) => {
              const open = ready.length > 0;
              const status = !open ? "Coming soon" : done === lessons.length && exDone === exTotal && ready.length === s.chapters.length ? "Done" : exDone || lessons.some((l) => l.state !== "new") ? "In progress" : "Not started";
              return (
                <li key={s.id} className={`shelf-row ${s.id} ${open ? "open" : ""}`}>
                  <i aria-hidden="true" />
                  <div><h3>{open ? <Link href={`/books/${s.id}`}>{s.name}</Link> : s.name}<span lang="ta">{s.nameTa}</span></h3>
                    {open && <p>{s.book && `${s.book} · `}{ready.length} of {s.chapters.length} units ready</p>}</div>
                  <span className={`tag ${status === "Done" ? "yes" : status === "In progress" ? "on" : ""}`}>{status}</span>
                  {open && <Icon name="next" />}
                </li>
              );
            })}
          </ul>
        </section>
      </main>
    </div>
  );
}
