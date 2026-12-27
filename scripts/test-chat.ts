/** Tests the AI tutor without OpenAI and Sarvam: this script plays the part of both and looks at what the app sends.
 *  Start the app first with a test DATABASE_URL and: OPENAI_API_KEY=test OPENAI_BASE_URL=http://localhost:4010 CHAT_LIMIT_STUDENT=12
 *  SARVAM_API_KEY=test SARVAM_BASE_URL=http://localhost:4010 VOICE_MINUTES_STUDENT=2
 *  Run: BASE=http://localhost:3000 npx tsx scripts/test-chat.ts      (add KEEP=1 to leave the stand-in running for a browser) */
import { readdirSync, readFileSync } from "node:fs";
import { createServer } from "node:http";
import { measurement as c } from "../src/content/measurement";

const base = process.env.BASE ?? "http://localhost:3000";
type Sent = { instructions: string; input: { role: string; content: string }[]; store: boolean; safety_identifier: string; model: string };
let spare: { voice: string; input: string }[] = [], spareHeard = 0; // done by OpenAI instead of Sarvam
let heard: string[] = [], said: { text: string; speaker: string; language_code: string }[] = [], noCredit = false, noVoice = false, broken = false, wrongTongue = false;
const sound = readFileSync(`public/voice/${readdirSync("public/voice").find((f) => f.endsWith(".mp3"))}`).subarray(0, 40_000);
let sent: Sent[] = [], n = 0, bad = 0, scripted = 0, hiccup = 0;
const check = (ok: boolean, m: string) => { n++; if (!ok) { bad++; console.log("FAIL", m); } };
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

const fake = createServer(async (req, res) => {
  const parts: Buffer[] = []; for await (const x of req) parts.push(x);
  const raw = Buffer.concat(parts).toString("utf8");
  if (req.url === "/speech-to-text") {
    if (noCredit) return res.writeHead(402, { "Content-Type": "application/json" }).end('{"error":{"code":"insufficient_quota_error"}}');
    if (broken) return res.writeHead(500, { "Content-Type": "application/json" }).end('{"error":{"code":"internal_server_error"}}');
    // Like the real service: one hint with a comma in it and the whole recording is refused.
    const hints = JSON.parse(/name="keyterms"\r\n\r\n(.*)\r\n/.exec(raw)?.[1] ?? "[]") as string[];
    if (hints.some((h) => !h.trim() || /[,;]/.test(h))) return res.writeHead(400, { "Content-Type": "application/json" }).end('{"error":{"code":"invalid_request_error"}}');
    heard.push(raw);
    const code = /name="language_code"\r\n\r\n(\S+)/.exec(raw)?.[1];
    return res.setHeader("Content-Type", "application/json").end(JSON.stringify(code === "unknown" && wrongTongue ? { transcript: "???", language_code: "ml-IN" } : { transcript: "அழுத்தம்னா என்ன? pressure explain பண்ணுங்க", language_code: "ta-IN" }));
  }
  if (req.url === "/audio/transcriptions") { spareHeard++; return res.setHeader("Content-Type", "application/json").end('{"text":"பிரஷர்னா என்ன?"}'); }
  const body = JSON.parse(raw);
  if (req.url === "/audio/speech") {
    if (noVoice) return res.writeHead(404, { "Content-Type": "application/json" }).end('{"error":{"code":"model_not_found"}}');
    spare.push(body); return res.setHeader("Content-Type", "audio/mpeg").end(sound);
  }
  if (req.url === "/moderations") {
    const flagged = /BADWORD|HURTME/.test(body.input);
    return res.setHeader("Content-Type", "application/json").end(JSON.stringify({ results: [{ flagged, categories: { violence: /BADWORD/.test(body.input), "self-harm/intent": /HURTME/.test(body.input) } }] }));
  }
  if (req.url === "/text-to-speech/stream") {
    if (hiccup > 0) { hiccup--; return res.writeHead(500, { "Content-Type": "application/json" }).end('{"error":{"code":"internal_server_error"}}'); }
    said.push(body);
    if (noCredit) return res.writeHead(402, { "Content-Type": "application/json" }).end('{"error":{"code":"insufficient_quota_error"}}');
    await wait(40 * (6 - Math.min(5, said.length))); // later pieces are ready first
    return res.setHeader("Content-Type", "audio/mpeg").end(sound);
  }
  if (!body.stream && /text-to-speech/.test(body.instructions)) { scripted++; return res.setHeader("Content-Type", "application/json").end(JSON.stringify({ output: [{ content: [{ type: "output_text", text: "இது ஒரு unit தான், சரியா? அதனால number மட்டும் போதாது." }] }] })); }
  if (!body.stream) return res.setHeader("Content-Type", "application/json").end(JSON.stringify({ output: [{ content: [{ type: "output_text", text: "Pressure na enna?" }] }] })); // speech in English letters
  sent.push(body);
  const text = body.input.at(-1).content as string;
  if (text.includes("REFUSE")) return res.writeHead(429, { "Content-Type": "application/json" }).end('{"error":{"code":"rate_limit_exceeded"}}');
  res.writeHead(200, { "Content-Type": "text/event-stream" });
  const ev = (o: object) => res.write(`event: x\ndata: ${JSON.stringify(o)}\n\n`);
  const reply = text.includes("ANSWERBAD") ? "First a good sentence for you. Then this has BADWORD in it. And one more sentence after that."
    : "Good question! A **unit** tells you what the number means.\n\n- 2 kg of rice is a mass\n- 2 litres of milk is a volume\n\nSo “2” alone tells the shopkeeper nothing. See the table on [page 2]. புரிந்ததா?";
  for (const w of reply.match(/\S+\s*/g)!) { ev({ type: "response.output_text.delta", delta: w }); await wait(process.env.KEEP ? 45 : 3); if (text.includes("CUT") && w.startsWith("**")) return res.end(); }
  ev({ type: "response.completed", response: {} }); res.end();
});

