"use client";
import { useState } from "react";
import { roundOff } from "@/lib/rounding";
import { fmt, Slider } from "./parts";

function UnitMix() {
  const [n, setN] = useState(10);
  const w = (m: number) => `${(m / 30) * 100}%`;
  return <>
    <Slider label="The number both teams say" value={n} show={String(n)} min={1} max={30} onChange={setN} />
    <div className="bars">
      <span>{n} feet</span><i style={{ width: w(n * 0.3048), background: "var(--chalk-blue)" }} /><b>{fmt(n * 0.3048, 2)} m</b>
      <span>{n} metres</span><i style={{ width: w(n), background: "var(--marker)" }} /><b>{n} m</b>
    </div>
    <p className="say">Same number, but the second length is about 3.3 times longer. That is why the unit must always be written.</p>
  </>;
}

function Thermometer() {
  const [c, setC] = useState(25);
  const f = c * 1.8 + 32;
  const say = c === 0 ? "Pure ice melts here: the lower fixed point." : c === 100 ? "Water boils here: the upper fixed point." : c === 37 ? "This is normal body temperature." : c === 38 ? "A body this warm has a mild fever." : c > 45 ? "Much hotter than any living person." : "Keep moving. Look for 0, 37 and 100 on the Celsius scale.";
  return <>
    <Slider label="Temperature" value={c} show={`${c}°C`} min={0} max={100} onChange={setC} />
    <div className="tubes">
      {[["Celsius", `${c}°C`, "100°C", "0°C"], ["Fahrenheit", `${fmt(f)}°F`, "212°F", "32°F"], ["Kelvin", `${c + 273} K`, "373 K", "273 K"]].map(([name, v, hi, lo]) => (
        <div key={name}><small>{hi}</small><div className="tube"><i style={{ height: `${c}%` }} /></div><small>{lo}</small><b>{v}</b><span>{name}</span></div>
      ))}
    </div>
    <p className="say" aria-live="polite">{say}</p>
  </>;
}

function Current() {
  const [q, setQ] = useState(10);
  const [t, setT] = useState(5);
  const i = q / t;
  const angle = -60 + Math.min(i, 20) * 6;
  return <>
    <Slider label="Charge (Q)" value={q} show={`${q} C`} min={1} max={20} onChange={setQ} />
    <Slider label="Time (t)" value={t} show={`${t} s`} min={1} max={10} onChange={setT} />
    <svg viewBox="0 0 360 150" role="img" aria-label={`Ammeter shows ${fmt(i, 2)} ampere`} className="draw">
      <path d="M90 75H40V125H320V75H270" fill="none" stroke="currentColor" strokeWidth="3" />
      <path d="M165 113v24M175 118v14M185 113v24M195 118v14" stroke="currentColor" strokeWidth="3" />
      <path d="M165 125h30" stroke="var(--paper)" strokeWidth="5" />
      <path d="M165 113v24M175 118v14M185 113v24M195 118v14" stroke="currentColor" strokeWidth="3" />
      <path d="M90 85a50 50 0 0 1 100 0z" fill="var(--white)" stroke="currentColor" strokeWidth="3" />
      <line x1="140" y1="83" x2="140" y2="44" stroke="var(--red)" strokeWidth="3" transform={`rotate(${angle} 140 83)`} />
      <path d="M190 75h52" stroke="currentColor" strokeWidth="3" />
      <circle cx="256" cy="75" r={18 + Math.min(i, 20)} fill="var(--marker)" opacity={Math.min(0.12 + i / 14, 0.9)} />
      <circle cx="256" cy="75" r="14" fill="none" stroke="currentColor" strokeWidth="3" />
      <path d="M246 65l20 20M266 65l-20 20" stroke="currentColor" strokeWidth="2" />
    </svg>
    <p className="sum">I = Q ÷ t = {q} ÷ {t} = <b>{fmt(i, 2)} A</b></p>
    <p className="say">In this model, {fmt(i, 2)} coulomb passes every second. More charge or less time makes the lamp brighter.</p>
  </>;
}

