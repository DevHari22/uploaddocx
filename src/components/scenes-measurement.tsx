import type { CSSProperties } from "react";
import { type Art, BLUE, d, GRN, INK, list, Pop, RED, SKY, SOFT, T, W, WOOD, YEL } from "./scene-parts";

/** Animated pictures for "Visual guide", 640 x 400. Without animation every picture shows its finished state. */
const arc = (cx: number, cy: number, r: number, a0: number, a1: number) => {
  const p = (a: number) => `${(cx + r * Math.cos(a)).toFixed(1)} ${(cy - r * Math.sin(a)).toFixed(1)}`;
  return `M${p(a0)}A${r} ${r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 0 ${p(a1)}`;
};
function Child({ x, y, c, k = 1 }: { x: number; y: number; c: string; k?: number }) {
  return <g transform={`translate(${x} ${y}) scale(${k})`}><path d="M-26 62c0-34 10-46 26-46s26 12 26 46z" fill={c} /><circle r="19" fill="#b87850" /><path d="M-20 0c-2-22 10-26 20-26s22 4 20 26c-6-10-12-13-20-13S-14-10-20 0z" fill={INK} /><circle cx="-6" cy="3" r="2" /><circle cx="6" cy="3" r="2" /><path d="M-5 9q5 5 10 0" fill="none" stroke={INK} strokeWidth="2" /></g>;
}
const Table = () => <g fill={WOOD}><rect x="80" y="270" width="480" height="22" rx="5" /><path d="M110 292h22v84h-22zM508 292h22v84h-22z" /></g>;
const Tube = ({ x, name, v, fill = 0.55, at = 0 }: { x: number; name: string; v: string; fill?: number; at?: number }) => (
  <g><rect x={x - 15} y="60" width="30" height="210" rx="15" fill={W} stroke={INK} strokeWidth="3" /><circle cx={x} cy="282" r="26" fill={RED} stroke={INK} strokeWidth="3" />
    <rect className="rise-y" style={d(at)} x={x - 7} y={262 - 180 * fill} width="14" height={180 * fill + 12} rx="6" fill={RED} />
    <T x={x} y={340} s={26} b={700}>{v}</T><T x={x} y={368} s={19} c={SOFT}>{name}</T></g>);
const Particles = ({ hot }: { hot?: boolean }) => <g>{list(20).map((i) => {
  const x = 175 + (i % 5) * 58, y = 90 + Math.floor(i / 5) * 48;
  return <circle key={i} className={hot ? "zoom-about" : "shiver"} style={{ ...d(-(i * 0.37) % 2), "--x": `${((i * 47) % 48) - 24}px`, "--y": `${((i * 31) % 44) - 22}px` } as CSSProperties} cx={x} cy={y} r="14" fill={hot ? RED : BLUE} />;
})}</g>;
const Target = ({ darts }: { darts: [number, number][] }) => <g>
  {[150, 118, 86, 54, 22].map((r, i) => <circle key={r} cx="320" cy="195" r={r} fill={i % 2 ? W : RED} stroke={INK} strokeWidth="1.5" />)}
  {darts.map(([x, y], i) => <g key={i} className="dart" style={d(0.3 + i * 0.35)}><circle cx={320 + x} cy={195 + y} r="9" fill={YEL} stroke={INK} strokeWidth="3" /></g>)}</g>;
const Road = ({ v, x, to, ta }: { v: string; x: number; to: number; ta: boolean }) => <g>
  <rect x="40" y="225" width="560" height="52" rx="12" fill="#4a5478" /><path d="M60 251h520" stroke={W} strokeWidth="4" strokeDasharray="22 18" />
  {[["1.86", 90], ["1.87", 550]].map(([t, p]) => <g key={t}><path d={`M${p} 225V70`} stroke={INK} strokeWidth="5" /><rect x={Number(p) - 46} y="28" width="92" height="44" rx="8" fill={GRN} /><T x={Number(p)} y={58} s={25} c={W} b={700}>{t}</T></g>)}
  <path d="M320 212v78" stroke={YEL} strokeWidth="5" /><T x={320} y={320} s={19} c={SOFT}>{ta ? "நடுவில் 1.865" : "middle 1.865"}</T>
  <g className="walk" style={{ "--from": `${x - to}px` } as CSSProperties}><Child x={to} y={175} c={BLUE} k={0.95} /><rect x={to - 42} y="88" width="84" height="36" rx="18" fill={YEL} /><T x={to} y={113} s={21} b={700}>{v}</T></g>