async function student() {
  const r = await fetch(`${base}/api/student`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: "Kavin Secret", classLevel: 8 }) });
  return r.headers.get("set-cookie")!.split(";")[0];
}
const send = (cookie: string, url: string, body: unknown, method = "POST") => fetch(base + url, { method, headers: { "Content-Type": "application/json", cookie }, body: JSON.stringify(body) });
async function ask(cookie: string, over: object = {}) {
  const r = await send(cookie, "/api/chat", { place: "measurement-units", at: "learn-0", text: "Why do we need units?", lang: "en", kind: "ask", page: 1, ...over });
  const lines = r.headers.get("content-type")?.includes("ndjson") ? (await r.text()).trim().split("\n").map((l) => JSON.parse(l)) : [await r.json()];
  return { status: r.status, lines, text: lines.map((l) => l.t ?? "").join(""), last: lines.at(-1) };
}

async function main() {
  check((await ask("")).status === 401, "needs a student");
  const s = await student();
  const a = await ask(s);
  check(a.lines.length > 5 && a.text.includes("**unit**") && a.last.done > 0, "answer arrives in pieces and is saved");
  const b = sent[0];
  check(!JSON.stringify(b).includes("Kavin") && !JSON.stringify(b).includes(s.split("=")[1]), "student name and id are not sent to OpenAI");
  check(b.store === false && b.safety_identifier.length === 64, "store is off, hashed student id");
  check(b.instructions.includes("Book page 2") && b.input.some((x) => x.content.includes(`Current part: ${c.lessons[0].learn[0].title}`)), "book text and current part are sent");
  await ask(s, { text: "And then?" });
  check(sent[1].input[0].content === "Why do we need units?" && sent[1].input[1].role === "assistant", "earlier messages are sent along");
  check(sent[0].instructions === sent[1].instructions, "same start of the prompt, so it can be cached");

  sent = [];
  const q = c.lessons[1].practice[0];
  await ask(s, { place: c.lessons[1].id, at: q.id, kind: "clue" });
  check(JSON.stringify(sent[0].input).includes("NOT FINISHED") && !JSON.stringify(sent[0].input).includes(q.explain), "answer of an open question is not sent");
  for (const x of [999, 998]) await send(s, "/api/answer", { questionId: q.id, answer: x });
  await ask(s, { place: c.lessons[1].id, at: q.id, kind: "mistake" });
  check(JSON.stringify(sent[1].input).includes(JSON.stringify(q.explain).slice(1, -1)) && sent[1].input.some((m) => m.content.includes("Student's answer: 998")), "after the question is finished, the tutor gets the student's answer and the explanation");

  sent = [];
  const h = await ask(s, { text: "HURTME" });
  check(sent.length === 0 && h.text.includes("1098"), "self-harm message gets help and is not sent to the model");
  check((await ask(s, { text: "ANSWERBAD" })).lines.some((l) => l.replace), "unsafe answer is replaced");
  check(/busy/.test((await ask(s, { text: "REFUSE" })).last.error), "busy message when OpenAI refuses");
  check(/middle/.test((await ask(s, { text: "CUT" })).last.error), "cut answer is reported");
  check((await ask(s, { text: " " })).status === 400 && (await ask(s, { place: "x" })).status === 400 && (await ask(s, { text: "x".repeat(601) })).status === 400, "bad requests refused");

  const html = async () => (await fetch(`${base}/books/science/measurement/measurement-units`, { headers: { cookie: s } })).text();
  check((await html()).includes("Why do we need units?"), "chat is there after a reload");
  await send(s, "/api/chat", { place: "measurement-units" }, "DELETE");
  check(!(await html()).includes("Why do we need units?"), "clear removes the chat");
  // Selected text of the book
  sent = [];
  const lines = ["Every day you can", "not in the book at all"], page1 = Object.entries(c.pageText)[0];
  const real = page1[1].split("\n").filter((l) => l.length > 25).slice(0, 2);
  check((await ask(s, { pick: [...real, lines[1]] })).status === 400, "text that is not on the page is refused");
  await ask(s, { kind: "explain", text: "Explain this", pick: real });
  check(sent.length === 1 && JSON.stringify(sent[0].input).includes(JSON.stringify(real[0].trim()).slice(1, -1)) && (await html()).includes(real[0].trim().split(/\s+/).slice(0, 3).join(" ")), "the selected passage is sent and saved");

  // Voice
  const wav = (sec: number, rate = 16000) => { const b = Buffer.alloc(44 + sec * rate * 2); b.write("RIFF"); b.writeUInt16LE(1, 22); b.writeUInt32LE(rate, 24); b.writeUInt16LE(16, 34); return b; };
  const speak = (cookie: string, body: Buffer, lang = "en") => fetch(`${base}/api/voice/hear?place=${c.lessons[0].id}&lang=${lang}`, { method: "POST", headers: { "Content-Type": "audio/wav", cookie }, body: new Uint8Array(body) }).then(async (r) => ({ status: r.status, ...(await r.json()) as { text?: string; error?: string } }));
  const v = await student();
  check((await speak("", wav(3))).status === 401 && (await speak(v, wav(0.1))).status === 400 && (await speak(v, wav(40))).status === 400 && (await speak(v, wav(3, 8000))).status === 400 && (await speak(v, Buffer.from("x".repeat(40000)))).status === 400, "bad recordings refused");
  const h1 = await speak(v, wav(3));
  check(h1.text!.includes("pressure") && heard[0].includes("saaras:v4") && !heard[0].includes("Kavin"), "speech becomes text, without the name");
  wrongTongue = true; heard = [];
  check((await speak(v, wav(3))).text!.includes("அழுத்தம்") && heard.length === 2, "another language is heard again as Tamil"); wrongTongue = false;
  broken = true; heard = [];
  const saved = await speak(v, wav(3)); broken = false;
  check(saved.status === 200 && !!saved.text?.includes("பிரஷர்") && spareHeard === 1, "when Sarvam fails for another reason OpenAI listens"); spareHeard = 0;
  check(!!(await speak(v, wav(3))).text?.includes("pressure") && heard.length === 1, "after such a failure Sarvam is used again at once");
  sent = []; said = [];
  const w = await ask(v, { voice: "meena" });
  const kinds = w.lines.map((l) => (l.a ? "a" : l.done ? "d" : l.t ? "t" : "?")).join("");
  check(w.lines.filter((l) => l.a).length === said.length && said.length >= 2 && !/\?/.test(kinds) && kinds.endsWith("a"), `answer is read in pieces (${kinds})`);
  check(!said.some((x) => /\*|\[page|- 2/.test(x.text)) && said[0].speaker === "aparna_en_edtech" && said[0].language_code === "en-IN" && said.at(-1)!.language_code === "ta-IN", "spoken text has no marks, and the right speaker for each language");
  check(JSON.stringify(sent[0].input).includes("read aloud") && (sent[0] as unknown as { reasoning: { effort: string } }).reasoning.effort === "none", "short spoken answers are asked for");
  const spoke = await ask(v, { voice: "meena", spoken: true, text: "பிரஷர்னா என்ன?" });
  check(spoke.lines.some((l) => l.q === "Pressure na enna?") && !!spoke.last, "a spoken Tamil question is shown in English letters");
  said = []; scripted = 0;
  const tang = await ask(v, { voice: "meena", lang: "ta" });
  check(said.length >= 2 && said.every((x) => x.language_code === "ta-IN" && x.speaker === said[0].speaker), "one Tamil speaker reads a whole Tanglish answer");
  check(scripted >= 1 && said.some((x) => x.text.includes("அதனால number")) && !tang.text.includes("அதனால"), "the voice gets Tamil script, the screen does not");
  const again = await fetch(`${base}/api/voice/say`, { method: "POST", headers: { "Content-Type": "application/json", cookie: v }, body: JSON.stringify({ id: w.lines.find((l) => l.done).done, voice: "arun" }) });
  check(again.status === 200 && (await again.text()).includes('"a"') && said.at(-1)!.speaker === "arun_ta_customer", "a saved answer can be heard again");
  check((await send(s, "/api/voice/say", { id: w.lines.find((l) => l.done).done, voice: "arun" })).status === 404, "another student cannot hear it");
  said = [];
  const evil = await ask(v, { voice: "meena", text: "ANSWERBAD" });
  check(evil.lines.filter((l) => l.a).length <= 1 && evil.lines.some((l) => l.replace), "an unsafe sentence is never heard");
  const v4 = await student(); hiccup = 2; spare = [];
  const shaky = await ask(v4, { voice: "meena" });
  check(hiccup === 0 && spare.length === 0 && shaky.lines.filter((l) => l.a).length >= 2 && !shaky.lines.some((l) => l.voice), "a short trouble is tried again with the same voice"); hiccup = 0;
  const v5 = await student(); for (let i = 0; i < 4; i++) await speak(v5, wav(28)); // 8 seconds are left
  const tail = await ask(v5, { voice: "meena" }), over = await ask(v5, { voice: "meena" });
  check(tail.lines.filter((l) => l.a).length >= 2 && !tail.lines.some((l) => l.voice), "an answer that has begun is read to its end");
  check(!over.lines.some((l) => l.a) && over.lines.some((l) => l.voice?.includes("used up") && l.quiet) && over.text.includes("unit"), "after the limit the next answer is only written");
  noCredit = true;
  const v3 = await student(), other = await ask(v3, { voice: "gokul" });
  check(other.lines.some((l) => l.a) && !other.lines.some((l) => l.voice) && spare.length > 0 && spare.every((x) => x.voice === "cedar"), "without Sarvam credit OpenAI speaks");
  const asked = said.length, mic = await speak(v3, wav(3));
  check(mic.status === 200 && !!mic.text?.includes("பிரஷர்") && spareHeard === 1 && said.length === asked, "without Sarvam credit OpenAI listens");
  noVoice = true;
  const poor = await ask(v3, { voice: "meena" }); noCredit = noVoice = false;
  check(poor.lines.some((l) => l.voice?.includes("not available")) && poor.lines.some((l) => l.done) && poor.text.includes("unit"), "without voice credit the answer is still written");
  await wait(Number(process.env.SARVAM_RETRY_SECONDS ?? 2) * 1000 + 300);
  const back = said.length, spares = spare.length; await ask(v3, { voice: "meena" });
  check(said.length > back && spare.length === spares, "Sarvam is used again when it has credit");
  const v2 = await student(), tries = await Promise.all(Array.from({ length: 7 }, () => speak(v2, wav(28))));
  check(tries.filter((x) => x.status === 200).length === 4 && tries.filter((x) => x.status === 429).length === 3, `voice minutes hold with parallel requests (${tries.map((x) => x.status)})`);
  const quiet = await ask(v2, { voice: "nila" });
  check(quiet.lines.some((l) => l.done) && quiet.lines.some((l) => l.a) && !quiet.lines.some((l) => l.voice), "the last seconds of the day still give one whole answer");

  // 7 answered so far (failed ones do not count), so 5 of 12 are left. Seven at once must not pass the limit.
  const many = await Promise.all([1, 2, 3, 4, 5, 6, 7].map(() => ask(s)));
  check(many.filter((m) => m.status === 200).length === 5 && many.filter((m) => m.status === 429).length === 2, `daily limit holds, also after clearing (${many.map((m) => m.status)})`);
  console.log(`${n} chat checks, ${bad} failed`);
  if (process.env.KEEP) return;
  fake.close(); fake.closeAllConnections(); process.exitCode = bad ? 1 : 0;
}
fake.listen(4010, () => main().catch((e) => { console.error(e); process.exit(1); }));
