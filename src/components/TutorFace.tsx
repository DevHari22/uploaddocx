import type { VoiceId } from "@/lib/speech";

/** The cartoon teacher of the chat. Every voice has its own character. Flat shapes with soft shading, no outlines. */
export type Mood = "idle" | "listen" | "think" | "talk";
const INK = "#2a2140";
const LOOK: Record<VoiceId, { back: string; skin: string; shade: string; hair: string; shine: string; cloth: string; fold: string; trim: string }> = {
  meena: { back: "#ffd3c9", skin: "#d2956a", shade: "#b87850", hair: "#33212f", shine: "#573a4d", cloth: "#e23d58", fold: "#bd2a4a", trim: "#ffc742" },
  nila: { back: "#bfeee2", skin: "#e4ae85", shade: "#cc906a", hair: "#4a2b2a", shine: "#704543", cloth: "#0f9c85", fold: "#0b7d70", trim: "#fff0c4" },
  gokul: { back: "#cbdcff", skin: "#c0835a", shade: "#a56944", hair: "#261f30", shine: "#463b57", cloth: "#4468f5", fold: "#3150d2", trim: "#ffffff" },
  arun: { back: "#ffe0a3", skin: "#d99d72", shade: "#bf8159", hair: "#3b2722", shine: "#634338", cloth: "#f08a24", fold: "#cf6c12", trim: "#fff3da" },
};

