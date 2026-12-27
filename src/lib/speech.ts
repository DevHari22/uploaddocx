import { sayEnglish } from "./voice";

/** Voices of the live tutor (Sarvam, Bulbul v4 Flash). Each one has an English and a Tamil speaker. */
export const VOICES = [
  { id: "meena", name: "Meena", kind: "female", en: "aparna_en_edtech", ta: "meenakshi_ta_narration" },
  { id: "nila", name: "Nila", kind: "female", en: "simran_en_edtech", ta: "nila_ta_customer" },
  { id: "gokul", name: "Gokul", kind: "male", en: "kalpit_en_edtech", ta: "gokul_ta_narration" },
  { id: "arun", name: "Arun", kind: "male", en: "shubh_en_narration_gentle", ta: "arun_ta_customer" },
] as const;
export type VoiceId = (typeof VOICES)[number]["id"];
export const VOICE_IDS = VOICES.map((v) => v.id) as [VoiceId, ...VoiceId[]];

/** Longest question that can be spoken, in seconds. Sarvam takes up to 30. */
export const MAX_SPOKEN = 28;
/** Sound sent to the server: 16-bit, one channel, 16,000 samples a second. */
export const RATE = 16_000;

export const isTamil = (t: string) => /[஀-௿]/.test(t);
const TANGLISH = /\b(oru|enna|yen|en|adhu|idhu|andha|indha|adha|idha|adhan?aa?la|irukku|illa|illai|romba|kammi|adhigamaa?|neenga|unga|naama|namma|appo|ippo|eppadi|epdi|evlo|kooda|mela|keezha|pola|maadhiri|madhiri|dhaan|thaan|panna|pannum|sollunga|\w+(kkum|agum|aagum|kkurom|kirom|udhu|anum|aanga|unga|inga|alaam|ndhu|kku|dhaan)|\w+-(oda|la|aa|um|ku|kku|ai|nu))\b/gi;
/** Tamil in Tamil script, or written in English letters (Tanglish). Both are spoken as Tamil. */
export const isSpokenTamil = (t: string) => isTamil(t) || (t.match(TANGLISH)?.length ?? 0) > 1;
/** At least one Tamil word. */
export const hasTanglish = (t: string) => isTamil(t) || !!t.match(TANGLISH);
/** The tutor's text as a person would say it: without marks for bold, lists and page links. */
export function spokenText(text: string) {
  const ta = isTamil(text);
  const plain = text.replace(/\[page (\d+)\]/gi, ta ? "பக்கம் $1" : "page $1").replace(/\*\*/g, "").replace(/^\s*([-•*]|\d+[.)])\s+/gm, "").replace(/\s+/g, " ").trim();
  return ta ? plain : sayEnglish(plain);
}

/** Takes whole sentences off the front of a text that is still being written. The first pieces are short, so the voice starts early and goes on without a gap. `before` is the number of pieces already taken. */
export function takeSentences(text: string, before: number): [piece: string, rest: string] {
  const least = [25, 80][before] ?? 140;
  for (const m of text.matchAll(/(?<!^\s*\d+)(?<!\n\s*\d+)[.!?।]["”’)*]*\s+|\n+/g)) {
    const end = m.index + m[0].length;
    if (end >= least) return [text.slice(0, end), text.slice(end)];
  }
  return ["", text];
}