function Moles() {
  const [n, setN] = useState(1);
  return <>
    <Slider label="How many groups?" value={n} show={String(n)} min={1} max={5} step={0.5} onChange={setN} />
    <div className="pair">
      <div><span>{n} dozen</span><b>{n * 12}</b><small>{n} × 12 things</small></div>
      <div><span>{n} mol</span><b>{fmt(n * 6.023, 4)} × 10²³</b><small>{n} × 6.023 × 10²³ particles</small></div>
    </div>
    <p className="say">The rule is the same for both: number of groups × size of one group. One mole written in full is 602,300,000,000,000,000,000,000.</p>
  </>;
}

function Angle() {
  const [deg, setDeg] = useState(90);
  const rad = (deg * Math.PI) / 180;
  const R = 80, x = 110 + R * Math.cos(rad), y = 110 - R * Math.sin(rad);
  const g = (a: number, b: number): number => (b ? g(b, a % b) : a);
  const d = g(deg, 180), top = deg / d, bottom = 180 / d;
  const pi = `${top === 1 ? "" : top}π${bottom === 1 ? "" : `/${bottom}`}`;
  const arc = rad * R, close = deg === 57;
  return <>
    <Slider label="Angle" value={deg} show={`${deg}°`} min={1} max={180} onChange={setDeg} />
    <svg viewBox="0 0 330 200" role="img" aria-label={`Angle of ${deg} degrees`} className="draw">
      <circle cx="110" cy="110" r={R} fill="none" stroke="currentColor" opacity=".25" strokeWidth="2" />
      <path d={`M${110 + R} 110H110L${x} ${y}`} fill="none" stroke="var(--chalk-blue)" strokeWidth="4" strokeLinejoin="round" />
      <path d={`M${110 + R} 110A${R} ${R} 0 0 0 ${x} ${y}`} fill="none" stroke="var(--red)" strokeWidth="5" />
      <text x="215" y="58">radius</text><path d={`M215 68h${R * 0.4}`} stroke="var(--chalk-blue)" strokeWidth="5" />
      <text x="215" y="103">arc</text><path d={`M215 113h${arc * 0.4}`} stroke="var(--red)" strokeWidth="5" />
    </svg>
    <p className="sum">{deg}° = <b>{pi} radian</b> ≈ {rad.toFixed(2)} rad</p>
    <p className="say" aria-live="polite">{close ? "The arc is now as long as the radius. This is one radian." : deg < 57 ? "The arc is shorter than the radius. Open the angle more." : "The arc is longer than the radius. Close the angle a little."}</p>
  </>;
}

function Face({ minutes, label }: { minutes: number; label: string }) {
  const h = Math.floor(minutes / 60) % 24, m = minutes % 60;
  const time = `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h < 12 ? "a.m." : "p.m."}`;
  return <div><svg viewBox="0 0 100 100" aria-hidden="true">
    <circle cx="50" cy="50" r="46" fill="var(--white)" stroke="currentColor" strokeWidth="3" />
    {Array.from({ length: 12 }, (_, i) => <line key={i} x1="50" y1="9" x2="50" y2={i % 3 ? 13 : 17} stroke="currentColor" strokeWidth="2.5" transform={`rotate(${i * 30} 50 50)`} />)}
    <line x1="50" y1="50" x2="50" y2="28" stroke="currentColor" strokeWidth="5" strokeLinecap="round" transform={`rotate(${minutes / 2} 50 50)`} />
    <line x1="50" y1="50" x2="50" y2="17" stroke="var(--red)" strokeWidth="3" strokeLinecap="round" transform={`rotate(${m * 6} 50 50)`} />
  </svg><b>{time}</b><span>{label}</span></div>;
}
function TimeZone() {
  const [t, setT] = useState(600);
  const ist = t + 330;
  return <>
    <Slider label="Time in Greenwich" value={t} show={`${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`} min={0} max={1410} step={30} onChange={setT} />
    <div className="clocks"><Face minutes={t} label="Greenwich, London (GMT)" /><Face minutes={ist % 1440} label={ist >= 1440 ? "Chennai (IST), next day" : "Chennai (IST)"} /></div>
    <p className="say">Chennai is always 5 hours 30 minutes ahead of GMT.</p>
  </>;
}