</g>;
const Wave = ({ y, n, amp, c }: { y: number; n: number; amp: number; c: string }) => {
  let p = `M210 ${y}`; const w = 380 / n;
  for (let i = 0; i < n; i++) p += `q${w / 4} ${-amp * 2} ${w / 2} 0t${w / 2} 0`;
  return <path d={p} className="draw-line" pathLength={1} fill="none" stroke={c} strokeWidth={n > 30 ? 2 : 4} />;
};
const ClockFace = ({ x, m, name, v, bg }: { x: number; m: number; name: string; v: string; bg: string }) => <g>
  <circle cx={x} cy="160" r="100" fill={bg} stroke={INK} strokeWidth="6" />
  {list(12).map((i) => <path key={i} d={`M${x} 70v12`} stroke={INK} strokeWidth="4" transform={`rotate(${i * 30} ${x} 160)`} />)}
  <path d={`M${x} 160v-50`} stroke={INK} strokeWidth="9" strokeLinecap="round" transform={`rotate(${m / 2} ${x} 160)`} />
  <path d={`M${x} 160v-74`} stroke={RED} strokeWidth="5" strokeLinecap="round" transform={`rotate(${(m % 60) * 6} ${x} 160)`} />
  <circle cx={x} cy="160" r="7" fill={INK} /><T x={x} y={305} s={27} b={700}>{v}</T><T x={x} y={334} s={20} c={SOFT}>{name}</T></g>;
const Flame = ({ x, y, k = 1 }: { x: number; y: number; k?: number }) => <g transform={`translate(${x} ${y}) scale(${k})`}><g className="flicker"><path d="M0 0c-24 0-30-20-20-38 6-10 14-14 14-32 16 12 30 28 28 48 0 14-10 22-22 22z" fill="#f28a1c" /><path d="M1 0c-12 0-14-11-9-20 3-6 7-8 8-16 8 8 13 16 12 24 0 8-5 12-11 12z" fill={YEL} /></g></g>;

