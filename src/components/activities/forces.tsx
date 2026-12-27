"use client";
import { type ReactNode, useState } from "react";
import { fmt, Pick, Slider } from "./parts";

const cap = (n: number, top: number) => Math.max(0, Math.min(n, top));
const Arrow = ({ x, y, to, c }: { x: number; y: number; to: number; c: string }) => (Math.abs(to - x) < 12 ? null : <><path d={`M${x} ${y}H${to - Math.sign(to - x) * 10}`} stroke={c} strokeWidth="6" /><path d={`M${to} ${y}l${-Math.sign(to - x) * 13} -8v16z`} fill={c} /></>);

function Tug() {
  const [a, setA] = useState(300), [b, setB] = useState(250);
  const net = a - b, x = 180 - cap(Math.abs(net) / 5, 70) * Math.sign(net);
  const say = net === 0 ? "Both pulls are equal. The forces balance, so the rope stays still." : `${Math.abs(net)} N is left over to the ${net > 0 ? "left" : "right"}. The rope moves to the ${net > 0 ? "left" : "right"}.`;
  return <>
    <Slider label="Left team pulls" value={a} show={`${a} N`} min={100} max={500} step={10} onChange={setA} />
    <Slider label="Right team pulls" value={b} show={`${b} N`} min={100} max={500} step={10} onChange={setB} />
    <svg viewBox="0 0 360 130" className="draw" role="img" aria-label={say}>
      <path d="M20 80h320" stroke="#b98a4a" strokeWidth="6" /><path d="M180 60v52" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" /><circle cx={x} cy="80" r="10" fill="var(--marker)" stroke="currentColor" strokeWidth="3" />
      <Arrow x={170} y={34} to={170 - a * 0.3} c="var(--red)" /><Arrow x={190} y={34} to={190 + b * 0.3} c="var(--blue)" />
    </svg>
    <p className="say" aria-live="polite">{say}</p>
  </>;
}

function Press() {
  const [f, setF] = useState(20), [a, setA] = useState(2);
  return <>
    <Slider label="Force (F)" value={f} show={`${f} N`} min={5} max={100} step={5} onChange={setF} />
    <Slider label="Area (A)" value={a} show={`${a} m²`} min={1} max={10} onChange={setA} />
    <div className="bars"><span>Pressure</span><i style={{ width: `${f / a}%`, background: "var(--blue)" }} /><b>{fmt(f / a, 1)} Pa</b></div>
    <p className="sum">P = F ÷ A = {f} ÷ {a} = <b>{fmt(f / a, 1)} Pa</b></p>
    <p className="say">Each square metre gets {fmt(f / a, 1)} newton. Raise the force and the pressure goes up. Raise the area and it goes down.</p>
  </>;
}

/** Standard atmosphere, and the boiling point of water from the Antoine equation. */
const air = (km: number) => { const mm = 760 * Math.pow(1 - 0.0225577 * km, 5.25588); return { cm: mm / 10, boil: 1730.63 / (8.07131 - Math.log10(mm)) - 233.426 }; };
function Altitude() {
  const [km, setKm] = useState(0);
  const { cm, boil } = air(km);
  const say = km === 0 ? "Sea level, as in Chennai. The mercury stands at 76 cm." : km < 3 ? "Hill stations like Ooty are a little above 2 km. The pressure is already lower." : km < 5.5 ? "Up here water boils well below 100°C. Rice takes much longer to cook." : km < 7 ? "About here water boils near 80°C, as in your book’s example." : "Near the top of the highest mountains there is only about one third of the pressure at the sea.";
  return <>
    <Slider label="Height above the sea" value={km} show={`${km} km`} min={0} max={8.5} step={0.5} onChange={setKm} />
    <div className="bars">
      <span>Mercury column</span><i style={{ width: `${(cm / 76) * 100}%`, background: "var(--blue)" }} /><b>{fmt(cm, 0)} cm</b>
      <span>Water boils at</span><i style={{ width: `${boil}%`, background: "var(--marker)" }} /><b>{fmt(boil, 0)}°C</b>
    </div>
    <p className="say" aria-live="polite">{say}</p>
  </>;
}

const LIQUIDS = { "Coconut oil": 0.92, Water: 1, Mercury: 13.6 } as const;
function Depth() {
  const [cm, setCm] = useState(20), [kind, setKind] = useState<keyof typeof LIQUIDS>("Water");
  const pa = Math.round(cm * 98 * LIQUIDS[kind]), y = 20 + cm * 1.5, len = kind === "Mercury" ? 105 : 10 + cm * 0.9;
  return <>
    <Pick label="Liquid" options={["Coconut oil", "Water", "Mercury"] as const} value={kind} onChange={setKind} />
    <Slider label="Depth of the point" value={cm} show={`${cm} cm`} min={5} max={100} step={5} onChange={setCm} />
    <svg viewBox="0 0 360 190" className="draw" role="img" aria-label={`At ${cm} centimetres the pressure of the liquid is about ${pa} pascal`}>
      <rect x="115" y="20" width="130" height="158" fill={kind === "Mercury" ? "#c3cadd" : kind === "Water" ? "#a9c8f5" : "#f4e3a8"} /><path d="M115 6v172h130V6" fill="none" stroke="currentColor" strokeWidth="3" />
      <circle cx="180" cy={y} r="6" fill="var(--red)" /><Arrow x={111} y={y} to={111 - len} c="var(--red)" /><Arrow x={249} y={y} to={249 + len} c="var(--red)" />
    </svg>
    <p className="sum">Pressure of the liquid: about <b>{pa.toLocaleString("en-IN")} Pa</b></p>
    <p className="say">Go twice as deep and the pressure doubles. A denser liquid also presses more. {kind === "Mercury" ? "Mercury is 13.6 times denser than water, so its arrows stay at full length here." : "The two arrows are always equal, because the depth is the same on both sides."}</p>
  </>;
}