export function TutorFace({ who = "meena", mood = "idle", size = 40, plain }: { who?: VoiceId; mood?: Mood; size?: number; /** Without the round background. */ plain?: boolean }) {
  const c = LOOK[who], woman = who === "meena" || who === "nila", glasses = who === "nila" || who === "arun";
  const pen = { fill: "none", strokeLinecap: "round", strokeLinejoin: "round" } as const;
  return (
    <svg className={`face toon-${mood} ${plain ? "plain" : ""}`} width={size} height={size} viewBox="0 0 120 120" aria-hidden="true">
      {!plain && <rect width="120" height="120" fill={c.back} />}
      {/* hair behind the head */}
      {who === "meena" && <g fill={c.hair}><path d="M29 54C24 16 96 16 91 54L93 80C82 88 38 88 27 80Z" /><path d="M86 68C101 76 101 92 96 104C92 111 82 108 83 99C85 88 82 80 77 76Z" /><path d="M85 82C90 82 94 84 97 87M84 92C89 92 93 94 96 97" {...pen} stroke={c.shine} strokeWidth="2.500" /></g>}
      {who === "nila" && <path d="M27 56C20 11 100 11 93 56C94 70 100 79 95 88C80 95 40 95 25 88C20 79 26 70 27 56Z" fill={c.hair} />}
      {/* neck and clothes */}
      <path d="M49 74h22v20c0 10-22 10-22 0z" fill={c.shade} />
      <path d="M9 124C11 101 31 94 48 91C52 103 68 103 72 91C89 94 109 101 111 124Z" fill={c.cloth} />
      <path d="M26 124C26 115 27 110 30 106M94 124C94 115 93 110 90 106" {...pen} stroke={c.fold} strokeWidth="3" />
      {who === "meena" && <><path d="M72 91C84 93 95 97 102 105L50 124H20C38 113 61 105 72 91Z" fill={c.trim} /><path d="M77 95C69 108 48 117 34 124" {...pen} stroke="#f0a51e" strokeWidth="2.500" /></>}
      {who === "nila" && <path d="M45 91.500C47 111 73 111 75 91.500" {...pen} stroke={c.trim} strokeWidth="5" />}
      {who === "gokul" && <><path d="M48 89L60 105L47 113L38 93.500Z" fill={c.trim} /><path d="M72 89L60 105L73 113L82 93.500Z" fill={c.trim} /><path d="M60 105V124" {...pen} stroke={c.fold} strokeWidth="2.500" /></>}
      {who === "arun" && <><path d="M52 99h16v25H52z" fill={c.trim} /><path d="M60 107v.1M60 116v.1" {...pen} stroke={c.fold} strokeWidth="4" /></>}
      <g className="face-head">
        <circle cx="30.500" cy="58" r="7.500" fill={c.skin} /><circle cx="89.500" cy="58" r="7.500" fill={c.skin} /><circle cx="30" cy="58.500" r="3.500" fill={c.shade} /><circle cx="90" cy="58.500" r="3.500" fill={c.shade} />
        <path d="M31 48C31 23 89 23 89 48V59C89 79 74 89 60 89C46 89 31 79 31 59Z" fill={c.skin} />
        {who === "arun" && <path d="M31 58C34 66 41 67 47 70C52 65 68 65 73 70C79 67 86 66 89 58C89 79 74 89 60 89C46 89 31 79 31 58Z" fill={c.hair} opacity=".28" />}
        {/* hair in front */}
        {who === "meena" && <><path d="M29 55C24 14 96 14 91 55C87 41 76 36 60 30C44 36 33 41 29 55Z" fill={c.hair} /><path d="M40 28C45 23 50 21 56 20.500" {...pen} stroke={c.shine} strokeWidth="3.500" /><g fill="#fff"><circle cx="85" cy="25" r="5.500" /><circle cx="93" cy="33" r="5.500" /><circle cx="96" cy="43" r="5.500" /></g><g fill="#ffdc7a"><circle cx="85" cy="25" r="1.800" /><circle cx="93" cy="33" r="1.800" /><circle cx="96" cy="43" r="1.800" /></g></>}
        {who === "nila" && <><path d="M28 58C20 11 100 11 92 58C89 46 85 41 81 36C68 45 50 46 40 37C34 42 31 48 28 58Z" fill={c.hair} /><path d="M38 28C44 22 51 20 58 20" {...pen} stroke={c.shine} strokeWidth="3.500" /></>}
        {who === "gokul" && <><path d="M29 52C20 33 33 14 55 17C76 8 101 24 91 52C89 44 86 40 82 36C70 40 56 38 47 31C42 39 34 42 29 52Z" fill={c.hair} /><path d="M43 24C50 20 57 21 64 20" {...pen} stroke={c.shine} strokeWidth="3.500" /></>}
        {who === "arun" && <><path d="M29 53C19 46 22 31 32 30C31 18 47 12 54 18C61 8 77 11 79 20C91 18 99 31 92 37C98 43 95 50 91 53C89 44 83 38 75 39C66 42 54 42 45 39C37 39 32 44 29 53Z" fill={c.hair} /><path d="M37 29C39 24 44 22 48 23M62 18C66 15 71 16 73 19" {...pen} stroke={c.shine} strokeWidth="3.200" /></>}
        {/* face */}
        <g className="face-brow" {...pen} stroke={c.hair} strokeWidth={woman ? 2.800 : 4}><path d="M40 47.500C43.500 44 49 44 52 46" /><path d="M68 46C71 44 76.500 44 80 47.500" /></g>
        <g className="face-eyes"><g fill="#fff"><ellipse cx="46.500" cy="57" rx="7.500" ry="8" /><ellipse cx="73.500" cy="57" rx="7.500" ry="8" /></g><g className="face-look"><g fill={INK}><circle cx="47.200" cy="57.500" r="5.200" /><circle cx="72.800" cy="57.500" r="5.200" /></g><g fill="#fff"><circle cx="49" cy="55.300" r="1.900" /><circle cx="74.600" cy="55.300" r="1.900" /></g></g>{woman && <path d="M38.500 53C40.500 49.500 44 48.300 48 48.800M81.500 53C79.500 49.500 76 48.300 72 48.800" {...pen} stroke={INK} strokeWidth="2.400" />}</g>
        {glasses && <g {...pen} stroke={who === "nila" ? "#b3264a" : "#3a2f55"} strokeWidth="2.600"><circle cx="46.500" cy="57" r="11.500" fill="#fff" fillOpacity=".14" /><circle cx="73.500" cy="57" r="11.500" fill="#fff" fillOpacity=".14" /><path d="M58 56Q60 54.500 62 56" /></g>}
        {woman && <><circle cx="60" cy="41" r="2.600" fill="#c4143c" /><circle cx="29.500" cy="69" r="3.800" fill="#ffc742" /><circle cx="90.500" cy="69" r="3.800" fill="#ffc742" /></>}
        <g fill="#ff6f61" opacity=".34"><ellipse cx="38.500" cy="69.500" rx="5.500" ry="3.600" /><ellipse cx="81.500" cy="69.500" rx="5.500" ry="3.600" /></g>
        <path d="M57.500 66Q60 68.500 62.500 66" {...pen} stroke={c.shade} strokeWidth="3" />
        {who === "gokul" && <path d="M47.500 73.500C51 68.500 57 68.500 60 70.500C63 68.500 69 68.500 72.500 73.500C68 74.500 63 74 60 73C57 74 52 74.500 47.500 73.500Z" fill={c.hair} />}
        {mood === "talk" ? <g className="face-mouth"><path d="M50 74.500C55 73.500 65 73.500 70 74.500C70 86.500 50 86.500 50 74.500Z" fill="#7a1a2e" /><path d="M54.500 81C58 78.500 62 78.500 65.500 81C62 84.500 58 84.500 54.500 81Z" fill="#ff7d74" /></g>
          : mood === "think" ? <path d="M55 78.500Q60 75.500 65.500 78" {...pen} stroke="#7a1a2e" strokeWidth="3" />
          : <path d="M49.500 74.500C54 75.500 66 75.500 70.500 74.500C68.500 85 51.500 85 49.500 74.500Z" fill="#fff" />}
      </g>
      {/* a hand behind the ear, a finger on the chin */}
      {mood === "listen" && <g className="face-hand" fill={c.skin} stroke={c.shade} strokeWidth="2" strokeLinejoin="round"><path d="M92 84C89 70 91 57 96 50C99 46 104 49 102 54L100 61C106 59 109 64 107 69C106 77 104 81 104 90Z" /></g>}
      {mood === "think" && <g className="face-hand" fill={c.skin} stroke={c.shade} strokeWidth="2" strokeLinejoin="round"><path d="M70 107C66 100 68 94 74 93L73 86C73 81 80 81 80 86L81 93C88 94 90 100 86 108Z" /></g>}
    </svg>
  );
}
