import "server-only";
import recorded from "@/content/voice.json";
import { chatMessages } from "./chat";
import { findChapter, findSubject, outlineFor } from "./catalog";
import { toPublic } from "./grade";
import { tutorReady } from "./openai";
import { voiceReady } from "./sarvam";
import { outlineOf } from "./outline";
import { chapterProgress, unitSummary } from "./progress";
import type { Student } from "./student";
import type { Group, Voice } from "./types";
import { voiceId } from "./voiceId";

const have = new Set<string>(recorded);
function voice(en: string, ta: string): Voice {
  const url = (lang: "en" | "ta", text: string) => { const id = voiceId(lang, text); return have.has(id) ? `/voice/${id}.mp3` : undefined; };
  return { en: url("en", en), ta: url("ta", ta) };
}

/** Everything the reader screen needs for one lesson, or for the chapter exercise when lessonId is missing. */
export async function readerData(student: Student, subjectId: string, chapterId: string, lessonId?: string) {
  const subject = findSubject(student.classLevel, subjectId);
  const chapter = await findChapter(student.classLevel, subjectId, chapterId);
  const index = chapter?.lessons.findIndex((l) => l.id === lessonId) ?? -1;
  if (!subject || !chapter || (lessonId && index < 0)) return null;
  const lesson = lessonId ? chapter.lessons[index] : undefined;
  const place = lesson?.id ?? `${chapter.id}/exercise`;
  const [progress, messages] = await Promise.all([chapterProgress(student.id, chapter), chatMessages(student.id, place)]);
  const base = `/books/${subject.id}/${chapter.id}`;

  // Every explained part of every page, in book order, also when a page is shared by two lessons.
  const all = chapter.lessons.flatMap((l) => l.learn.map((part, i) => ({ part, i, lesson: l })));
  const onPage = (n: number) => all.filter((x) => x.part.page === n);
  const pins = all.map((x) => ({ page: x.part.page, n: onPage(x.part.page).indexOf(x) + 1, title: x.part.title, box: x.part.box, key: `learn-${x.i}`, lesson: x.lesson.title, href: x.lesson.id === lessonId ? undefined : `${base}/${x.lesson.id}?part=${x.i + 1}` }));
  // Where a page of the book is explained, for turning to a page that is not part of this lesson.
  const pageHref: Record<number, string> = {};
  const pageNumbers = Object.keys(chapter.pageText).map(Number);
  for (const n of pageNumbers) {
    const x = onPage(n)[0];
    if (x) pageHref[n] = `${base}/${x.lesson.id}?part=${x.i + 1}`;
    else if (Object.values(chapter.spots).some((s) => s[0] === n)) pageHref[n] = `${base}/exercise?page=${n}`;
  }

  const groups: Group[] = lesson
    ? [
        { id: "learn", label: "Concept", items: lesson.learn.map((part, i) => ({ key: `learn-${i}`, k: "learn", part, voice: voice(part.en.join(" "), part.ta.join(" ")), page: part.page, box: part.box, of: onPage(part.page).length, n: onPage(part.page).findIndex((x) => x.part === part) + 1 })) },
        {
          id: "another", label: "Visual guide",
          items: [...lesson.another.scenes.map((scene, n) => ({ key: `scene-${n}`, k: "scene" as const, scene, n, voice: voice(scene.en, scene.ta) })), { key: "activity", k: "activity", activity: lesson.another.activity }],
        },
        { id: "practice", label: "Assessment", items: lesson.practice.map((q) => ({ key: q.id, k: "question", q: toPublic(q, true) })) },
      ]
    : chapter.exercise.map((s) => ({
        id: s.id, label: s.id, title: s.title, note: s.instruction,
        items: s.questions.map((q) => ({ key: q.id, k: "question", q: toPublic(q, false), page: chapter.spots[q.id]?.[0], box: chapter.spots[q.id]?.[1] })),
      }));

  const finished = new Set(Object.keys(progress.feedback).filter((id) => progress.feedback[id].status !== "open"));
  const { contents, exercise, firstPage } = unitSummary(subject.id, outlineOf(chapter), { finished, steps: progress.steps });
  const after = subject.chapters.find((c) => c.number > chapter.number && c.unit); // the next unit that is ready
  const next = lesson ? chapter.lessons[index + 1] : undefined;
  return {
    place, groups, pageHref, pins: lesson ? pins : [], messages, contents, tutorReady: tutorReady(), voiceReady: voiceReady(),
    kind: lesson ? "lesson" as const : "exercise" as const,
    title: lesson?.title ?? "Chapter exercise",
    chapter: { id: chapter.id, number: chapter.number, title: chapter.title }, subject: { id: subject.id, name: subject.name },
    pageBase: chapter.pageBase, pageRange: [Math.min(...pageNumbers), Math.max(...pageNumbers)] as [first: number, last: number],
    firstPage: lesson?.learn[0].page ?? firstPage,
    saved: progress.feedback, steps: lesson ? (["learn", "another"] as const).filter((s) => progress.steps.has(`${lesson.id}:${s}`)) : [],
    exercise,
    next: lesson ? (next ? { href: `${base}/${next.id}`, label: `Next lesson: ${next.title}` } : { href: `${base}/exercise`, label: "Start the chapter exercise" }) : after ? { href: `/books/${subject.id}/${after.unit}/${outlineFor(after)!.lessons[0].id}`, label: `Start Unit ${after.number}: ${after.title}` } : { href: `/books/${subject.id}`, label: "Back to the book" },
  };
}
export type ReaderData = NonNullable<Awaited<ReturnType<typeof readerData>>>;
