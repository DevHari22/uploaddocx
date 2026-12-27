/** Lists every text the app reads aloud, with the file name of its recording in public/voice.
 *  npx tsx scripts/voice-lines.ts <out.json>   writes the English texts that still need a recording (for make-voice-en.py)
 *  npx tsx scripts/voice-lines.ts              updates src/content/voice.json, the list of recordings the app may use */
import { existsSync, readdirSync, writeFileSync } from "node:fs";
import { allUnits } from "../src/content/units";
import { sayEnglish } from "../src/lib/voice";
import { voiceId } from "../src/lib/voiceId";

export const DIR = process.env.VOICE_DIR ?? "public/voice";
export const readLines = async () => (await allUnits()).flatMap((c) => c.lessons).flatMap((l) => [
  ...l.learn.map((p) => ({ en: p.en.join(" "), ta: p.ta.join(" ") })), ...l.another.scenes.map((s) => ({ en: s.en, ta: s.ta })),
]).flatMap((x) => (["en", "ta"] as const).map((lang) => ({ id: voiceId(lang, x[lang]), lang, say: lang === "en" ? sayEnglish(x.en) : x.ta })));

export async function saveList() {
  const lines = await readLines();
  const files = new Set(existsSync(DIR) ? readdirSync(DIR) : []), wanted = new Set(lines.map((l) => `${l.id}.mp3`));
  const have = [...new Set(lines.filter((l) => files.has(`${l.id}.mp3`)).map((l) => l.id))].sort();
  writeFileSync("src/content/voice.json", `${JSON.stringify(have, null, 1)}\n`);
  const old = [...files].filter((f) => !wanted.has(f));
  for (const lang of ["en", "ta"]) console.log(`${lang}: ${have.filter((i) => i.startsWith(lang)).length} of ${lines.filter((l) => l.lang === lang).length} recorded`);
  if (old.length) console.log(`${old.length} recordings are no longer used and can be deleted: ${old.join(" ")}`);
}
async function main() {
  const out = process.argv[2];
  if (out) writeFileSync(out, JSON.stringify((await readLines()).filter((l) => l.lang === "en" && !existsSync(`${DIR}/${l.id}.mp3`)), null, 1));
  else await saveList();
}
if (process.argv[1]?.includes("voice-lines")) void main();
