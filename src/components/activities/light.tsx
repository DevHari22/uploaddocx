"use client";
import { type ReactNode, useState } from "react";
import { fmt, Pick, Slider } from "./parts";

const rad = (g: number) => (g * Math.PI) / 180, n1 = (v: number) => Number(v.toFixed(1));
const RAY = "#e07b00", GLASS = "#dbe9ff";
const COLOURS = ["#e0342b", "#f0831e", "#e9c100", "#1f9d55", "#2b7be0", "#3b3fb5", "#8036c4"];
const line = (p: [number, number][]) => `M${p.map(([x, y]) => `${n1(x)} ${n1(y)}`).join("L")}`;
const Line = ({ p, c = RAY, dots = false }: { p: [number, number][]; c?: string; dots?: boolean }) => <path d={line(p)} fill="none" stroke={c} strokeWidth={dots ? 2 : 3} strokeDasharray={dots ? "4 6" : undefined} strokeLinejoin="round" />;

/** k below 0 is concave, above 0 convex. A stronger curve brings the focus closer. */
function BendMirror() {
  const [k, setK] = useState(-5);
  const f = k ? 420 / Math.abs(k) : 0, px = 215, x = (h: number) => px + (h * h * k) / 1700;
  const say = k === 0 ? "A flat mirror. Parallel rays go straight back and stay parallel." : k < 0 ? `Concave. The rays meet at F.${k < -7 ? " A deep curve brings the focus close to the mirror." : " Curve it more and F comes closer."}` : "Convex. The rays spread apart. Follow the dotted lines: they seem to start from F, behind the mirror.";
  return <>
    <Slider label="Shape of the mirror" value={k} show={k === 0 ? "flat" : k < 0 ? "curved in" : "curved out"} min={-10} max={10} onChange={setK} />
    <svg viewBox="0 0 360 170" className="draw" role="img" aria-label={say}>
      <path d="M10 85h340" stroke="currentColor" strokeOpacity=".25" strokeWidth="2" />
      {[-48, -24, 24, 48].map((h) => { const y = 85 + h, m = x(h), go = Math.min(120, ((78 - Math.abs(h)) * f) / Math.abs(h)); return <g key={h}><Line p={[[12, y], [m, y]]} />{k < 0 ? <Line p={[[m, y], [px - f - 26, 85 - (h * 26) / f]]} c="var(--red)" /> : k > 0 ? <><Line p={[[m, y], [m - go, y + (h * go) / f]]} c="var(--red)" /><Line p={[[m, y], [px + f, 85]]} dots c="var(--red)" /></> : <path d={`M${px} ${y}l-14-6v12z`} fill="var(--red)" />}</g>; })}
      <path d={line([-62, -46, -30, -15, 0, 15, 30, 46, 62].map((h) => [x(h), 85 + h]))} fill="none" stroke="var(--blue)" strokeWidth="6" strokeLinecap="round" />
      {k !== 0 && <><circle cx={px + Math.sign(k) * f} cy="85" r="5" fill="currentColor" /><text x={px + Math.sign(k) * f} y="108" textAnchor="middle" fontSize="15" fontWeight="700" fill="currentColor">F</text></>}
    </svg>
    <p className="say" aria-live="polite">{say}</p>
  </>;
}

function Focal() {
  const [r, setR] = useState(20);
  const p = 330, s = 5;
  return <>
    <Slider label="Radius of curvature (R)" value={r} show={`${r} cm`} min={10} max={60} step={2} onChange={setR} />
    <svg viewBox="0 0 360 130" className="draw" role="img" aria-label={`C is ${r} centimetres from the mirror and F is ${r / 2} centimetres from it`}>
      <path d="M10 60h330" stroke="currentColor" strokeOpacity=".3" strokeWidth="2" /><path d={line([-46, -30, -15, 0, 15, 30, 46].map((h) => [p - (h * h) / (2 * r * s * 0.6), 60 + h]))} fill="none" stroke="var(--blue)" strokeWidth="6" strokeLinecap="round" />
      {([["C", r, "currentColor"], ["F", r / 2, "var(--red)"], ["P", 0, "currentColor"]] as const).map(([n, cm, c]) => <g key={n}><circle cx={p - cm * s} cy="60" r="5" fill={c} /><text x={p - cm * s + (n === "P" ? 12 : 0)} y="46" textAnchor="middle" fontSize="15" fontWeight="700" fill={c}>{n}</text></g>)}
      <path d={`M${p - (r / 2) * s} 116H${p}`} stroke="var(--red)" strokeWidth="5" /><path d={`M${p - r * s} 116H${p - (r / 2) * s}`} stroke="var(--blue)" strokeWidth="5" />
    </svg>
    <p className="sum">f = R ÷ 2 = {r} ÷ 2 = <b>{fmt(r / 2)} cm</b></p>
    <p className="say">F always stays exactly halfway between C and P. A flatter mirror has a bigger radius, so its focus is farther away.</p>
  </>;
}

