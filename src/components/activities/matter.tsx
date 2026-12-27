"use client";
import { useEffect, useState } from "react";
import { Pick, Slider } from "./parts";

const COLOUR: Record<string, [string, string]> = { H: ["#ffffff", "#141c38"], O: ["#e0503f", "#ffffff"], C: ["#2b3040", "#ffffff"], N: ["#3f63d8", "#ffffff"] };
const Atom = ({ x, y, k, r = 20 }: { x: number; y: number; k: string; r?: number }) => <g><circle cx={x} cy={y} r={r} fill={COLOUR[k][0]} stroke="#141c38" strokeWidth="2.5" /><text x={x} y={y + 5} textAnchor="middle" style={{ fill: COLOUR[k][1] }} fontWeight="700">{k}</text></g>;

const STEAM: [number, number][] = [[40, 40], [104, 92], [170, 34], [236, 78], [318, 40], [60, 150], [136, 164], [206, 128], [276, 160], [326, 112], [30, 98], [270, 30], [168, 84], [112, 30]];
/** Water between −20 and 120 °C. */
function HeatBox() {
  const [t, setT] = useState(-10);
  const [state, say] = t < 0 ? ["Ice, a solid", "The particles stand in rows. They only shake a little."] : t === 0 ? ["Ice and water together", "This is the melting point. The rows start to break."] : t < 100 ? ["Water, a liquid", "The particles are still close, but they slide past each other."] : t === 100 ? ["Water and steam together", "This is the boiling point. Particles jump out of the water."] : ["Steam, a gas", "The particles are far apart and fly in all directions. They fill the box."];
  const solid = t <= 0, gas = t >= 100, shake = Math.max(0, (t + 20) / 140);
  // Fixed places for each state, so moving the slider back gives the same picture.
  const at = (i: number): [number, number] => gas ? STEAM[i] : solid ? [104 + (i % 6) * 30, 172 - Math.floor(i / 6) * 28] : [50 + (i % 9) * 32 + ((i * 7) % 9), 172 - Math.floor(i / 9) * 30 - ((i * 5) % 8)];
  return <>
    <Slider label="Temperature" value={t} show={`${t}°C`} min={-20} max={120} step={5} onChange={setT} />
    <svg viewBox="0 0 360 200" className="draw" role="img" aria-label={`${state}. ${say}`}>
      <rect x="8" y="6" width="344" height="188" rx="12" fill="none" stroke="currentColor" strokeOpacity=".35" strokeWidth="3" />
      {Array.from({ length: gas ? 14 : 24 }, (_, i) => { const [x, y] = at(i); return <circle key={i} r="10" fill="var(--blue)" stroke="#141c38" strokeWidth="1.5" className="mt-bit" style={{ transform: `translate(${x}px,${y}px)`, ["--k" as string]: `${(0.4 + shake * 5).toFixed(1)}px`, animationDuration: `${(0.9 - shake * 0.6).toFixed(2)}s` }} />; })}
    </svg>
    <p className="say" aria-live="polite"><b>{state}.</b> {say}</p>
  </>;
}

const OLD = {
  Hydrogen: { now: "H", say: "A circle with a dot. Today it is the first letter of its name.", c: ["dot"] },
  Oxygen: { now: "O", say: "An empty circle. The letter O looks just like it!", c: ["empty"] },
  Carbon: { now: "C", say: "A black circle, like a piece of coal.", c: ["black"] },
  Copper: { now: "Cu", say: "A circle with a C. Today it is Cu, from the Latin cuprum.", c: ["C"] },
  Lead: { now: "Pb", say: "A circle with an L. Today it is Pb, from the Latin plumbum.", c: ["L"] },
  Water: { now: "H₂O", say: "Dalton drew one hydrogen and one oxygen. We now know that water has two hydrogen atoms.", c: ["dot", "empty"] },
} as const;
function OldSymbols() {
  const [k, setK] = useState<keyof typeof OLD>("Hydrogen");
  const o = OLD[k], n = o.c.length;
  return <>
    <Pick label="Substance" options={Object.keys(OLD) as (keyof typeof OLD)[]} value={k} onChange={setK} />
    <svg viewBox="0 0 360 150" className="draw" role="img" aria-label={`${k}: Dalton's symbol and today's symbol ${o.now}`}>
      {o.c.map((m, i) => <g key={i}><circle cx={90 + (i - (n - 1) / 2) * 68} cy="66" r="33" fill={m === "black" ? "#141c38" : "#fff"} stroke="#141c38" strokeWidth="4" />{m === "dot" && <circle cx={90 + (i - (n - 1) / 2) * 68} cy="66" r="6" fill="#141c38" />}{(m === "C" || m === "L") && <text x="90" y="78" textAnchor="middle" fontWeight="700" style={{ fontSize: 34, fill: "#141c38" }}>{m}</text>}</g>)}
      <path d="M176 66h42" stroke="currentColor" strokeWidth="4" /><path d="M228 66l-16-9v18z" fill="currentColor" />
      <text x="286" y="84" textAnchor="middle" fontWeight="700" style={{ fontSize: 50, fill: "var(--blue)" }}>{o.now}</text>
      <text x="90" y="138" textAnchor="middle">Dalton, 1808</text><text x="286" y="138" textAnchor="middle">Today</text>
    </svg>
    <p className="say" aria-live="polite">{o.say}</p>
  </>;
}