function Lift() {
  const [f, setF] = useState(100), [k, setK] = useState(10);
  return <>
    <Slider label="Your push on the small piston" value={f} show={`${f} N`} min={10} max={200} step={10} onChange={setF} />
    <Slider label="The big piston is larger by" value={k} show={`${k} times`} min={2} max={100} onChange={setK} />
    <div className="pair"><div><span>Small piston</span><b>{f} N</b><small>area 1 square</small></div><div><span>Big piston</span><b>{(f * k).toLocaleString("en-IN")} N</b><small>area {k} squares</small></div></div>
    <p className="sum">{f} × {k} = <b>{(f * k).toLocaleString("en-IN")} N</b></p>
    <p className="say">{f * k >= 10000 ? "That is enough to lift a car of 1000 kg." : "A car of 1000 kg weighs about 10,000 N. Can you lift it?"} The big piston rises only a little: push the small one down {k} cm and the big one goes up 1 cm.</p>
  </>;
}

function Flow() {
  const [t, setT] = useState(0);
  const rows = [["Water", 34, "var(--chalk-blue)"], ["Coconut oil", 13, "#c99700"], ["Honey", 1.6, "#a4531a"]] as const;
  return <>
    <Slider label="Time after tilting" value={t} show={`${t} s`} min={0} max={20} onChange={setT} />
    <div className="bars">{rows.map(([n, v, c]) => { const at = cap(v * t, 100); return [<span key={n}>{n}</span>, <i key={`${n}-bar`} style={{ width: `${Math.max(at, 1)}%`, background: c }} />, <b key={`${n}-at`}>{at >= 100 ? "End" : `${Math.round(at)}%`}</b>]; })}</div>
    <p className="say" aria-live="polite">{t === 0 ? "The three drops wait at the top. Move the time forward." : t < 3 ? "Water is far ahead already." : t < 8 ? "Water has finished. Coconut oil is on its way." : "Honey has hardly moved. Its layers rub against each other the most, so it has the highest viscosity."} This is a model. Real speeds depend on the plate and on how warm the liquid is.</p>
  </>;
}

const TOUCH = { "Flat on the floor": { hold: 60, move: 45, roll: false }, "On round rollers": { hold: 8, move: 6, roll: true } } as const;
function Rub() {
  const [kind, setKind] = useState<keyof typeof TOUCH>("Flat on the floor"), [f, setF] = useState(20);
  const k = TOUCH[kind], moves = f > k.hold, friction = moves ? k.move : f;
  return <>
    <Pick label="The box is" options={["Flat on the floor", "On round rollers"] as const} value={kind} onChange={setKind} />
    <Slider label="Your push" value={f} show={`${f} N`} min={0} max={100} step={2} onChange={setF} />
    <svg viewBox="0 0 360 140" className="draw" role="img" aria-label={`Push ${f} newton, friction ${friction} newton. The box ${moves ? "moves" : "does not move"}.`}>
      <path d="M10 118h340" stroke="currentColor" strokeWidth="3" /><g transform={`translate(${moves ? 40 : 0} 0)`}><rect x="150" y={k.roll ? 42 : 56} width="80" height="60" rx="3" fill="#cfdafc" stroke="var(--blue)" strokeWidth="3" />{k.roll && [162, 180, 198, 216].map((x) => <circle key={x} cx={x} cy="109" r="7" fill="currentColor" />)}
        <Arrow x={146 - f} y={74} to={146} c="var(--red)" /><Arrow x={236 + friction} y={98} to={236} c="var(--ok)" /></g>
      <text x="10" y="22">push {f} N</text><text x="350" y="22" textAnchor="end">friction {friction} N</text>
    </svg>
    <p className="say" aria-live="polite">{f === 0 ? "No push, no friction. Start pushing." : !moves ? `The box is still at rest. Static friction pushes back with the same ${f} N.` : k.roll ? "It moves with a very small push. Rolling friction is only 6 N here." : "It moves. Now sliding friction acts, and it is 45 N, less than the 60 N needed to start."} The numbers belong to this model box.</p>
  </>;
}

const GRIP = { Glass: 0.1, Paper: 0.3, Wood: 0.4, "Cotton cloth": 0.6 } as const;
function Surfaces() {
  const [s, setS] = useState<keyof typeof GRIP>("Paper"), [n, setN] = useState(1);
  const f = GRIP[s] * n * 5;
  return <>
    <Pick label="Surface" options={["Glass", "Paper", "Wood", "Cotton cloth"] as const} value={s} onChange={setS} />
    <Slider label="Books on the pile" value={n} show={String(n)} min={1} max={6} onChange={setN} />
    <div className="bars"><span>Friction</span><i style={{ width: `${(f / 18) * 100}%`, background: "var(--ok)" }} /><b>{fmt(f, 1)} N</b></div>
    <p className="say">{n === 1 ? "Add more books. The surface stays the same, but the friction grows with the weight." : `${n} books press ${n} times harder than one, so the friction is ${n} times greater.`} Then change the surface. Rougher means more friction. In this model each book weighs 5 N.</p>
  </>;
}

export const FORCES = { tug: Tug, press: Press, altitude: Altitude, depth: Depth, lift: Lift, flow: Flow, rub: Rub, surfaces: Surfaces };