type Dart = [number, number];
const DARTS: Record<string, Dart[]> = {
  "Both": [[98, 97], [104, 101], [100, 106], [95, 102], [102, 95]],
  "Precise only": [[150, 142], [156, 147], [151, 151], [146, 146], [155, 139]],
  "Neither": [[42, 60], [158, 70], [125, 165], [55, 140], [120, 32]],
};
function Darts() {
  const [darts, setDarts] = useState<Dart[]>([]);
  const n = darts.length;
  const mean = darts.reduce(([a, b], [x, y]) => [a + x / n, b + y / n], [0, 0]);
  const off = darts.reduce((s, [x, y]) => s + Math.hypot(x - 100, y - 100), 0) / n;
  const spread = darts.reduce((s, [x, y]) => s + Math.hypot(x - mean[0], y - mean[1]), 0) / n;
  const accurate = off < 24, precise = spread < 17;
  const say = n < 5 ? `${5 - n} more dart${n === 4 ? "" : "s"} to place.`
    : accurate && precise ? "Accurate and precise: close to the centre and close together."
    : precise ? "Precise but not accurate: close together, but away from the centre."
    : accurate ? "Quite accurate, but not very precise: near the centre, but not close together."
    : "Neither accurate nor precise: the darts are spread out and away from the centre.";
  return <>
    <svg viewBox="0 0 200 200" className="board" role="img" aria-label={`Dartboard with ${n} darts. ${say}`} onClick={(e) => {
      const r = e.currentTarget.getBoundingClientRect();
      const d: Dart = [((e.clientX - r.left) / r.width) * 200, ((e.clientY - r.top) / r.height) * 200];
      setDarts((o) => (o.length >= 5 ? o : [...o, d]));
    }}>
      {[92, 74, 56, 38, 20].map((r, i) => <circle key={r} cx="100" cy="100" r={r} fill={i % 2 ? "var(--white)" : "var(--red)"} />)}
      {darts.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="5.5" fill="var(--chalk-blue)" stroke="var(--white)" strokeWidth="2" />)}
    </svg>
    <div className="tools"><span className="quiet">Examples:</span>{Object.entries(DARTS).map(([k, d]) => <button type="button" key={k} className="btn line small" onClick={() => setDarts(d)}>{k}</button>)}<button type="button" className="btn line small" onClick={() => setDarts([])}>Clear</button></div>
    <p className="say" aria-live="polite">{say}</p>
  </>;
}

function Rounding() {
  const [v, setV] = useState("1.864");
  const [p, setP] = useState(2);
  const r = roundOff(v, p);
  return <>
    <div className="fields">
      <label>Number<input inputMode="decimal" value={v} maxLength={16} onChange={(e) => setV(e.target.value)} /></label>
      <label>Decimal places<select value={p} onChange={(e) => setP(Number(e.target.value))}>{[0, 1, 2, 3].map((n) => <option key={n}>{n}</option>)}</select></label>
    </div>
    {r ? <ol className="work" aria-live="polite">
      <li>Keep <b>{r.kept}</b>. The last digit to keep is <b>{r.keptDigit}</b>.</li>
      <li>The next digit is <b>{r.nextDigit}</b>. It is {r.up ? "5 or more" : "less than 5"}.</li>
      <li>So {r.up ? "increase the last digit by one" : "keep the last digit the same"}. The answer is <b className="big">{r.result}</b></li>
    </ol> : <p className="say">Type a number, like 1.864.</p>}
  </>;
}

export const MEASUREMENT = { "unit-mix": UnitMix, thermometer: Thermometer, current: Current, moles: Moles, angle: Angle, "time-zone": TimeZone, darts: Darts, rounding: Rounding };