const PAIRS: [string, string][] = [["Hydrogen", "H"], ["Sodium", "Na"], ["Iron", "Fe"], ["Gold", "Au"], ["Calcium", "Ca"], ["Chlorine", "Cl"], ["Magnesium", "Mg"], ["Manganese", "Mn"], ["Copper", "Cu"], ["Helium", "He"], ["Mercury", "Hg"], ["Argon", "Ar"], ["Arsenic", "As"], ["Oxygen", "O"], ["Chromium", "Cr"]];
type Card = { pair: number; text: string };
/** Six pairs of the fifteen in the book. The first game is always the same, so the page is the same on the server. */
const deal = (from: number): Card[] => {
  const picked = Array.from({ length: 6 }, (_, i) => (from + i) % PAIRS.length);
  const cards = picked.flatMap((p) => PAIRS[p].map((text) => ({ pair: p, text })));
  return Array.from({ length: 12 }, (_, i) => cards[(i * 7 + from) % 12]);
};
function Memory() {
  const [game, setGame] = useState(0);
  const [open, setOpen] = useState<number[]>([]);
  const [found, setFound] = useState<number[]>([]);
  const [turns, setTurns] = useState(0);
  const cards = deal(game), done = found.length === 6, miss = open.length === 2 && cards[open[0]].pair !== cards[open[1]].pair;
  useEffect(() => {
    if (!miss) return;
    const t = setTimeout(() => setOpen([]), 1600);
    return () => clearTimeout(t);
  }, [miss]);
  function tap(i: number) {
    if (open.length === 2 || open.includes(i) || found.includes(cards[i].pair)) return;
    if (!open.length) return setOpen([i]);
    setTurns((n) => n + 1);
    if (cards[open[0]].pair === cards[i].pair) { setFound((f) => [...f, cards[i].pair]); setOpen([]); } else setOpen([open[0], i]);
  }
  return <>
    <div className="mt-cards" role="group" aria-label="Cards">
      {cards.map((c, i) => { const got = found.includes(c.pair), up = got || open.includes(i); return <button key={`${game}-${i}`} type="button" className={`mt-card ${up ? "up" : ""} ${got ? "got" : miss && up ? "miss" : ""}`} aria-label={up ? c.text : `Card ${i + 1}, closed`} onClick={() => tap(i)}>{up ? c.text : "?"}</button>; })}
    </div>
    <p className="say" aria-live="polite">{done ? `All six pairs in ${turns} turns. Well done!` : miss ? "Not a pair. Remember where they are." : `${found.length} of 6 pairs. Turns: ${turns}.`}</p>
    {(done || turns > 0) && <button type="button" className={`btn small ${done ? "" : "line"}`} onClick={() => { setGame((g) => (g + 6) % PAIRS.length); setOpen([]); setFound([]); setTurns(0); }}>New cards</button>}
  </>;
}