const units: Art[] = [
  (ta) => <><Table />
    {list(6).map((i) => <Pop key={i} at={0.2 + i * 0.25}><path d={`M${80 + i * 80} 180q40-52 80 0`} fill={SKY} stroke={BLUE} strokeWidth="5" /></Pop>)}
    {list(8).map((i) => <Pop key={i} at={2 + i * 0.2}><path d={`M${80 + i * 60} 262q30-44 60 0`} fill="#fff3c4" stroke="#c99700" strokeWidth="5" /></Pop>)}
    <T x={320} y={110} s={28} c={BLUE} b={700}>{ta ? "அப்பா: 6 சாண்" : "Appa: 6 hand spans"}</T><Pop at={3.6}><T x={320} y={336} s={28} c="#8a6500" b={700}>{ta ? "கவி: 8 சாண்" : "Kavi: 8 hand spans"}</T></Pop></>,
  (ta) => <><Table /><Child x={190} y={95} c={BLUE} k={1.25} /><Child x={450} y={110} c={YEL} k={1} />
    <g className="slide-in"><rect x="80" y="222" width="480" height="46" rx="6" fill={YEL} stroke={INK} strokeWidth="3" />{list(25).map((i) => <path key={i} d={`M${80 + i * 20} 222v${i % 5 ? 12 : 22}`} stroke={INK} strokeWidth="2.5" />)}</g>
    <Pop at={1.2}><T x={320} y={346} s={34} b={700}>120 {ta ? "செ.மீ." : "cm"}</T></Pop></>,
  (ta) => <><T x={60} y={92} a="start" s={26} b={700}>{ta ? "10 அடி" : "10 feet"}</T><rect className="grow-x" x="60" y="108" width="158" height="36" rx="18" fill={BLUE} /><Pop at={1}><T x={236} y={134} a="start">3.05 m</T></Pop>
    <T x={60} y={222} a="start" s={26} b={700}>{ta ? "10 மீட்டர்" : "10 metres"}</T><rect className="grow-x" style={d(0.9)} x="60" y="238" width="520" height="36" rx="18" fill={YEL} />
    <Pop at={2.2}><T x={320} y={345} s={27} c={RED} b={700}>{ta ? "எண் ஒன்று, நீளம் வேறு!" : "Same number, different length!"}</T></Pop></>,
  (ta) => <>{([["m", "metre", "மீட்டர்"], ["kg", "kilogram", "கிலோகிராம்"], ["s", "second", "வினாடி"], ["K", "kelvin", "கெல்வின்"], ["A", "ampere", "ஆம்பியர்"], ["mol", "mole", "மோல்"], ["cd", "candela", "கேண்டெலா"]]).map(([s, en, t], i) => {
    const x = i < 4 ? 92 + i * 152 : 168 + (i - 4) * 152, y = i < 4 ? 50 : 215;
    return <Pop key={s} at={0.2 + i * 0.35}><rect x={x - 66} y={y} width="132" height="140" rx="18" fill={[SKY, "#fff3c4", "#e2f6ec", "#fdebe8"][i % 4]} /><T x={x} y={y + 74} s={48} b={700}>{s}</T><T x={x} y={y + 116} s={ta ? 17 : 20} c={SOFT}>{ta ? t : en}</T></Pop>;
  })}</>,
];
const temperature: Art[] = [
  (ta) => <><rect x="130" y="50" width="330" height="230" rx="22" fill="#e3f4ff" stroke="#8cc3ea" strokeWidth="5" /><Particles /><g transform="translate(150 0)"><Tube x={400} name={ta ? "பனிக்கட்டி" : "ice"} v="0°C" fill={0.08} /></g></>,
  (ta) => <><rect x="130" y="50" width="330" height="230" rx="22" fill="#fff0e6" stroke="#f2a55e" strokeWidth="5" /><Particles hot />{[210, 295, 380].map((x) => <Flame key={x} x={x} y={375} />)}<g transform="translate(150 0)"><Tube x={400} name={ta ? "சூடு" : "hot"} v="90°C" fill={0.9} /></g></>,
  (ta) => <><path d="M60 190h520v110q0 14-14 14H74q-14 0-14-14z" fill="#dff0ff" /><Tube x={140} name={ta ? "செல்சியஸ்" : "Celsius"} v="37°C" /><Tube x={320} name={ta ? "ஃபாரன்ஹீட்" : "Fahrenheit"} v="98.6°F" at={0.5} /><Tube x={500} name={ta ? "கெல்வின்" : "Kelvin"} v="310 K" at={1} /></>,
  (ta) => <>{[[0, 90], [27, 230], [100, 550]].map(([c, x], i) => <g key={c}><circle cx={x} cy="120" r="9" fill={BLUE} /><T x={x} y={92} s={28} b={700}>{c}°C</T><Pop at={0.5 + i * 0.8}><path d={`M${x} 138v96m-9-12l9 14 9-14`} fill="none" stroke={GRN} strokeWidth="5" /><T x={x + 14} y={192} a="start" s={22} c={GRN} b={700}>+273</T><circle cx={x} cy="262" r="9" fill={RED} /><T x={x} y={304} s={28} b={700}>{c + 273} K</T></Pop></g>)}
    <path d="M60 120h520" stroke={BLUE} strokeWidth="4" /><path d="M60 262h520" stroke={RED} strokeWidth="4" /><T x={320} y={360} s={26} b={700}>{ta ? "K = C + 273" : "K = C + 273"}</T></>,
];
const loop = "M150 300V90H490V300Z";
const current: Art[] = [
  (ta) => <><path d="M60 110h300v-26h40v26h44v66h-54v-22H60z" fill="#9aa6c8" stroke={INK} strokeWidth="4" /><path d="M360 60h80" stroke={INK} strokeWidth="10" strokeLinecap="round" />
    {list(9).map((i) => <circle key={i} className="drip" style={d(-i * 0.13)} cx={408 + (i % 3) * 9} cy="184" r="8" fill={BLUE} />)}
    <path d="M330 270h180l-20 100H350z" fill="#bcd6ff" stroke={INK} strokeWidth="4" /><T x={164} y={250} s={ta ? 22 : 25} b={700}>{ta ? "ஒவ்வொரு வினாடியும்" : "How much water"}</T><T x={164} y={284} s={ta ? 22 : 25} b={700}>{ta ? "எவ்வளவு நீர்?" : "every second?"}</T></>,
  (ta) => <><rect x="30" y="140" width="580" height="86" rx="43" fill="#f7e3c8" stroke={WOOD} strokeWidth="5" />
    {list(8).map((i) => <g key={i} className="flow" style={d(-i * 0.5)}><circle cx="70" cy="183" r="17" fill={BLUE} /><T x={70} y={191} s={24} c={W} b={700}>−</T></g>)}
    <path d="M320 90v186" stroke={RED} strokeWidth="6" strokeDasharray="12 8" /><T x={320} y={76} s={25} c={RED} b={700}>{ta ? "இங்கே எண்ணுங்கள்" : "count here"}</T><T x={320} y={322} s={26} b={700}>{ta ? "ஒரு வினாடியில் எவ்வளவு?" : "how much in one second?"}</T></>,
  (ta) => <>{list(5).map((b) => <g key={b}><rect x={42 + b * 114} y="110" width="98" height="130" rx="14" fill={SKY} stroke={BLUE} strokeWidth="3" /><T x={91 + b * 114} y={270} s={20} c={SOFT}>{ta ? `வினாடி ${b + 1}` : `second ${b + 1}`}</T>
    {[0, 1].map((k) => <g key={k} className="drop-in" style={d(0.3 + (k * 5 + b) * 0.22)}><circle cx={91 + b * 114} cy={148 + k * 54} r="22" fill={YEL} stroke={INK} strokeWidth="3" /><T x={91 + b * 114} y={155 + k * 54} s={18} b={700}>1 C</T></g>)}</g>)}
    <T x={320} y={72} s={25} b={700}>{ta ? "10 C, 5 வினாடி" : "10 C in 5 seconds"}</T><Pop at={2.8}><T x={320} y={340} s={32} c={BLUE} b={700}>I = 10 ÷ 5 = 2 A</T></Pop></>,
  (ta) => <><path d={loop} fill="none" stroke={WOOD} strokeWidth="9" strokeLinejoin="round" />
    {list(10).map((i) => <circle key={i} className="round" style={{ ...d(-i * 0.8), offsetPath: `path("${loop}")` } as CSSProperties} r="9" fill={BLUE} />)}
    <rect x="270" y="272" width="100" height="56" rx="8" fill={GRN} stroke={INK} strokeWidth="3" /><T x={320} y={309} s={26} c={W} b={700}>+  −</T><T x={320} y={360} s={21} c={SOFT}>{ta ? "மின்கலம்" : "battery"}</T>
    <circle cx="150" cy="190" r="38" fill={W} stroke={INK} strokeWidth="4" /><T x={150} y={201} s={32} b={700}>A</T><T x={134} y={252} s={21} c={SOFT} a="end">{ta ? "அம்மீட்டர்" : "ammeter"}</T>
    <circle className="glow" cx="490" cy="190" r="66" fill={YEL} opacity=".55" /><circle cx="490" cy="190" r="32" fill="#fff3c4" stroke={INK} strokeWidth="4" /><path d="M470 170l40 40M510 170l-40 40" stroke={INK} strokeWidth="3" /><T x={556} y={250} s={21} c={SOFT}>{ta ? "விளக்கு" : "lamp"}</T></>,
];
const moleLight: Art[] = [
  (ta) => <><rect x="100" y="70" width="440" height="220" rx="24" fill="#cdb894" />{list(12).map((i) => <Pop key={i} at={0.2 + i * 0.16}><ellipse cx={155 + (i % 4) * 110} cy={112 + Math.floor(i / 4) * 68} rx="24" ry="30" fill="#fff7ea" stroke="#a88a5a" strokeWidth="3" /></Pop>)}<Pop at={2.3}><T x={320} y={345} s={32} b={700}>{ta ? "1 டஜன் = 12" : "1 dozen = 12"}</T></Pop></>,
  (ta) => <><path d="M210 110q110-46 220 0 46 90 10 180-120 34-240 0-36-90 10-180z" fill={SKY} stroke={BLUE} strokeWidth="5" /><path d="M250 98q70 26 140 0l-12-34H262z" fill={BLUE} />
    {list(90).map((i) => <circle key={i} className="shiver" style={d(-(i * 0.21) % 2)} cx={222 + (i % 15) * 14} cy={146 + Math.floor(i / 15) * 25} r="4.5" fill={i % 3 ? BLUE : RED} />)}
    <Pop at={0.8}><T x={320} y={358} s={32} b={700}>{ta ? "1 மோல்" : "1 mole"} = 6.023 × 10²³</T></Pop></>,
  (ta) => <><path className="glow" d="M210 176L560 70v230L210 214z" fill={YEL} opacity=".75" /><path d="M70 172h96l44-20v86l-44-20H70z" fill={INK} /><rect x="96" y="160" width="26" height="12" rx="4" fill={RED} />
    <Child x={575} y={175} c={RED} k={0.9} /><Child x={150} y={305} c={GRN} k={0.9} /><T x={400} y={345} s={25} b={700}>{ta ? "முன்னால்: பிரகாசம்" : "in front: bright"}</T><T x={240} y={270} s={23} c={SOFT} b={700}>{ta ? "பக்கத்தில்: மங்கல்" : "at the side: dim"}</T></>,
  (ta) => <><rect width="640" height="400" fill={INK} /><circle className="glow" cx="320" cy="130" r="120" fill={YEL} opacity=".3" /><circle className="glow" cx="320" cy="130" r="70" fill={YEL} opacity=".4" />
    <rect x="292" y="182" width="56" height="130" rx="6" fill="#fff7ea" /><path d="M320 182v-18" stroke={INK} strokeWidth="4" /><Flame x={320} y={170} /><T x={320} y={360} s={32} c={W} b={700}>{ta ? "சுமார் 1 கேண்டெலா (cd)" : "about 1 candela (cd)"}</T></>,
];
const C = [300, 215] as const, R = 135;
const angles: Art[] = [
  (ta) => <>{([["up", -22, 16, "#aab4cf"], ["down", 22, -16, "#c9d1e6"]] as const).map(([k, turn, drop, c]) => <g key={k} className={`blade ${k}`}><g transform={`rotate(${turn} 190 215)`}>
      <path d={`M196 215L118 ${215 + drop}`} stroke={RED} strokeWidth="16" strokeLinecap="round" /><circle cx="84" cy={215 + drop * 1.4} r="34" fill="none" stroke={RED} strokeWidth="15" />
      <path d={`M176 ${215 + drop}L590 215H176z`} fill={c} stroke={INK} strokeWidth="3" strokeLinejoin="round" /></g></g>)}
    <circle cx="190" cy="215" r="10" fill={INK} /><Pop at={0.8}><path d={arc(190, 215, 150, -0.36, 0.36)} fill="none" stroke={BLUE} strokeWidth="6" /><T x={456} y={224} s={ta ? 24 : 28} c={BLUE} b={700}>{ta ? "தளக் கோணம்" : "plane angle"}</T></Pop></>,
  (ta) => <><circle cx={C[0]} cy={C[1]} r={R} fill={W} stroke="#b9c3de" strokeWidth="6" /><path d={`M${C[0]} ${C[1]}H${C[0] + R}`} stroke={RED} strokeWidth="7" /><T x={C[0] + 66} y={C[1] + 30} s={21} c={RED} b={700}>{ta ? "ஆரம்" : "radius"}</T>
    <path className="draw-line" pathLength={1} style={d(0.6)} d={arc(C[0], C[1], R, 0, 1)} fill="none" stroke={RED} strokeWidth="9" /><T x={C[0] + R + 26} y={C[1] - 62} s={21} c={RED} a="start" b={700}>{ta ? "அதே நூல்" : "same thread"}</T>
    <Pop at={2}><path d={`M${C[0]} ${C[1]}L${C[0] + R * Math.cos(1)} ${C[1] - R * Math.sin(1)}`} stroke={BLUE} strokeWidth="5" /><path d={arc(C[0], C[1], 42, 0, 1)} fill="none" stroke={BLUE} strokeWidth="6" /><T x={C[0]} y={382} s={28} c={BLUE} b={700}>{ta ? "1 ரேடியன் ≈ 57°" : "1 radian ≈ 57°"}</T></Pop></>,
  (ta) => <>{[[0, 1, RED], [1, 2, BLUE], [2, 3, GRN], [3, Math.PI, "#c99700"]].map(([a, b, c], i) => <path key={i} className="draw-line" pathLength={1} style={d(0.3 + i * 0.7)} d={arc(320, 275, 190, a as number, b as number)} fill="none" stroke={c as string} strokeWidth="14" />)}
    <path d="M130 275h380" stroke={INK} strokeWidth="4" />{([[0.5, "1", RED], [1.5, "2", BLUE], [2.5, "3", GRN]] as const).map(([a, t, c]) => <T key={t} x={320 + 150 * Math.cos(a)} y={283 - 150 * Math.sin(a)} s={30} c={c} b={700}>{t}</T>)}<T x={178} y={262} s={20} c="#8a6500" b={700}>0.14</T>
    <Pop at={3}><T x={320} y={340} s={32} b={700}>{ta ? "π ரேடியன் = 180°" : "π radian = 180°"}</T></Pop></>,
  (ta) => <><g transform="translate(-120 0)"><g className="sway"><path d="M320 345L236 160h168z" fill="#e0a45a" stroke="#9a6628" strokeWidth="4" /><path d="M320 345L292 160M320 345l28-185M262 218h116M286 270h68" stroke="#9a6628" strokeWidth="3" /><circle cx="285" cy="130" r="46" fill="#ffb3c4" /><circle cx="355" cy="130" r="46" fill="#fff0c9" /><circle cx="320" cy="82" r="46" fill="#bfe6d4" /></g>
    <Pop at={0.7}><path d="M430 320L340 338" stroke={BLUE} strokeWidth="5" /><T x={440} y={314} a="start" s={26} c={BLUE} b={700}>{ta ? "திண்மக் கோணம்" : "solid angle"}</T><T x={440} y={344} a="start" s={21} c={SOFT}>{ta ? "அலகு: ஸ்டிரேடியன் (sr)" : "unit: steradian (sr)"}</T></Pop></g></>,
];
const clocks: Art[] = [
  (ta) => <><path d="M170 340L240 50h160l70 290" fill="none" stroke={GRN} strokeWidth="12" strokeLinejoin="round" /><g className="swing"><path d="M290 54v190M350 54v190" stroke={INK} strokeWidth="4" /><rect x="276" y="242" width="88" height="14" rx="4" fill={WOOD} /><Child x={320} y={180} c={YEL} k={0.95} /></g><T x={320} y={384} s={26} b={700}>{ta ? "1, 2, 3, 4 … எண்ணுங்கள்" : "1, 2, 3, 4 … count"}</T></>,
  (ta) => <>{([[90, 3, 30, WOOD, "Swing", "ஊஞ்சல்"], [200, 16, 22, BLUE, "Quartz", "குவார்ட்ஸ்"], [310, 60, 22, RED, "Atom", "அணு"]] as const).map(([y, n, a, c, en, t], i) => <g key={en}><T x={44} y={y + 8} a="start" s={27} b={700} c={c}>{ta ? t : en}</T><g style={d(i * 0.7)}><Wave y={y} n={n} amp={a} c={c} /></g></g>)}<T x={400} y={376} s={21} c={SOFT}>{ta ? "அதே நேரத்தில், அதிக அதிர்வுகள்" : "more vibrations in the same time"}</T></>,
  (ta) => <><circle cx="230" cy="200" r="150" fill="#5aa9e6" stroke={INK} strokeWidth="4" /><g className="spin" style={{ transformOrigin: "230px 200px" }}>{list(24).map((i) => <path key={i} d={`M230 200L${(230 + 150 * Math.cos((i * Math.PI) / 12)).toFixed(1)} ${(200 + 150 * Math.sin((i * Math.PI) / 12)).toFixed(1)}`} stroke={W} strokeWidth="2.5" />)}<path d={`M230 200L380 200A150 150 0 0 0 ${(230 + 150 * Math.cos(Math.PI / 12)).toFixed(1)} ${(200 - 150 * Math.sin(Math.PI / 12)).toFixed(1)}Z`} fill={YEL} /></g>
    <circle className="glow" cx="575" cy="80" r="42" fill={YEL} /><T x={410} y={190} a="start" s={27} b={700}>360° ÷ 24 = 15°</T><T x={410} y={230} a="start" s={22} c={SOFT}>{ta ? "ஒரு துண்டு = 1 மணி" : "one slice = 1 hour"}</T></>,
  (ta) => <><ClockFace x={170} m={720} v="12:00" name={ta ? "கிரீன்விச், நண்பகல்" : "Greenwich, noon"} bg="#fff7d6" /><Pop at={0.8}><path d="M285 160h64m-14-12l16 12-16 12" fill="none" stroke={GRN} strokeWidth="6" /><T x={318} y={132} s={23} c={GRN} b={700}>+5:30</T></Pop><Pop at={1.4}><ClockFace x={470} m={1050} v="5:30" name={ta ? "இந்தியா, மாலை" : "India, evening"} bg="#ffe0c2" /></Pop></>,
];
const accuracy: Art[] = [
  (ta) => <><Pop><path d="M250 66h140l14 114H236z" fill="#fff7ea" stroke={INK} strokeWidth="4" /><T x={320} y={118} s={21} c={SOFT}>{ta ? "சர்க்கரை" : "sugar"}</T><T x={320} y={154} s={30} b={700}>500 g</T></Pop><path d="M190 184h260v16H190zM214 200h212l24 96H190z" fill="#8b97bd" stroke={INK} strokeWidth="4" /><rect x="258" y="222" width="124" height="52" rx="8" fill={INK} /><Pop at={0.9}><T x={320} y={259} s={34} c={YEL} b={700}>480 g</T></Pop><Pop at={1.8}><T x={320} y={352} s={29} c={RED} b={700}>{ta ? "பிழை = 500 − 480 = 20 g" : "error = 500 − 480 = 20 g"}</T></Pop></>,
  (ta) => <><Target darts={[[-6, -4], [9, 3], [0, 12], [-12, 8], [6, -13]]} /><T x={320} y={384} s={26} c={GRN} b={700}>{ta ? "துல்லியம் ✓  நுட்பம் ✓" : "accurate ✓  precise ✓"}</T></>,
  (ta) => <><Target darts={[[82, 62], [96, 70], [88, 82], [74, 76], [100, 54]]} /><T x={320} y={384} s={26} c={RED} b={700}>{ta ? "துல்லியம் ✗  நுட்பம் ✓" : "accurate ✗  precise ✓"}</T></>,
  (ta) => <><Target darts={[[-105, -62], [96, -52], [42, 112], [-78, 82], [28, -128]]} /><T x={320} y={384} s={26} c={RED} b={700}>{ta ? "துல்லியம் ✗  நுட்பம் ✗" : "accurate ✗  precise ✗"}</T></>,
];
const Tiles = ({ from, y, c, bg, note }: { from: number; y: number; c: string; bg: string; note: string }) => <g>{list(5).map((i) => <Pop key={i} at={0.2 + (from + i) * 0.18}><rect x={22 + i * 66} y={y} width="56" height="66" rx="12" fill={bg} stroke={c} strokeWidth="3" /><T x={50 + i * 66} y={y + 46} s={36} c={c} b={700}>{from + i}</T></Pop>)}<Pop at={0.6 + from * 0.2}><T x={358} y={y + 43} a="start" s={23} c={c} b={700}>{note}</T></Pop></g>;
const rounding: Art[] = [
  (ta) => <><path d="M190 200h260q0 130-60 150H250q-60-20-60-150z" fill="#b8683a" stroke={INK} strokeWidth="4" /><ellipse cx="320" cy="200" rx="130" ry="24" fill="#7c2f14" stroke={INK} strokeWidth="4" />
    {[270, 320, 370].map((x, i) => <path key={x} className="steam" style={d(-i * 0.7)} d={`M${x} 160q-14-20 0-40t0-40`} fill="none" stroke="#a9b3cf" strokeWidth="6" strokeLinecap="round" />)}
    <g className="pour"><path d="M480 128l92-52" stroke={SOFT} strokeWidth="10" strokeLinecap="round" /><ellipse cx="458" cy="138" rx="30" ry="15" fill="#c9d1e6" stroke={INK} strokeWidth="3" /><ellipse cx="458" cy="133" rx="20" ry="8" fill={W} /></g>
    <T x={130} y={120} s={28} b={700}>{ta ? "சுமார்" : "about"}</T><T x={130} y={152} s={28} b={700}>{ta ? "ஒரு கரண்டி" : "one spoon"}</T></>,
  (ta) => <Road v="1.864" x={274} to={90} ta={ta} />,
  (ta) => <Road v="1.868" x={458} to={550} ta={ta} />,
  (ta) => <><T x={22} y={62} a="start" s={27} b={700}>{ta ? "அடுத்த இலக்கம்" : "The next digit is"}</T><Tiles from={0} y={90} c={BLUE} bg={SKY} note={ta ? "மாற்ற வேண்டாம்" : "stay the same"} /><Tiles from={5} y={210} c={GRN} bg="#e2f6ec" note={ta ? "ஒன்றைக் கூட்டுங்கள்" : "go up by one"} /></>,
];
export const measurementArt: Record<string, Art[]> = { "measurement-units": units, "measurement-temperature": temperature, "measurement-current": current, "measurement-mole-light": moleLight, "measurement-angles": angles, "measurement-clocks": clocks, "measurement-accuracy": accuracy, "measurement-rounding": rounding };
