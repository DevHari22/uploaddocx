"use client";
import { type PointerEvent, type ReactNode, useCallback, useEffect, useRef, useState } from "react";
import { type Mic, openMic } from "@/lib/mic";
import { silence, unlockSound } from "@/lib/speak";
import { VOICES, type VoiceId } from "@/lib/speech";
import type { AskKind, ChatMessage } from "@/lib/types";
import { Icon } from "./Icon";
import { type Mood, TutorFace } from "./TutorFace";

export type Chip = { kind: AskKind; text: string };
export type Draft = { question: string; quote?: string; answer: string };
export type Asked = { ok: boolean; /** Resolves when the voice is finished or stopped. */ heard: Promise<unknown> };
type Mode = "off" | "listening" | "writing" | "answering";
type Props = {
  open: boolean; onOpen: (open: boolean) => void; ready: boolean; voiceOn: boolean; lang: "en" | "ta"; place: string;
  messages: ChatMessage[]; draft: Draft | null; error: string; onError: (e: string) => void; chips: Chip[]; about: string; quote?: string; onDropQuote: () => void;
  /** Goes up when the student pressed "Ask" next to a selected passage. */
  micCall: number;
  voice?: VoiceId; onVoice: (v: VoiceId) => void; aloud: boolean; onAloud: (on: boolean) => void; speaking: boolean;
  /** Stops the lesson voice before the microphone opens. */
  onTalk: () => void;
  onAsk: (text: string, kind: AskKind, speak: boolean, spoken?: boolean) => Promise<Asked>; onStop: () => void; onSay: (m: ChatMessage) => void; onClear: () => void;
  /** Beside a question the chat floats at the left corner, so the question can be read. */
  left: boolean;
  rich: (text: string) => ReactNode;
};
const T = {
  en: { ask: "Ask a doubt", type: "Type your doubt", start: "Select a paragraph in the book, or ask any doubt about this lesson.", talk: "Talk to the tutor", listening: "Listening. Speak now.", writing: "One moment", answering: "The tutor is answering", hello: "Hi! What shall we learn?", idle: "Ask me any doubt.", think: "Let me think…", talk2: "Here is how it works.", change: "Change teacher", quiet: "I did not hear anything. Tap the microphone to try again." },
  ta: { ask: "Doubt kelu", type: "Unga doubt-ai type pannunga", start: "Book-la oru paragraph-ai select pannunga, illa indha lesson-la edhu venaalum kelunga.", talk: "Teacher kitta pesunga", listening: "Kekkuren. Pesunga.", writing: "Oru nimisham", answering: "Teacher pathil solraanga", hello: "Vanakkam! Innaikku enna padikkalaam?", idle: "Doubt irundha kelunga.", think: "Yosikkuren…", talk2: "Idho, ippadi dhaan.", change: "Teacher-ai maathu", quiet: "Edhuvum kekkala. Mic-ai thirumba azhuthunga." },
} as const;

/** "Bye" or "end the chat" also ends a spoken talk. */
const isBye = (t: string) => t.length < 60 && /\b(good ?bye|bye|(end|stop|close) (the |this )?(chat|call|talk))\b|(^|\s)(பை|போதும்|podhum)(?=[\s.!,]|$)/i.test(t);