const SAMPLES = { "Copper": { metal: true, c: "#c8733a" }, "Iron": { metal: true, c: "#98a3bd" }, "Sulphur": { metal: false, c: "#f0cb2e" }, "Graphite": { metal: false, c: "#3a4055" } } as const;
const TESTS = ["Hammer it", "Pull it", "Pass current", "Hit it"] as const;
function TestLab() {
  const [s, setS] = useState<keyof typeof SAMPLES>("Copper");
  const [t, setT] = useState<(typeof TESTS)[number]>("Hammer it");
  const { metal, c } = SAMPLES[s], glow = metal || s === "Graphite";
  const say = t === "Hammer it" ? (metal ? `${s} spreads into a thin sheet. It is malleable.` : `${s} breaks into powder. It is brittle.`)
    : t === "Pull it" ? (metal ? `${s} becomes a long wire. It is ductile.` : `${s} breaks when it is pulled. It is not ductile.`)
    : t === "Pass current" ? (metal ? `The bulb glows. ${s} is a conductor.` : glow ? "The bulb glows! Graphite is a non-metal, but it conducts. It is an exception." : "The bulb stays dark. Sulphur does not conduct.")
    : metal ? `${s} rings. It is sonorous.` : `${s} gives only a dull sound. It is not sonorous.`;
  return <>
    <Pick label="Sample" options={Object.keys(SAMPLES) as (keyof typeof SAMPLES)[]} value={s} onChange={setS} />
    <Pick label="Test" options={TESTS} value={t} onChange={setT} />
    <svg viewBox="0 0 360 150" className="draw" role="img" aria-label={say}>
      {t === "Hammer it" && <><path d="M60 122h240" stroke="currentColor" strokeWidth="6" />{metal ? <rect x="80" y="106" width="200" height="13" fill={c} stroke="#141c38" strokeWidth="3" /> : <><path d="M110 119q70-44 140 0z" fill={c} stroke="#141c38" strokeWidth="3" />{[92, 120, 176, 236, 262].map((x, i) => <path key={x} d={`M${x} ${88 - (i % 2) * 14}l10-7 6 10-9 6z`} fill={c} stroke="#141c38" strokeWidth="2" />)}</>}<path d="M186 46l74-24" stroke="#c98d4e" strokeWidth="10" strokeLinecap="round" /><rect x="160" y="28" width="32" height="46" rx="5" fill="#5b6684" stroke="#141c38" strokeWidth="3" /></>}
      {t === "Pull it" && <>{metal ? <path d="M40 75h280" stroke={c} strokeWidth="9" /> : <><path d="M70 60h96l-12 10 10 8-12 12H70zM194 60h96v30h-100l10-10-10-10z" fill={c} stroke="#141c38" strokeWidth="3" strokeLinejoin="round" /></>}{[[34, -1], [326, 1]].map(([x, k]) => <path key={x} d={`M${x} 110h${k * 16}m0 0l${-k * 9}-7m${k * 9} 7l${-k * 9} 7`} stroke="var(--red)" strokeWidth="4" fill="none" />)}</>}
      {t === "Pass current" && <><path d="M120 34H50V116H130M230 116H290V52M176 34H272" fill="none" stroke="var(--red)" strokeWidth="4" /><rect x="120" y="22" width="56" height="24" rx="4" fill="#141c38" /><rect x="156" y="22" width="20" height="24" rx="4" fill="#c8733a" /><circle cx="290" cy="34" r="20" fill={glow ? "#ffd23f" : "#e6e9f2"} stroke="#141c38" strokeWidth="3" />{glow && [0, 45, 90, 135, 180, 225, 315].map((g) => <path key={g} d="M0-26v-8" transform={`translate(290 34) rotate(${g})`} stroke="#e0a800" strokeWidth="4" />)}<rect x="130" y="100" width="100" height="32" rx="5" fill={c} stroke="#141c38" strokeWidth="3" /></>}
      {t === "Hit it" && <><rect x="130" y="50" width="80" height="50" rx="8" fill={c} stroke="#141c38" strokeWidth="3" />{(metal ? [0, 1, 2, 3] : [0]).map((i) => <g key={i} fill="none" stroke="var(--blue)" strokeWidth="4" strokeLinecap="round"><path d={`M${226 + i * 18} ${58 - i * 8}q${12 + i * 4} ${17 + i * 8} 0 ${34 + i * 16}`} /><path d={`M${114 - i * 18} ${58 - i * 8}q${-12 - i * 4} ${17 + i * 8} 0 ${34 + i * 16}`} /></g>)}</>}
    </svg>
    <p className="say" aria-live="polite">{say}</p>
  </>;
}

