/** Position on the full PDF page, in percent: left, top, width, height. */
export type Box = [number, number, number, number];

type QuestionBase = { id: string; prompt: string; explain: string; hint?: string; /** Shown after the answer when the book has a mistake or is unclear. */ bookNote?: string };
export type ChoiceQuestion = QuestionBase & { type: "choice"; options: string[]; answer: number; image?: { page: number; box: Box; alt: string } };
export type NumberQuestion = QuestionBase & { type: "number"; answer: number; tolerance?: number; unit: string };
export type BlankQuestion = QuestionBase & { type: "blank"; accept: string[]; /** Accept a longer answer that includes an accepted phrase. */ contains?: boolean; show: string };
export type MatchQuestion = QuestionBase & { type: "match"; left: string[]; right: string[]; answer: number[] };
/** The student writes an answer, then compares it with a model answer. */
export type WrittenQuestion = QuestionBase & { type: "written"; long?: boolean };
export type Question = ChoiceQuestion | NumberQuestion | BlankQuestion | MatchQuestion | WrittenQuestion;

export type LearnPart = { page: number; box: Box; title: string; en: string[]; ta: string[]; bookNote?: string };
/** One picture of the story in "Visual guide". */
export type Scene = { title: { en: string; ta: string }; en: string; ta: string };
/** Addresses of the recorded voice, for the languages that have one. */
export type Voice = { en?: string; ta?: string };
export type Lesson = {
  id: string; title: string; pages: string; minutes: number;
  learn: LearnPart[];
  another: { scenes: Scene[]; activity: { /** A name in the unit's kit (src/units). */ type: string; title: string; prompt: string } };
  practice: Question[];
};
export type ExerciseSection = { id: string; title: string; instruction: string; questions: Question[] };
export type Chapter = { id: string; number: number; title: string; pageBase: string; lessons: Lesson[]; exercise: ExerciseSection[];
  /** Text of each book page, for the AI tutor. Made by scripts/render-pages.py. */
  pageText: Record<string, string>;
  /** Where each exercise question is printed: book page and box. */
  spots: Record<string, Spot> };
export type Spot = [page: number, box: Box];

/** One step in the tutor panel. The book shows its page and highlights its box. */
export type Item = { key: string; page?: number; box?: Box; voice?: Voice } & (
  | { k: "learn"; part: LearnPart; /** This part is number n of the parts on its page. */ n: number; of: number }
  | { k: "scene"; scene: Scene; n: number }
  | { k: "activity"; activity: Lesson["another"]["activity"] }
  | { k: "question"; q: PublicQuestion }
);
export type Group = { id: string; label: string; title?: string; note?: string; items: Item[] };
export type ChatMessage = { id: number; at: string; role: "student" | "tutor"; text: string; /** The passage of the book the student had selected. */ quote?: string };
export const ASK_KINDS = ["ask", "explain", "simpler", "example", "quiz", "clue", "mistake", "review"] as const;
export type AskKind = (typeof ASK_KINDS)[number];

/** What the browser gets: no answers. */
export type PublicQuestion =
  | { id: string; type: "choice"; prompt: string; options: { value: number; label: string }[]; image?: ChoiceQuestion["image"] }
  | { id: string; type: "number"; prompt: string; unit: string }
  | { id: string; type: "blank"; prompt: string }
  | { id: string; type: "match"; prompt: string; left: string[]; right: string[] }
  | { id: string; type: "written"; prompt: string; long: boolean };

export type AnswerValue = number | string | number[];
export type Feedback = {
  /** open: may try again. right / shown: finished. */
  status: "open" | "right" | "shown";
  answer: AnswerValue;
  message: string;
  correct?: string;
  bookNote?: string;
};