/** Concave mirror with f = 10 cm and C at 20 cm. */
function ImageMaker() {
  const [u, setU] = useState(35);
  const f = 10, s = 5, p = 250, h = 30, far = u === f, v = far ? 0 : (f * u) / (u - f), m = far ? 0 : -v / u, x = p - v * s;
  const [where, what] = u > 20 ? ["beyond C", "The image is between C and F: real, upside down and smaller."] : u === 20 ? ["at C", "The image is also at C: real, upside down and the same size."] : u > f ? ["between C and F", `The image is beyond C: real, upside down and bigger.${x < 6 ? " It is outside this picture now." : ""}`] : far ? ["at F", "The rays leave parallel, so the image is formed at infinity, very far away."] : ["between F and P", "The image is behind the mirror: virtual, upright and bigger. This is a make-up mirror."];
  const arrow = (cx: number, len: number, c: string, dash?: string) => <><path d={`M${n1(cx)} 90V${n1(90 - len)}`} stroke={c} strokeWidth="5" strokeDasharray={dash} /><path d={`M${n1(cx)} ${n1(90 - len - Math.sign(len) * 8)}l-8 ${Math.sign(len) * 12}h16z`} fill={c} /></>;
  return <>
    <Slider label="Object to mirror" value={u} show={`${u} cm`} min={4} max={45} onChange={setU} />
    <svg viewBox="0 0 360 180" className="draw" role="img" aria-label={`Object ${where}. ${what}`}>
      <path d="M6 90h350" stroke="currentColor" strokeOpacity=".3" strokeWidth="2" /><path d={line([-74, -50, -25, 0, 25, 50, 74].map((k) => [p - (k * k) / 500, 90 + k]))} fill="none" stroke="var(--blue)" strokeWidth="6" strokeLinecap="round" />
      {([["C", 20], ["F", 10]] as const).map(([n, cm]) => <g key={n}><circle cx={p - cm * s} cy="90" r="4.5" fill="currentColor" /><text x={p - cm * s} y="110" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">{n}</text></g>)}
      <Line p={[[p - u * s, 90 - h], [p, 90 - h], [p - 180, 90 - h + (h * 180) / (f * s)]]} />{!far && m > 0 && <Line p={[[p, 90 - h], [x, 90 - h * m]]} dots />}
      {arrow(p - u * s, h, "var(--red)")}{!far && arrow(x, h * m, "#8036c4", "5 4")}
    </svg>
    <p className="say" aria-live="polite">The object is <b>{where}</b>. {what}</p>
  </>;
}

const JOBS = [["See the road behind a bus", "Convex", "It gives an upright image and a wide view."], ["Shave or put on make-up", "Concave", "Close to the mirror, the face looks bigger."], ["Send the light of a torch far away", "Concave", "With the bulb near the focus, the light leaves as a strong beam."], ["Watch a whole shop from one corner", "Convex", "A convex mirror shows a wide area."], ["Heat a pot with sunlight", "Concave", "It collects sunlight from a large area at one small spot."], ["Warn drivers at a sharp bend", "Convex", "It shows vehicles that are still hidden around the bend."], ["See your dress in its real size", "Plane", "A flat mirror gives an image of the same size."], ["Light up a patient’s ear", "Concave", "The doctor’s head mirror sends bright light to one place."]] as const;
function PickMirror() {
  const [n, setN] = useState(0), [got, setGot] = useState("");
  const [job, answer, why] = JOBS[n];
  return <>
    <p className="quiet">Job {n + 1} of {JOBS.length}</p><p className="sum"><b>{job}</b></p>
    <div className="tools" role="group" aria-label="Mirror">{["Concave", "Convex", "Plane"].map((m) => <button type="button" key={m} className={`btn small ${got === m ? "" : "line"}`} aria-pressed={got === m} onClick={() => setGot(m)}>{m}</button>)}</div>
    <p className="say" aria-live="polite">{!got ? "Which mirror would you use?" : got === answer ? `Yes. ${why}` : got === "Plane" ? "A flat mirror neither gathers light nor gives a wide view. Try again." : got === "Concave" ? "A concave mirror gathers light and magnifies things close to it. Is that needed here? Try again." : "A convex mirror gives small images and a wide view. Is that needed here? Try again."}</p>
    {got === answer && <button type="button" className="btn small" onClick={() => { setN((n + 1) % JOBS.length); setGot(""); }}>{n + 1 < JOBS.length ? "Next job" : "Start again"}</button>}
  </>;
}

const SLOPES = [11, -14, 7, -9];
function ReflectAngle() {
  const [i, setI] = useState(40), [kind, setKind] = useState<"Smooth mirror" | "Rough wall">("Smooth mirror");
  const rough = kind === "Rough wall", w = 56; let y = 140;
  const parts = (rough ? SLOPES : [0]).map((t, k) => { const x0 = 68 + k * w, y2 = y + w * Math.tan(rad(t)), q = rough ? { x: x0 + w / 2, y: (y + y2) / 2, t, a: [x0, y], b: [x0 + w, y2] } : { x: 180, y, t, a: [40, y], b: [320, y] }; if (rough) y = y2; return q; });
  const len = rough ? 92 : 125;
  return <>
    <Pick label="Surface" options={["Smooth mirror", "Rough wall"] as const} value={kind} onChange={setKind} />
    <Slider label="Angle of incidence (i)" value={i} show={`${i}°`} min={0} max={75} step={5} onChange={setI} />
    <svg viewBox="0 0 360 170" className="draw" role="img" aria-label={rough ? "The rays leave in different directions" : `The ray leaves at ${i} degrees`}>
      <path d={`M${parts[0].a[0]} ${parts[0].a[1]}${parts.map((q) => `L${q.b[0]} ${n1(q.b[1])}`).join("")}`} fill="none" stroke="var(--blue)" strokeWidth="6" strokeLinejoin="round" />
      {parts.map((q) => <g key={q.x}><Line dots c="var(--blue)" p={[[q.x, q.y], [q.x + (rough ? 44 : 118) * Math.sin(rad(q.t)), q.y - (rough ? 44 : 118) * Math.cos(rad(q.t))]]} /><Line p={[[q.x - len * Math.sin(rad(i)), q.y - len * Math.cos(rad(i))], [q.x, q.y]]} /><Line c="var(--ok)" p={[[q.x, q.y], [q.x + len * Math.sin(rad(i + 2 * q.t)), q.y - len * Math.cos(rad(i + 2 * q.t))]]} /></g>)}
    </svg>
    <p className="say" aria-live="polite">{rough ? "The rays come in parallel but leave in different directions. Each tiny slope has its own normal, so there is no clear image." : i === 0 ? "The ray comes straight along the normal, so it goes straight back." : `i = ${i}° and r = ${i}°. The two angles are always equal.`}</p>
  </>;
}

function MirrorImages() {
  const [deg, setDeg] = useState<"90°" | "60°" | "45°" | "30°">("90°");
  const a = parseInt(deg, 10), n = 360 / a, at = (g: number, r: number): [number, number] => [180 + r * Math.cos(rad(g)), 105 + r * Math.sin(rad(g))];
  return <>
    <Pick label="Angle between the mirrors" options={["90°", "60°", "45°", "30°"] as const} value={deg} onChange={setDeg} />
    <svg viewBox="0 0 360 210" className="draw" role="img" aria-label={`Two mirrors at ${deg} give ${n - 1} images`}>
      {Array.from({ length: n }, (_, k) => <Line key={k} dots c="currentColor" p={[[180, 105], at(k * a, 92)]} />)}
      {Array.from({ length: n }, (_, k) => { const [x, y] = at(k % 2 ? (k + 1) * a - a * 0.42 : k * a + a * 0.42, 78); return <circle key={k} cx={n1(x)} cy={n1(y)} r="7" fill={k ? "none" : "var(--red)"} stroke="var(--red)" strokeWidth="3" strokeDasharray={k ? "4 3" : undefined} />; })}
      <path d={line([at(0, 96), [180, 105], at(a, 96)])} fill="none" stroke="var(--blue)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
    <p className="sum">360 ÷ {a} − 1 = {n} − 1 = <b>{n - 1} images</b></p>
    <p className="say">You look from above. The full red ball is real. The dashed ones are images. A smaller angle gives more images.</p>
  </>;
}

const MU = { Water: 1.33, Glass: 1.5, Diamond: 2.41 } as const;
function BendLight() {
  const [i, setI] = useState(50), [m, setM] = useState<keyof typeof MU>("Water");
  const r = (Math.asin(Math.sin(rad(i)) / MU[m]) * 180) / Math.PI;
  return <>
    <Pick label="Light goes from air into" options={["Water", "Glass", "Diamond"] as const} value={m} onChange={setM} />
    <Slider label="Angle of incidence (i)" value={i} show={`${i}°`} min={0} max={80} step={5} onChange={setI} />
    <svg viewBox="0 0 360 200" className="draw" role="img" aria-label={`The ray bends from ${i} degrees to ${fmt(r, 0)} degrees`}>
      <rect x="20" y="100" width="320" height="94" fill={m === "Water" ? "#a9c8f5" : m === "Glass" ? GLASS : "#ece3fb"} /><path d="M20 100h320" stroke="var(--blue)" strokeWidth="3" /><Line dots c="var(--blue)" p={[[180, 6], [180, 194]]} />
      <Line dots c="currentColor" p={[[180, 100], [180 + 92 * Math.sin(rad(i)), 100 + 92 * Math.cos(rad(i))]]} /><Line p={[[180 - 95 * Math.sin(rad(i)), 100 - 95 * Math.cos(rad(i))], [180, 100]]} /><Line c="var(--red)" p={[[180, 100], [180 + 92 * Math.sin(rad(r)), 100 + 92 * Math.cos(rad(r))]]} />
    </svg>
    <div className="bars"><span>Speed in air</span><i style={{ width: "100%", background: RAY }} /><b>3 × 10⁸ m/s</b><span>Speed in {m.toLowerCase()}</span><i style={{ width: `${100 / MU[m]}%`, background: "var(--red)" }} /><b>{fmt(3 / MU[m], 2)} × 10⁸</b></div>
    <p className="say" aria-live="polite">{i === 0 ? "The ray goes straight along the normal. It slows down but does not bend." : `i = ${i}°, r = ${fmt(r, 0)}°. The refractive index of ${m.toLowerCase()} is ${MU[m]}. The slower the light, the closer it bends to the normal.`}</p>
  </>;
}

function Prism() {
  const [kind, setKind] = useState<"White" | "Red" | "Violet">("White"), [two, setTwo] = useState(false);
  const show = COLOURS.map((c, k) => ({ c, k })).filter(({ k }) => kind === "White" || (kind === "Red" ? k === 0 : k === 6)), one = show[0].c;
  const say = kind !== "White" ? `${kind} light bends ${kind === "Red" ? "the least" : "the most"} but does not split. It is already a single colour.` : two ? "The second prism bends every colour back. They join, and white light comes out." : "White light splits into seven colours. Red bends the least and violet the most.";
  return <>
    <Pick label="Light" options={["White", "Red", "Violet"] as const} value={kind} onChange={setKind} />
    <Pick label="Second prism" options={["No", "Yes"] as const} value={two ? "Yes" : "No"} onChange={(v) => setTwo(v === "Yes")} />
    <svg viewBox="0 0 360 170" className="draw" role="img" aria-label={say}>
      <path d="M95 25L150 140H40z" fill={GLASS} stroke="var(--blue)" strokeWidth="3" />{two && <path d="M178 25H288L233 140z" fill={GLASS} stroke="var(--blue)" strokeWidth="3" />}
      <path d="M4 100L68 84" stroke={kind === "White" ? "currentColor" : one} strokeWidth="4" />
      {show.map(({ c, k }) => <path key={c} d={line([[68, 84], [122 + k * 0.8, 80 + k * 1.8], ...(two ? [[205 + k * 1.6, 80 + k * 3.6], [262, 82]] as [number, number][] : [[340, 66 + k * 13]] as [number, number][])])} fill="none" stroke={c} strokeWidth={two ? 3 : 4} />)}
      {two && <path d="M262 82L352 68" stroke={kind === "White" ? "currentColor" : one} strokeWidth="4" />}{!two && <path d="M343 40v122" stroke="currentColor" strokeWidth="4" />}
    </svg>
    <p className="say" aria-live="polite">{say}</p>
  </>;
}

export const LIGHT = { "bend-mirror": BendMirror, focal: Focal, "image-maker": ImageMaker, "pick-mirror": PickMirror, "reflect-angle": ReflectAngle, "mirror-images": MirrorImages, "bend-light": BendLight, prism: Prism };
