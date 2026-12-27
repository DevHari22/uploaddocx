import type { AnswerValue, Feedback, PublicQuestion, Question } from "./types";

const norm = (s: string) =>
  s.toLowerCase().normalize("NFKC").replace(/[‘’'"“”.,!?]/g, "").replace(/^(the|a|an)\s+/, "").replace(/\s+/g, " ").trim();

/** Same order every time for a question, so a reload does not move the options. */
function shuffled<T>(items: T[], seed: string): T[] {
  let h = 2166136261;
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    h = Math.imul(h ^ (h >>> 15), 2246822507) ^ i;
    const j = (h >>> 0) % (i + 1);
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export function toPublic(q: Question, shuffle: boolean): PublicQuestion {
  switch (q.type) {
    case "choice": {
      const options = q.options.map((label, value) => ({ value, label }));
      return { id: q.id, type: q.type, prompt: q.prompt, image: q.image, options: shuffle ? shuffled(options, q.id) : options };
    }
    case "number": return { id: q.id, type: q.type, prompt: q.prompt, unit: q.unit };
    case "blank": return { id: q.id, type: q.type, prompt: q.prompt };
    case "match": return { id: q.id, type: q.type, prompt: q.prompt, left: q.left, right: q.right };
    case "written": return { id: q.id, type: q.type, prompt: q.prompt, long: !!q.long };
  }
}

/** Returns null when the answer has the wrong shape for the question. */
export function isRight(q: Question, a: AnswerValue): boolean | null {
  switch (q.type) {
    case "choice":
      return typeof a === "number" && Number.isInteger(a) && a >= 0 && a < q.options.length ? a === q.answer : null;
    case "number":
      return typeof a === "number" && Number.isFinite(a) ? Math.abs(a - q.answer) <= (q.tolerance ?? 0) + 1e-9 : null;
    case "blank": {
      if (typeof a !== "string" || !a.trim()) return null;
      const given = norm(a);
      return q.accept.some((x) => (q.contains ? given.includes(norm(x)) : given === norm(x)));
    }
    case "match":
      return Array.isArray(a) && a.length === q.left.length ? a.every((v, i) => v === q.answer[i]) : null;
    case "written":
      return typeof a === "string" && a.trim() ? true : null;
  }
}

/** A two-option question gets one try: a second try would only be the other option. */
export const maxTries = (q: Question) => (q.type === "written" || (q.type === "choice" && q.options.length === 2) ? 1 : 2);

function correctText(q: Question): string | undefined {
  switch (q.type) {
    case "choice": return q.options[q.answer];
    case "number": return `${q.answer} ${q.unit}`.trim();
    case "blank": return q.show;
    case "match": return q.left.map((l, i) => `${l} → ${q.right[q.answer[i]]}`).join("; ");
    case "written": return undefined;
  }
}

export function feedback(q: Question, status: Feedback["status"], answer: AnswerValue): Feedback {
  if (status === "open") {
    let message = q.hint ?? "Not yet. Look at the lesson once more, then try again.";
    if (q.type === "match" && Array.isArray(answer)) {
      message = `${answer.filter((v, i) => v === q.answer[i]).length} of ${q.left.length} are matched correctly. Check the others and try again.`;
    }
    return { status, answer, message };
  }
  return { status, answer, message: q.explain, correct: status === "shown" ? correctText(q) : undefined, bookNote: q.bookNote };
}