export function ChatWindow(p: Props) {
  const tongue = p.lang === "ta" ? "ta-Latn" : "en"; // Tamil in English letters
  const t = T[p.lang], busy = !!p.draft;
  const [text, setText] = useState("");
  const [mode, setMode] = useState<Mode>("off");
  const [note, setNote] = useState("");
  const [move, setMove] = useState({ x: 0, y: 0 });
  const [choosing, setChoosing] = useState(false);
  const moved = move.x !== 0 || move.y !== 0;
  const box = useRef<HTMLElement>(null), list = useRef<HTMLDivElement>(null), input = useRef<HTMLTextAreaElement>(null), wave = useRef<HTMLSpanElement>(null);
  const mic = useRef<Mic | null>(null), talk = useRef(0);
  const now = useRef(p); now.current = p; // the talk goes on over many renders

  const hangUp = useCallback(() => { talk.current++; mic.current?.close(); mic.current = null; setMode("off"); }, []);
  useEffect(() => hangUp, [hangUp]);

  /** A talk: listen, write down, answer aloud, and listen again until the student stops or stays silent. */
  const startTalk = useCallback(async () => {
    const my = ++talk.current, on = () => talk.current === my;
    now.current.onError(""); setNote(""); now.current.onTalk(); silence(); setMode("writing");
    try {
      const m = await openMic();
      if (!on()) return m.close();
      mic.current = m;
      while (on()) {
        setMode("listening");
        const sound = await m.listen((loud) => wave.current?.style.setProperty("--loud", String(loud)));
        if (!on()) return;
        if (!sound) { setNote(T[now.current.lang].quiet); break; }
        setMode("writing");
        const r = await fetch(`/api/voice/hear?lang=${now.current.lang}&place=${encodeURIComponent(now.current.place)}`, { method: "POST", headers: { "Content-Type": "audio/wav" }, body: sound });
        const d = await r.json().catch(() => null);
        if (!on()) return;
        if (!r.ok) throw new Error(d?.error ?? "The voice did not work. Please try again.");
        if (!d.text) { setNote(T[now.current.lang].quiet); break; }
        setMode("answering");
        const a = await now.current.onAsk(d.text, "ask", true, true);
        if (!a.ok) break;
        await a.heard;
        await new Promise((ok) => setTimeout(ok, 350)); // the loudspeaker is a little late: its last word is not a question
        if (!on()) return;
        if (isBye(d.text)) break;
      }
    } catch (e) { if (on()) now.current.onError(e instanceof TypeError ? "No connection. Check your internet and try again." : (e as Error).message); }
    if (on()) hangUp();
  }, [hangUp]);
  const close = () => { hangUp(); silence(); p.onOpen(false); };

  const called = useRef(p.micCall);
  useEffect(() => { if (p.micCall === called.current) return; called.current = p.micCall; if (p.voiceOn) void startTalk(); else input.current?.focus(); }, [p.micCall, p.voiceOn, startTalk]);

  // The newest question stays at the top, so the answer can be read from its beginning.
  const count = p.messages.length, asked = p.draft?.question;
  useEffect(() => {
    const l = list.current, q = [...(l?.querySelectorAll<HTMLElement>(".ask-bubble") ?? [])].at(-1);
    if (l && q) l.scrollTop = q.offsetTop - 12;
  }, [asked, count, p.open]);

  async function send() {
    const q = text.trim();
    if (!q || busy) return;
    hangUp(); if (p.aloud) unlockSound(); setText("");
    // Give the question back if it was not answered.
    if (!(await p.onAsk(q, "ask", p.aloud)).ok) setText((x) => x || q);
  }
  function chip(c: Chip) { hangUp(); if (p.aloud) unlockSound(); void p.onAsk(c.text, c.kind, p.aloud); }
  // The chat floats in a corner. It can be dragged by its top bar and always stays on the screen, with the head of the teacher.
  const grab = useRef<{ x: number; y: number; fromX: number; fromY: number } | null>(null);
  function hold(e: PointerEvent<HTMLElement>) {
    if ((e.target as Element).closest("button,input,label") || !matchMedia("(min-width:761px)").matches || !box.current) return;
    const r = box.current.getBoundingClientRect();
    grab.current = { x: e.clientX - r.left, y: e.clientY - r.top, fromX: e.clientX, fromY: e.clientY };
    e.currentTarget.setPointerCapture(e.pointerId);
  }
  function drag(e: PointerEvent<HTMLElement>) {
    const g = grab.current, b = box.current;
    if (!g || !b || (!moved && Math.hypot(e.clientX - g.fromX, e.clientY - g.fromY) < 6)) return;
    const keep = (v: number, a: number, z: number) => Math.max(a, Math.min(v, z));
    setMove({ x: keep(e.clientX - g.x, 8, innerWidth - b.offsetWidth - 8) - b.offsetLeft, y: keep(e.clientY - g.y, 50, innerHeight - b.offsetHeight - 8) - b.offsetTop });
  }
  useEffect(() => { const home = () => setMove({ x: 0, y: 0 }); addEventListener("resize", home); return () => removeEventListener("resize", home); }, []);


  useEffect(() => setMove({ x: 0, y: 0 }), [p.left]);

  if (!p.open) return <button type="button" className={`chat-open toon-${p.voice ?? "meena"}`} lang={tongue} onClick={() => p.onOpen(true)}><span>{t.ask}</span><TutorFace who={p.voice} size={68} /></button>;
  const bubble = (m: { role: "student" | "tutor"; text: string; quote?: string }, key: string | number, saved?: ChatMessage, sameQuote?: boolean) => m.role === "student"
    ? <div className="ask-bubble" key={key}>{m.quote && !sameQuote && <q>{m.quote}</q>}<p>{m.text}</p></div>
    : <div className="tutor-reply" key={key}><TutorFace who={p.voice} size={38} /><div>{p.rich(m.text)}{saved && p.voiceOn && <button type="button" className="text-btn again" disabled={busy || mode !== "off"} onClick={() => p.onSay(saved)}><Icon name="sound" size={16} />{p.lang === "ta" ? "Kelu" : "Listen"}</button>}</div></div>;
  const mood: Mood = mode === "listening" ? "listen" : mode === "writing" || (busy && !p.draft!.answer) ? "think" : p.speaking || busy || mode === "answering" ? "talk" : "idle";
  const says = mood === "listen" ? t.listening : mood === "think" ? t.think : mood === "talk" ? t.talk2 : count ? t.idle : t.hello;
  const me = VOICES.find((v) => v.id === p.voice) ?? VOICES[0];
  return (
    <section className={`chat toon-${me.id} ${p.left ? "left" : ""}`} ref={box} aria-label="AI tutor" style={{ transform: `translate(${move.x}px,${move.y}px)` }} onKeyDown={(e) => e.key === "Escape" && close()}>
      <header className="chat-top" onPointerDown={hold} onPointerMove={drag} onPointerUp={() => { grab.current = null; }} onPointerCancel={() => { grab.current = null; }}>
        <TutorFace who={me.id} mood={mood} size={132} plain />
        <div className="chat-who">
          <h2>{p.voiceOn ? me.name : "AI tutor"}<small>{p.voiceOn && "AI tutor"}</small></h2>
          <p className="chat-says" lang={tongue}>{says}</p>
        </div>
        <div className="chat-tools">
          {moved && <button type="button" className="icon-btn" onClick={() => setMove({ x: 0, y: 0 })} aria-label="Put the chat back in the corner" title="Put the chat back in the corner"><Icon name="dock" /></button>}
          {p.voiceOn && <button type="button" className="icon-btn" aria-expanded={choosing} aria-label={T.en.change} title={t.change} onClick={() => setChoosing(!choosing)}><Icon name="people" /></button>}
          {p.voiceOn && <button type="button" className="icon-btn" aria-pressed={p.aloud} aria-label="Read answers aloud" title="Read answers aloud" onClick={() => { if (p.aloud) silence(); p.onAloud(!p.aloud); }}><Icon name={p.aloud ? "sound" : "soundOff"} /></button>}
          <button type="button" className="icon-btn" onClick={close} aria-label="Close the tutor"><Icon name="close" /></button>
        </div>
      </header>
      {choosing && p.voiceOn && (
        <fieldset className="chat-voices"><legend>Voice of the tutor</legend>
          {VOICES.map((v) => <label key={v.id}><input type="radio" name="tutor-voice" value={v.id} checked={v.id === me.id} onChange={() => p.onVoice(v.id)} onClick={() => setChoosing(false)} /><TutorFace who={v.id} size={58} /><b>{v.name}</b><small>{v.kind}</small></label>)}
        </fieldset>
      )}

      <div className="chat-list" ref={list} aria-live="polite">
        {!count && !p.draft && <div className="chat-start"><p lang={tongue}>{p.ready ? t.start : "The AI tutor is not switched on yet. The lessons and exercises work without it."}</p>{p.voiceOn && <button type="button" className="chat-change" lang={tongue} onClick={() => setChoosing(!choosing)}>{t.change}</button>}</div>}
        {p.messages.map((m, i) => bubble(m, m.id, m, m.quote === p.messages[i - 2]?.quote))}
        {p.draft && <div className="draft">{bubble({ role: "student", text: p.draft.question, quote: p.draft.quote }, "q", undefined, p.draft.quote === p.messages.at(-2)?.quote)}{p.draft.answer ? bubble({ role: "tutor", text: p.draft.answer }, "a") : <div className="tutor-reply"><TutorFace who={p.voice} mood="think" size={38} /><div className="typing" role="status" aria-label="The tutor is thinking"><i /><i /><i /></div></div>}</div>}
        {(p.error || note) && <p className={p.error ? "err" : "quiet"} role="alert" lang={p.error || p.lang === "en" ? "en" : "ta-Latn"}>{p.error || note}</p>}
        {count > 0 && !busy && mode === "off" && <button type="button" className="text-btn" onClick={p.onClear}><Icon name="trash" size={16} />Clear the chat</button>}
      </div>

      {p.ready && <form className="composer" onSubmit={(e) => { e.preventDefault(); void send(); }}>
        {p.quote && <div className="chat-quote" title={p.about}><q>{p.quote}</q><button type="button" className="icon-btn" aria-label="Remove the selected text" onClick={p.onDropQuote}><Icon name="close" size={16} /></button></div>}
        {mode !== "off" ? (
          <div className={`talk ${mode}`} role="status">
            <span className="talk-wave" ref={wave} aria-hidden="true"><i /><i /><i /><i /><i /></span>
            <b lang={tongue}>{t[mode]}</b>
            {mode === "listening" && <button type="button" className="btn small" onClick={() => mic.current?.finish()}>{p.lang === "ta" ? "Mudinjudhu" : "Done"}</button>}
            {mode === "answering" && <button type="button" className="btn small line" onClick={() => { if (busy) p.onStop(); silence(); }}>{p.lang === "ta" ? "Naan pesanum" : "My turn"}</button>}
            <button type="button" className="btn small end" onClick={() => { hangUp(); if (busy) p.onStop(); silence(); }}>{p.lang === "ta" ? "Niruthu" : "End"}</button>
          </div>
        ) : <>
          <div className="chips">{p.chips.map((c) => <button key={c.kind} type="button" disabled={busy} lang={tongue} onClick={() => chip(c)}>{c.text}</button>)}</div>
          <div className="composer-row">
            <textarea ref={input} rows={1} maxLength={600} value={text} aria-label="Ask the tutor" placeholder={t.type} lang={tongue} onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); void send(); } }} />
            {p.speaking && !busy && <button type="button" className="send quiet-btn" onClick={silence} aria-label="Stop the voice"><Icon name="stop" /></button>}
            {busy ? <button type="button" className="send" onClick={p.onStop} aria-label="Stop the answer"><Icon name="stop" /></button>
              : text.trim() || !p.voiceOn ? <button className="send" disabled={!text.trim()} aria-label="Send"><Icon name="send" /></button>
              : <button type="button" className="send mic" onClick={() => void startTalk()} aria-label={t.talk} title={t.talk}><Icon name="mic" size={22} /></button>}
          </div>
        </>}
        <small>{count ? `AI${p.voiceOn ? " voice. It" : ""} can make mistakes. Do not share your address or phone number.` : <>AI can make mistakes. Check with your teacher. Do not share your address or phone number.{p.voiceOn && " AI voice. An outside service turns your speech into text. Recordings are not saved here."}</>}</small>
      </form>}
    </section>
  );
}
