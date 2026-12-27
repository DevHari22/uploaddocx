"use client";
import { useState } from "react";
import type { Day } from "@/lib/dashboard";
import { duration, minutes } from "@/lib/duration";

const name = (date: string, weekday: "short" | "long") => new Date(`${date}T00:00:00Z`).toLocaleDateString("en-IN", { weekday, timeZone: "UTC" });
const plural = (n: number, one: string) => `${n} ${one}${n === 1 ? "" : "s"}`;
const VIEWS = { time: ["Time", "Minutes each day in the last 7 days, counted while you use a lesson"], work: ["Work", "Answers, lesson steps and doubts in the last 7 days, counted together"] } as const;

/** One column for each of the last 7 days. Pointing at a day, or moving to it with Tab, shows everything done that day. */
export function WeekChart({ week }: { week: Day[] }) {
  const [view, setView] = useState<keyof typeof VIEWS>("time");
  const size = (d: Day) => (view === "time" ? d.ms : d.total);
  const active = week.filter((d) => size(d) > 0).length;
  const max = Math.max(...week.map(size), 1);
  return (
    <>
      <div className="panel-head">
        <h2 id="activity">Study activity</h2><p>{active ? `${active} of 7 days` : "No work yet"}</p>
        <div className="week-views" role="group" aria-label="Show in the chart">{(["time", "work"] as const).map((v) => <button key={v} type="button" aria-pressed={view === v} onClick={() => setView(v)}>{VIEWS[v][0]}</button>)}</div>
      </div>
      <ul className="week">
        {week.map((d, i) => {
          const parts = [`${duration(d.ms)} of study`, plural(d.answers, "answer"), plural(d.steps, "lesson step"), plural(d.asked, "doubt")];
          return (
            <li key={d.date} tabIndex={0} aria-label={`${name(d.date, "long")}: ${parts.join(", ")}`}>
              <div className="week-plot" aria-hidden="true">{size(d) > 0 && <b>{view === "work" ? d.total : minutes(d.ms) || "<1"}</b>}<i style={{ height: `${(size(d) / max) * 100}%` }} /></div>
              <span aria-hidden="true">{i === 6 ? "Today" : name(d.date, "short")}</span>
              <div className="week-tip" aria-hidden="true"><b>{name(d.date, "long")}</b>{parts.map((p) => <span key={p}>{p}</span>)}</div>
            </li>
          );
        })}
      </ul>
      <p className="week-note">{VIEWS[view][1]}</p>
    </>
  );
}
