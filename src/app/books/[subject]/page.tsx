import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/Icon";
import { TopBar } from "@/components/TopBar";
import { findSubject, outlineFor } from "@/lib/catalog";
import { boxStyle, PAGE_RATIO } from "@/lib/crop";
import { studentProgress, unitSummary } from "@/lib/progress";
import { requireStudent } from "@/lib/student";
import type { Box } from "@/lib/types";
import { pagesLabel } from "@/lib/pages";

type Props = { params: Promise<{ subject: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const student = await requireStudent();
  return { title: findSubject(student.classLevel, (await params).subject)?.name };
}

/** The place in the real book where a lesson starts, one column wide. */
function BookCrop({ src, box }: { src: string; box: Box }) {
  const b = boxStyle(box), pc = (s: string) => parseFloat(s) / 100;
  const w = 0.5, h = (w * PAGE_RATIO * 10) / 16; // the crop is 16:10
  const left = Math.min(Math.max(pc(b.left) - 0.015, 0), 1 - w), top = Math.min(Math.max(pc(b.top) - 0.006, 0), 1 - h);
  // eslint-disable-next-line @next/next/no-img-element
  return <span className="crop"><img src={src} alt="" loading="lazy" style={{ width: `${100 / w}%`, left: `${(-left / w) * 100}%`, top: `${(-top / h) * 100}%` }} /></span>;
}
function Mark({ name, done, count }: { name: string; done: boolean; count?: string }) {
  return <span className={`mark ${done ? "yes" : ""}`}>{done && !count && <Icon name="check" size={18} />}<small>{name}</small>{count ?? (done ? "Done" : "–")}</span>;
}

export default async function SubjectPage({ params }: Props) {
  const student = await requireStudent();
  const subject = findSubject(student.classLevel, (await params).subject);
  if (!subject?.chapters.length) notFound();
  const progress = await studentProgress(student.id);
  const ready = subject.chapters.flatMap((c) => { const u = outlineFor(c); return u ? [{ c, d: unitSummary(subject.id, u, progress) }] : []; });
  const now = ready.find(({ d }) => d.contents.some((l) => l.state !== "done") || d.exercise.done < d.exercise.total) ?? ready[0];
  const next = now?.d.contents.find((l) => l.state !== "done");
  const fresh = now?.d.contents.every((l) => l.state === "new");
  return (
    <div className="book-shell">
      <TopBar student={student}>
        <Link href="/books" className="crumb"><Icon name="back" size={18} />Back</Link>
        <div className="book-title"><h1>{subject.name}</h1><p>{subject.book && `${subject.book}, `}{subject.chapters.length} units</p></div>
        {now && (
          <div className="book-next">
            <p>{fresh ? "First lesson" : "Next"}<b>{next?.title ?? "Chapter exercise"}</b></p>
            <Link className="btn small" href={next?.href ?? now.d.exercise.href}>{fresh ? "Start learning" : "Continue"}</Link>
          </div>
        )}
      </TopBar>
      <main className="page book-page">
        <div className="panel units">
          <div className="unit-row unit-cols" aria-hidden="true"><span>Unit</span><span>Name</span><span>Pages</span><span>Lessons done</span><span>Exercise done</span><span>Status</span><span /></div>
          {subject.chapters.map((c) => {
            const d = ready.find((r) => r.c === c)?.d;
            const done = d?.contents.filter((l) => l.state === "done").length ?? 0;
            const status = !d ? "Coming soon" : done === d.contents.length && d.exercise.done === d.exercise.total ? "Done" : d.exercise.done || d.contents.some((l) => l.state !== "new") ? "In progress" : "Not started";
            return (
              <details key={c.number} name="unit" className={`unit ${d ? "" : "later"}`} open={c === now?.c}>
                <summary className="unit-row">
                  <span className="unit-n">{c.number}</span><h2>{c.title}</h2><span className="unit-pages"><small>Pages </small>{c.pages}</span>
                  <span className="unit-num">{d && <>{done} of {d.contents.length}<small> lessons</small></>}</span><span className="unit-num">{d && <>{d.exercise.done} of {d.exercise.total}<small> questions</small></>}</span>
                  <span className={`unit-status ${status === "Done" ? "yes" : status === "In progress" ? "on" : ""}`}>{status}</span><Icon name="down" />
                </summary>
                {d ? (
                  <div className="unit-body">
                    <div>
                      <div className="lesson-row lesson-cols" aria-hidden="true"><span>Lesson</span><span /><span>Concept</span><span>Visual guide</span><span>Assessment</span><span /></div>
                      <ol className="lessons">
                        {d.contents.map((l, i) => (
                          <li key={l.id} className={`lesson-row ${l.id === next?.id ? "now" : ""}`}>
                            <BookCrop src={`${d.pageBase}/${l.start.page}.webp`} box={l.start.box} />
                            <div><h3><Link href={l.href}>{i + 1}. {l.title}</Link></h3><p>{pagesLabel(l.pages)}</p></div>
                            <div className="lesson-marks">
                              <Mark name="Concept" done={l.learn} /><Mark name="Visual guide" done={l.another} />
                              <Mark name="Assessment" done={l.practice.done === l.practice.total} count={`${l.practice.done} of ${l.practice.total}`} />
                            </div>
                            <Icon name="next" />
                          </li>
                        ))}
                      </ol>
                    </div>
                    <div className="exercise-panel">
                      <h3>Chapter exercise</h3>
                      <p>{d.exercise.done} of {d.exercise.total} questions done. Do this after the lessons.</p>
                      <ul>
                        {d.sections.map((g) => <li key={g.id} className={g.done === g.total ? "full" : ""}><span>{g.title}</span><span>{g.done} of {g.total}</span></li>)}
                      </ul>
                      <Link className="btn line" href={d.exercise.href}>{d.exercise.done ? "Continue the exercise" : "Open the exercise"}</Link>
                    </div>
                  </div>
                ) : (
                  <div className="unit-later">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`/books/class-${student.classLevel}/${subject.id}/chapters/${c.number}.webp`} width={682} height={1012} alt={`First page of ${c.title} in the book`} loading="lazy" />
                    <div><p>The lessons for this unit are coming soon. Your book covers these topics:</p>
                      <ul>{c.topics?.map(([t, page]) => <li key={t}><span>{t}</span><span>Page {page}</span></li>)}</ul></div>
                  </div>
                )}
              </details>
            );
          })}
        </div>
      </main>
    </div>
  );
}