const SECRETS = [
  { name: "Sulphur", group: "Non-metal", clues: ["I am a solid.", "I break into powder under a hammer.", "I do not conduct current. I am yellow."] },
  { name: "Mercury", group: "Metal", clues: ["I am a liquid at room temperature.", "I shine like silver.", "I conduct current. You find me in old thermometers."] },
  { name: "Silicon", group: "Metalloid", clues: ["I am a shiny solid.", "But I am brittle.", "I conduct only under some conditions. I am in every phone."] },
  { name: "Graphite", group: "Non-metal", clues: ["I conduct current.", "But I am soft and leave a mark on paper.", "I am a form of carbon."] },
  { name: "Sodium", group: "Metal", clues: ["A knife can cut me.", "I float on water, and I react with it.", "Freshly cut, I shine. I conduct current very well."] },
] as const;
const GROUPS = ["Metal", "Non-metal", "Metalloid"] as const;
function Mystery() {
  const [n, setN] = useState(0);
  const [clues, setClues] = useState(1);
  const [guess, setGuess] = useState("");
  const s = SECRETS[n], right = guess === s.group;
  return <>
    <ol className="work">{s.clues.slice(0, right ? 3 : clues).map((c) => <li key={c}>{c}</li>)}</ol>
    {clues < 3 && !right && <button type="button" className="btn small line" onClick={() => setClues(clues + 1)}>One more clue</button>}
    <div className="tools" role="group" aria-label="Which group?"><span className="quiet">I am a:</span>{GROUPS.map((g) => <button key={g} type="button" className={`btn small ${guess === g ? "" : "line"}`} aria-pressed={guess === g} disabled={right} onClick={() => setGuess(g)}>{g}</button>)}</div>
    {guess && <p className="say" aria-live="polite">{right ? <>Yes! I am <b>{s.name}</b>, a {s.group.toLowerCase()}. You needed {clues} {clues === 1 ? "clue" : "clues"}.</> : clues < 3 ? "Not that one. Open one more clue." : "Not that one. Read the three clues again."}</p>}
    {right && <button type="button" className="btn small" onClick={() => { setN((n + 1) % SECRETS.length); setClues(1); setGuess(""); }}>Next element</button>}
  </>;
}

const JOBS = {
  "Electric wire": { best: "Copper", why: "It conducts very well and is easy to draw into wires." },
  "Plane body": { best: "Aluminium", why: "It is light, and its alloy is strong." },
  "Bridge": { best: "Iron", why: "It is strong, bears a great pull and is cheap." },
  "Phone chip": { best: "Silicon", why: "It is a semiconductor." },
  "Clean water": { best: "Chlorine", why: "It kills the germs in the water." },
  "Rocket fuel": { best: "Hydrogen", why: "It burns with a very hot flame and is very light." },
} as const;
const STUFF: Record<string, string> = { Copper: "It is a heavy metal that conducts very well.", Aluminium: "It is a light metal.", Iron: "It is a strong metal, but heavy, and it rusts.", Silicon: "It is a brittle metalloid.", Chlorine: "It is a poisonous gas that kills germs.", Hydrogen: "It is a very light gas that burns." };
function RightJob() {
  const [job, setJob] = useState<keyof typeof JOBS>("Electric wire");
  const [pick, setPick] = useState("");
  const j = JOBS[job], right = pick === j.best, hard = pick === "Aluminium" && job === "Electric wire";
  return <>
    <Pick label="Job" options={Object.keys(JOBS) as (keyof typeof JOBS)[]} value={job} onChange={(v) => { setJob(v); setPick(""); }} />
    <div className="tools" role="group" aria-label="Element"><span className="quiet">Element:</span>{Object.keys(STUFF).map((e) => <button key={e} type="button" className={`btn small ${pick === e ? "" : "line"}`} aria-pressed={pick === e} onClick={() => setPick(e)}>{e}</button>)}</div>
    <p className="say" aria-live="polite">{!pick ? "Think of the property the job needs. Then choose." : right ? <><b>{pick} is right.</b> {j.why}</> : hard ? "Aluminium is used in big power lines. For the wires at home copper is better." : `${STUFF[pick]} That does not suit this job best. Try another.`}</p>
  </>;
}

