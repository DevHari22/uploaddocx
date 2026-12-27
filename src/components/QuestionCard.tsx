"use client";
import { type ReactNode, useId, useState } from "react";
import { boxStyle, PAGE_RATIO } from "@/lib/crop";
import { post } from "@/lib/post";
import { MatchBoard } from "./MatchBoard";
import type { AnswerValue, Feedback, PublicQuestion } from "@/lib/types";

/** Answers the student has started but not checked. They are kept while another page of the book is open. */
const unfinished = new Map<string, AnswerValue | null>();
export const forgetUnfinished = () => unfinished.clear();

type Props = { q: PublicQuestion; pageBase: string; saved?: Feedback; onDone: (id: string, f: Feedback) => void; label?: string; /** Shown under the result, such as a button for the tutor. */ help?: ReactNode };

export function QuestionCard({ q, pageBase, saved, onDone, label, help }: Props) {
  const id = useId();
  const [value, setValue] = useState<AnswerValue | null>(saved && saved.status !== "open" ? saved.answer : unfinished.get(q.id) ?? saved?.answer ?? null);
  const [fb, setFb] = useState<Feedback | undefined>(saved);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const locked = !!fb && fb.status !== "open";
  const change = (v: AnswerValue | null) => { if (!locked) { unfinished.set(q.id, v); setValue(v); } };

  const ready = q.type === "match" ? Array.isArray(value) && q.left.every((_, i) => value[i] >= 0)
    : q.type === "number" ? value !== null && String(value).trim() !== "" && Number.isFinite(Number(value))
    : typeof value === "string" ? value.trim() !== "" : value !== null;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!ready || busy || locked) return;
    setBusy(true); setError("");
    try {
      const f = await post<Feedback>("/api/answer", { questionId: q.id, answer: q.type === "number" ? Number(value) : value });
      setFb(f);
      unfinished.delete(q.id);
      if (f.status !== "open") setValue(f.answer);
      onDone(q.id, f);
    } catch (x) { setError((x as Error).message); }
    setBusy(false);
  }

  return (
    <form className={`q ${fb?.status ?? ""}`} onSubmit={submit} noValidate>
      {label && <span className="quiet">{label}</span>}
      <p className="q-prompt" id={id}>{q.prompt}</p>

      {q.type === "choice" && q.image && <Cutout pageBase={pageBase} image={q.image} />}
      {q.type === "choice" && (
        <div role="radiogroup" aria-labelledby={id} className={q.options.length === 2 || q.image ? "opts short" : "opts"}>
          {q.options.map((o) => (
            <label key={o.value} className={value === o.value ? "on" : ""}>
              <input type="radio" name={q.id} checked={value === o.value} disabled={locked} onChange={() => change(o.value)} /><span>{o.label}</span>
            </label>
          ))}
        </div>
      )}
      {q.type === "number" && (
        <div className="num"><input aria-labelledby={id} inputMode="decimal" autoComplete="off" value={value === null ? "" : String(value)} readOnly={locked} onChange={(e) => change(e.target.value.replace(/,/g, ""))} /><span>{q.unit}</span></div>
      )}
      {q.type === "blank" && <input className="blank" aria-labelledby={id} autoComplete="off" value={typeof value === "string" ? value : ""} readOnly={locked} onChange={(e) => change(e.target.value)} />}
      {q.type === "written" && <textarea aria-labelledby={id} rows={q.long ? 6 : 3} maxLength={4000} placeholder="Write your answer here" value={typeof value === "string" ? value : ""} readOnly={locked} onChange={(e) => change(e.target.value)} />}
      {q.type === "match" && (
        <MatchBoard left={q.left} right={q.right} value={Array.isArray(value) ? value : null} onChange={change} labelledBy={id} result={locked ? (fb!.status === "right" ? "right" : "shown") : undefined} />
      )}

      {!locked && <button className="btn small" disabled={!ready || busy}>{busy ? "Checking…" : q.type === "written" ? "Compare with the model answer" : fb ? "Check again" : "Check"}</button>}
      <div aria-live="polite">
        {error && <p className="err">{error}</p>}
        {fb && (
          <div className={`fb ${q.type === "written" ? "model" : fb.status}`}>
            <b>{q.type === "written" ? "Model answer" : fb.status === "right" ? "Correct" : fb.status === "open" ? "Not yet. Here is a hint:" : "The answer is:"}</b>
            {fb.correct && <p className="fb-answer">{fb.correct}</p>}
            <p>{fb.message}</p>
            {fb.bookNote && <p className="book-note"><b>About your book:</b> {fb.bookNote}</p>}
            {help}
          </div>
        )}
      </div>
    </form>
  );
}

/** Shows only one part of a textbook page. */
function Cutout({ pageBase, image }: { pageBase: string; image: { page: number; box: [number, number, number, number]; alt: string } }) {
  const b = boxStyle(image.box);
  const [l, t, w, h] = [b.left, b.top, b.width, b.height].map((s) => parseFloat(s) / 100);
  const ratio = (w / h) * PAGE_RATIO;
  return (
    <div className="cutout" style={{ aspectRatio: ratio }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`${pageBase}/${image.page}.webp`} alt={image.alt} style={{ width: `${100 / w}%`, left: `${(-l / w) * 100}%`, top: `${(-t / h) * 100}%` }} />
    </div>
  );
}
