/** Records explanations with an OpenAI voice, once. Students then play the saved files, so listening costs nothing.
 *  Run: npm run voice:tamil      (reads OPENAI_API_KEY from .env.local; already recorded texts are skipped)
 *  OpenAI switches this endpoint off on 6 January 2027. The saved files keep working after that. */
import { existsSync, mkdirSync, renameSync, writeFileSync } from "node:fs";
import { DIR, readLines, saveList } from "./voice-lines";

const key = process.env.OPENAI_API_KEY, base = process.env.OPENAI_BASE_URL || "https://api.openai.com/v1";
const lang = process.argv[2] === "en" ? "en" : "ta";
const STYLE = {
  ta: "Speak in natural Tamil as spoken by an educated teacher in Tamil Nadu. Warm, friendly and lively, like explaining to one 13-year-old student sitting beside you. Calm pace, clear words, small pauses between sentences. Say English science words the way Tamil teachers say them. Read symbols as words. Never sound like a news reader or a machine.",
  en: "Speak in warm, friendly Indian English, like a favourite teacher explaining to one 13-year-old student. Calm pace, clear words, small pauses between sentences. Never sound like a machine.",
};
async function main() {
  if (!key) { console.error("Put your key in .env.local after OPENAI_API_KEY= and run this again."); process.exit(1); }
  mkdirSync(DIR, { recursive: true });
  const todo = (await readLines()).filter((l) => l.lang === lang && !existsSync(`${DIR}/${l.id}.mp3`));
  console.log(`${todo.length} texts to record`);
  let done = 0, stop = "";
  await Promise.all(Array.from({ length: 3 }, async () => {
    for (let l = todo.shift(); l && !stop; l = todo.shift()) {
      for (let attempt = 1; ; attempt++) {
        const r = await fetch(`${base}/audio/speech`, {
          method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
          body: JSON.stringify({ model: "gpt-4o-mini-tts", voice: "marin", input: l.say, instructions: STYLE[lang], response_format: "mp3" }),
        }).catch(() => null);
        if (r?.ok) {
          const file = `${DIR}/${l.id}.mp3`;
          writeFileSync(`${file}.part`, Buffer.from(await r.arrayBuffer())); renameSync(`${file}.part`, file);
          console.log(++done, l.id); break;
        }
        if (attempt < 4 && (!r || r.status === 429 || r.status >= 500)) { await new Promise((ok) => setTimeout(ok, attempt * 4000)); continue; }
        stop = r ? `OpenAI refused: ${r.status} ${(await r.json().catch(() => null))?.error?.code ?? ""}` : "OpenAI could not be reached"; break;
      }
    }
  }));
  await saveList();
  if (stop) { console.error(`${stop}. What was recorded is saved. Run this again to go on.`); process.exit(1); }
}
void main();
