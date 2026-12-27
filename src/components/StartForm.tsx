"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { post } from "@/lib/post";

const ALL = [6, 7, 8, 9, 10];

export function StartForm({ classes }: { classes: number[] }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [level, setLevel] = useState(classes[0]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  return (
    <form className="start-form" onSubmit={async (e) => {
      e.preventDefault(); setBusy(true); setError("");
      try { await post("/api/student", { name, classLevel: level }); router.push("/books"); router.refresh(); }
      catch (x) { setError((x as Error).message); setBusy(false); }
    }}>
      <label htmlFor="name">Your name</label>
      <input id="name" value={name} onChange={(e) => setName(e.target.value)} maxLength={40} required autoComplete="given-name" />
      <fieldset>
        <legend>Your class</legend>
        <div className="classes">
          {ALL.map((c) => (
            <label key={c} className={classes.includes(c) ? "" : "off"}>
              <input type="radio" name="class" checked={level === c} disabled={!classes.includes(c)} onChange={() => setLevel(c)} />
              <span>{c}</span>
            </label>
          ))}
        </div>
        <p className="quiet">Class 8 is ready. Other classes are not added yet.</p>
      </fieldset>
      <button className="btn" disabled={busy}>{busy ? "Opening…" : "Open my books"}</button>
      <p role="alert" className="err">{error}</p>
    </form>
  );
}
