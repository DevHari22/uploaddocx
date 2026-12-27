import "server-only";
import outlines from "@/content/outline.json";
import { UNITS } from "@/content/units";
import type { Outline } from "./outline";
import { questionsOf } from "./progress";
import type { Chapter } from "./types";

export type ChapterEntry = { number: number; title: string; pages: string; /** Id in src/content/units.ts, when the lessons are ready. */ unit?: string; /** Main headings printed in the book with their pages, shown until the chapter is ready. */ topics?: [title: string, page: number][] };
export type Subject = { id: string; name: string; nameTa: string; book?: string; chapters: ChapterEntry[] };

/** Add a class, a subject or a finished chapter here. */
const CLASSES: Record<number, Subject[]> = {
  8: [
    { id: "tamil", name: "Tamil", nameTa: "தமிழ்", chapters: [] },
    { id: "english", name: "English", nameTa: "ஆங்கிலம்", chapters: [] },
    { id: "maths", name: "Maths", nameTa: "கணக்கு", chapters: [] },
    {
      id: "science", name: "Science", nameTa: "அறிவியல்", book: "Term 1",
      chapters: [
        { number: 1, title: "Measurement", pages: "1–15", unit: "measurement" },
        { number: 2, title: "Forces and Pressure", pages: "16–30", unit: "forces" },
        { number: 3, title: "Light", pages: "31–45", unit: "light" },
        { number: 4, title: "Matter", pages: "46–58", unit: "matter" },
        { number: 5, title: "Changes Around Us", pages: "59–70",
          topics: [["Chemical reactions based on physical contact", 60], ["Chemical reactions based on solution of reactants", 60], ["Chemical reaction based on electricity", 61], ["Chemical reactions based on heat", 61], ["Chemical reactions based on light", 62], ["Chemical reaction based on catalyst", 62], ["Effects of chemical reactions", 63]] },
        { number: 6, title: "Microorganisms", pages: "71–84",
          topics: [["Virus", 71], ["Bacteria", 72], ["Fungi", 73], ["Algae", 74], ["Protozoa", 75], ["Uses of microorganisms in medicine, agriculture, industry and daily life", 76], ["Harmful microorganisms", 78], ["Microbes in food process", 80], ["Relationship between man and microbes", 81], ["Prions", 81], ["Virions", 81]] },
        { number: 7, title: "Plant Kingdom", pages: "85–100",
          topics: [["Taxonomy", 85], ["Outline of Bentham and Hooker’s system of classification", 86], ["Binomial nomenclature", 86], ["Salient features of algae", 87], ["Fungi", 89], ["Bryophytes", 91], ["Pteridophytes", 92], ["Differences between bryophytes and pteridophytes", 93], ["Gymnosperms", 94], ["Angiosperms (closed seeded plants)", 94], ["Uses of medicinal plants", 95]] },
        { number: 8, title: "Organization of Life", pages: "101–115",
          topics: [["Organization of cells and tissues", 101], ["Homeostasis", 108], ["Diffusion", 109], ["Osmosis", 110], ["Osmoregulation", 110], ["Cellular respiration", 110], ["Metabolism", 111]] },
        { number: 9, title: "Introduction to the Information Age", pages: "116–121",
          topics: [["Generation of computers", 116], ["Parts of a computer", 117], ["Input unit", 117], ["Central processing unit (CPU)", 118], ["Output unit", 118], ["Classification of computer", 118], ["Personal computer and its types", 118], ["Hardware", 118], ["Software", 119]] },
      ],
    },
    { id: "social", name: "Social Science", nameTa: "சமூக அறிவியல்", chapters: [] },
  ],
};

export const OPEN_CLASSES = Object.keys(CLASSES).map(Number);
export const subjectsFor = (level: number) => CLASSES[level] ?? [];
export const findSubject = (level: number, id: string) => subjectsFor(level).find((s) => s.id === id);

const outline = new Map((outlines as unknown as Outline[]).map((u) => [u.id, u]));
const lessonUnit = new Map([...outline.values()].flatMap((u) => u.lessons.map((l) => [l.id, u] as const)));
const questionUnit = new Map([...outline.values()].flatMap((u) => [...u.lessons.map((l) => l.practice), ...u.exercise].flatMap((s) => s.ids).map((id) => [id, u.id] as const)));
/** The short list of a unit that is ready, for pages that show many units. */
export const outlineFor = (c: ChapterEntry) => (c.unit ? outline.get(c.unit) : undefined);

export async function findChapter(level: number, subject: string, id: string): Promise<Chapter | undefined> {
  return findSubject(level, subject)?.chapters.some((c) => c.unit === id) ? UNITS[id]() : undefined;
}
export async function findQuestion(id: string) {
  const unit = questionUnit.get(id);
  return unit ? questionsOf(await UNITS[unit]()).find((q) => q.id === id) : undefined;
}
export const findLessonById = (id: string) => lessonUnit.get(id)?.lessons.find((l) => l.id === id);
/** A place is where a chat belongs: a lesson id, or "<chapter>/exercise". */
export async function findPlace(place: string) {
  const unit = lessonUnit.get(place)?.id ?? (place.endsWith("/exercise") ? outline.get(place.slice(0, -9))?.id : undefined);
  if (!unit) return;
  const chapter = await UNITS[unit]();
  return { chapter, lesson: chapter.lessons.find((l) => l.id === place) };
}
/** Question ids for a lesson's practice, or for a chapter's exercise ("measurement/exercise"). */
export function questionIdsIn(scope: string): string[] | undefined {
  return findLessonById(scope)?.practice.ids ?? (scope.endsWith("/exercise") ? outline.get(scope.slice(0, -9))?.exercise.flatMap((s) => s.ids) : undefined);
}