const KNOWN: Record<string, [string, string]> = {
  "0,2,1": ["Water", "A compound: H₂O"], "1,0,1": ["Carbon monoxide", "A compound: CO. It is poisonous."], "1,0,2": ["Carbon dioxide", "A compound: CO₂. You breathe it out."], "1,4,0": ["Methane", "A compound: CH₄. It is a fuel."],
  "0,2,0": ["Hydrogen gas", "A molecule of an element, not a compound: only one kind of atom."], "0,0,2": ["Oxygen gas", "A molecule of an element, not a compound: only one kind of atom."], "0,2,2": ["Hydrogen peroxide", "A compound: H₂O₂. One more oxygen than water, and you must not drink it!"],
};
function Build() {
  const [c, setC] = useState(0);
  const [h, setH] = useState(2);
  const [o, setO] = useState(1);
  const k = KNOWN[`${c},${h},${o}`], total = c + h + o;
  // Carbon or oxygen stands in the middle, the others around it.
  const mid = c ? "C" : o === 1 && h ? "O" : "", rest = [...Array(c - (mid === "C" ? 1 : 0)).fill("C"), ...(c === 0 && o === 2 && h === 2 ? ["H", "O", "O", "H"] : [...Array(h).fill("H"), ...Array(o - (mid === "O" ? 1 : 0)).fill("O")])] as string[];
  const around = (i: number): [number, number] => { const a = (h === 2 && o === 1 && !c ? [0.8, 2.34][i] : (i * 2 * Math.PI) / rest.length + (rest.length === 4 ? Math.PI / 4 : 0)); return [180 + 44 * Math.cos(a), 72 + 44 * Math.sin(a)]; };
  return <>
    <Slider label="Carbon atoms" value={c} show={String(c)} min={0} max={1} onChange={setC} />
    <Slider label="Hydrogen atoms" value={h} show={String(h)} min={0} max={4} onChange={setH} />
    <Slider label="Oxygen atoms" value={o} show={String(o)} min={0} max={2} onChange={setO} />
    <svg viewBox="0 0 360 144" className="draw" role="img" aria-label={`${c} carbon, ${h} hydrogen and ${o} oxygen atoms`}>
      {mid ? rest.map((e, i) => { const [x, y] = around(i); return <Atom key={i} x={x} y={y} k={e} r={e === "H" ? 17 : 22} />; }) : rest.map((e, i) => <Atom key={i} x={180 + (i - (rest.length - 1) / 2) * 38} y={72} k={e} r={e === "H" ? 17 : 22} />)}
      {mid && <Atom x={180} y={72} k={mid} r={28} />}
    </svg>
    <p className="say" aria-live="polite">{k ? <><b>{k[0]}.</b> {k[1]}</> : total === 0 ? "Add some atoms." : total === 1 ? "One atom alone. Add more atoms to make a molecule." : "This is not one of the common substances. Change the number of atoms."}</p>
  </>;
}

const LIMES = {
  stone: { name: "Lime stone", chem: "Calcium carbonate", use: "Chalk pieces are made from it.", c: "#d8d2c0", next: "Heat it", to: "quick", did: "Carbon dioxide went out." },
  quick: { name: "Quick lime", chem: "Calcium oxide", use: "Cement and glass are made with it.", c: "#f4f1e6", next: "Add water", to: "slaked", did: "It hissed and became very hot. Only adults may do this." },
  slaked: { name: "Slaked lime", chem: "Calcium hydroxide", use: "It is painted on walls as white wash.", c: "#ffffff", next: "Leave it on the wall", to: "stone", did: "It took carbon dioxide from the air and became hard." },
} as const;
function Lime() {
  const [k, setK] = useState<keyof typeof LIMES>("stone");
  const [did, setDid] = useState("");
  const l = LIMES[k];
  return <>
    <svg viewBox="0 0 360 150" className="draw" role="img" aria-label={`${l.name}, ${l.chem}`}>
      {k === "stone" && <path d="M110 124l18-62 52-30 58 26 18 66z" fill={l.c} stroke="#141c38" strokeWidth="4" strokeLinejoin="round" />}
      {k === "quick" && <><path d="M96 124q84-96 168 0z" fill={l.c} stroke="#141c38" strokeWidth="4" strokeLinejoin="round" />{[140, 172, 204, 222].map((x, i) => <path key={x} d={`M${x} ${100 - (i % 2) * 14}l10-6 8 9-9 7z`} fill="none" stroke="#5b6684" strokeWidth="2" />)}</>}
      {k === "slaked" && <><rect x="70" y="18" width="220" height="106" fill="#c98d6a" stroke="#141c38" strokeWidth="4" /><path d="M72 20h140v102H72z" fill={l.c} /><path d="M72 46h140M72 72h140M72 98h140" stroke="#e6e9f2" strokeWidth="2" /><path d="M212 40h76M212 72h76M212 98h76M250 20v20M236 40v32M266 72v26" stroke="#8a5a3f" strokeWidth="2" /><rect x="196" y="52" width="26" height="46" rx="4" fill="#fff" stroke="#141c38" strokeWidth="3" /><path d="M222 75h44" stroke="#c98d4e" strokeWidth="8" strokeLinecap="round" /></>}
    </svg>
    <p className="sum"><b>{l.name}</b> · {l.chem}</p>
    <p className="say" aria-live="polite">{did} {l.use}</p>
    <button type="button" className="btn small" onClick={() => { setDid(l.did); setK(l.to); }}>{l.next}</button>
  </>;
}

export const MATTER = { "heat-box": HeatBox, "old-symbols": OldSymbols, memory: Memory, "test-lab": TestLab, mystery: Mystery, "right-job": RightJob, build: Build, lime: Lime };
