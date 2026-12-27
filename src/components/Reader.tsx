"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState, useTransition } from "react";
import { post } from "@/lib/post";
import type { ReaderData } from "@/lib/reader";
import type { Pick } from "@/lib/paragraph";
import { silence, speak, speakPieces, unlockSound } from "@/lib/speak";
import { jsonLines } from "@/lib/jsonLines";
import { isTamil, spokenText, VOICES, type VoiceId } from "@/lib/speech";
import { useUnitKit } from "@/lib/useUnitKit";
import { useStudyTime } from "@/lib/useStudyTime";
import type { AskKind, ChatMessage, Feedback, Item } from "@/lib/types";
import { BookStage } from "./BookStage";
import { type Asked, ChatWindow, type Chip, type Draft } from "./ChatWindow";
import { Icon, Mark } from "./Icon";
import type { PickAction } from "./PagePicker";
import { Listen } from "./Listen";
import { forgetUnfinished, QuestionCard } from "./QuestionCard";
import { ResetButton } from "./ResetButton";
import { RichText } from "./RichText";
import { StoryBoard } from "./StoryBoard";
import { Activity } from "./UnitDrawing";
import { pagesLabel } from "@/lib/pages";

type Lang = "en" | "ta";
const finished = (f?: Feedback) => !!f && f.status !== "open";
/** The tutor speaks English or Tanglish (Tamil in English letters), never Tamil script. */
const ASK: Record<Exclude<AskKind, "ask">, Record<Lang, string>> = {
  explain: { en: "Explain this", ta: "Vilakkunga" },
  simpler: { en: "Explain simply", ta: "Easy-aa sollunga" },
  example: { en: "Another example", ta: "Innoru example" },
  quiz: { en: "Quiz me", ta: "Quiz kelunga" },
  clue: { en: "Give me a clue", ta: "Oru clue kudunga" },
  mistake: { en: "Why was I wrong?", ta: "En answer yen thappu?" },
  review: { en: "Check my written answer", ta: "En answer-ai check pannunga" },
};

/** The three steps of a lesson. The parts of a chapter exercise have only their number. */
const STEP: Record<string, { icon: "book" | "picture" | "list"; unit: string } | undefined> = { learn: { icon: "book", unit: "parts" }, another: { icon: "picture", unit: "steps" }, practice: { icon: "list", unit: "done" } };

/** Parts of the book open one whole page at a time. */
const pageEnd = (items: Item[], n: number) => { while (n < items.length && items[n].k === "learn" && items[n].page === items[n - 1].page) n++; return n; };

/** The first step printed on a page of the book. */
function findPage(groups: ReaderData["groups"], page: number) {
  for (let g = 0; g < groups.length; g++) { const k = groups[g].items.findIndex((i) => i.page === page); if (k >= 0) return { g, k }; }
}

export function Reader(d: ReaderData & { part?: number; page?: number }) {
  const { groups, place } = d;
  useStudyTime();
  const kit = useUnitKit(d.chapter.id);
  const router = useRouter();
  const [turning, startTurn] = useTransition();
  // The exercise can be opened at the first question of a page.
  const [start] = useState(() => (d.page ? findPage(groups, d.page) : undefined));
  const [fb, setFb] = useState<Record<string, Feedback>>(d.saved);
  const [messages, setMessages] = useState<ChatMessage[]>(d.messages);
  const [draft, setDraft] = useState<Draft | null>(null);
  // The tutor window, the passage selected in the book, and the voice of the tutor.
  const [chat, setChat] = useState(false);
  const [chatError, setChatError] = useState("");
  const [pick, setPick] = useState<Pick | null>(null);
  const [pickLang, setPickLang] = useState<Lang>("ta"); // a passage is explained in Tanglish unless the student asks for English
  const [asked, setAsked] = useState<Pick | null>(null); // the passage the tutor was asked about last
  const [hint, setHint] = useState(false);
  const [micCall, setMicCall] = useState(0);
  const [voice, setVoice] = useState<VoiceId>(VOICES[0].id);
  const [aloud, setAloud] = useState(true);
  const [speaking, setSpeaking] = useState(false);
  const keep = (k: string, v: string) => { try { localStorage.setItem(k, v); } catch { /* storage is blocked */ } };
  const [round, setRound] = useState(0);
  const [lang, setLang] = useState<Lang>("en");
  const tutorLang = pick ? pickLang : lang;
  const [error, setError] = useState("");
  const [menu, setMenu] = useState(false);
  const done = useCallback((i: Item) => finished(fb[i.key]), [fb]);

  // How many steps of each group are open. Saved answers and chats are always kept in view.
  const lastAsked = (g: ReaderData["groups"][number]) => g.items.reduce((n, i, k) => (d.messages.some((m) => m.at === i.key) ? k + 1 : n), 0);
  const [shown, setShown] = useState<number[]>(() => groups.map((g, at) => {
    if ((d.steps as string[]).includes(g.id)) return g.items.length;
    const lastUsed = g.items.reduce((n, i, k) => (finished(d.saved[i.key]) || d.messages.some((m) => m.at === i.key) ? k + 1 : n), 0);
    const open = g.items.findIndex((i) => i.k === "question" && !finished(d.saved[i.key]));
    if (g.id === "learn") return pageEnd(g.items, d.part ?? Math.max(1, lastUsed));
    return Math.max(1, lastUsed, start?.g === at ? start.k + 1 : 1, g.items[0].k === "question" ? (open < 0 ? g.items.length : open + 1) : 1);
  }));
  const [g, setG] = useState(() => {
    if (d.part) return 0;
    if (start) return start.g;
    const first = groups.findIndex((x) => (x.items[0].k === "question" ? !x.items.every((i) => finished(d.saved[i.key])) : !(d.steps as string[]).includes(x.id)));
    return first < 0 ? groups.length - 1 : first;
  });
  const group = groups[g];
  const items = group.items.slice(0, shown[g]);
  const [activeKey, setActiveKey] = useState(() => start ? group.items[start.k].key : group.id === "learn" ? items[(d.part ?? Math.max(1, lastAsked(group))) - 1].key : items[items.length - 1].key);
  const active = group.items.find((i) => i.key === activeKey) ?? items[items.length - 1];
  const [view, setView] = useState<{ page: number; box?: Item["box"] }>({ page: active.page ?? d.firstPage, box: active.box });
  const [focus, setFocus] = useState(0);
  const thread = useRef<HTMLDivElement>(null);
  const tabs = useRef<HTMLDivElement>(null);
  const stop = useRef<AbortController | null>(null);
  const pause = useRef<ReturnType<typeof setTimeout>>(undefined);
  // What is being read aloud. In a story, the next picture follows by itself.
  const [talk, setTalk] = useState<{ key: string; story: boolean } | null>(null);
  const [voiceNote, setVoiceNote] = useState<{ key: string; text: string } | null>(null);
  const reading = useRef(false); // the student is scrolling the explanation by hand

  useEffect(() => {
    try { if (localStorage.getItem("lang") === "ta") setLang("ta");
      setHint(d.tutorReady && localStorage.getItem("picked") !== "yes");
      setAloud(localStorage.getItem("aloud") !== "no");
      const v = VOICES.find((x) => x.id === localStorage.getItem("voice")); if (v) setVoice(v.id); } catch { /* storage is blocked */ }
    return () => { stop.current?.abort(); clearTimeout(pause.current); silence(); };
  }, []);
  const chooseLang = (l: Lang) => { hush(); setLang(l); try { localStorage.setItem("lang", l); } catch { /* storage is blocked */ } };

  const scrollTo = useCallback((key: string, first = false) => {
    requestAnimationFrame(() => {
      const box = thread.current, el = box?.querySelector<HTMLElement>(`[data-key="${CSS.escape(key)}"]`);
      if (!box || !el) return;
      const calm = first || matchMedia("(prefers-reduced-motion: reduce)").matches;
      box.scrollTo({ top: el.offsetTop - 16, behavior: calm ? "auto" : "smooth" });
    });
  }, []);
  const activate = useCallback((item: Item, scroll = true) => {
    reading.current = false;
    setActiveKey(item.key);
    // Steps that are not on a page keep the page but drop the highlight.
    setView((v) => (item.page ? { page: item.page, box: item.box } : { page: v.page }));
    setFocus((n) => n + 1);
    if (scroll) scrollTo(item.key);
  }, [scrollTo]);
  // Show the current step when the screen opens.
  // On a phone the twelve parts of an exercise do not fit: keep the open one in sight.
  useEffect(() => { const t = tabs.current, b = t?.children[g] as HTMLElement | undefined; if (t && b) t.scrollLeft = b.offsetLeft - t.offsetLeft - (t.clientWidth - b.offsetWidth) / 2; }, [g]);
  useEffect(() => { if (active.key !== items[0].key) scrollTo(active.key, true); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const scenes = groups.flatMap((x) => x.items).filter((i) => i.k === "scene");
  const sceneAt = active.k === "scene" ? active.n : scenes.length - 1;
  /** Stops the reading of the lesson. The tutor in the chat goes on. */
  function hush() { if (talk) silence(); clearTimeout(pause.current); setTalk(null); }
  function say(i: Item, story = false) {
    if (i.k !== "learn" && i.k !== "scene") return;
    hush(); setVoiceNote(null); setTalk({ key: i.key, story });
    const text = i.k === "learn" ? i.part[lang].join(" ") : i.scene[lang];
    const next = () => {
      const to = story && i.k === "scene" ? scenes[i.n + 1] : undefined;
      if (!to) return setTalk(null);
      showScene(to.n); say(to, true);
    };
    speak({ text, lang, url: i.voice?.[lang] }, (finished, problem) => {
      if (problem) setVoiceNote({ key: i.key, text: problem });
      // Without a voice the story still goes on, at reading speed.
      if (finished) pause.current = setTimeout(next, story ? 700 : 0);
      else if (story) pause.current = setTimeout(next, text.length * 70);
      else setTalk(null);
    });
  }
  function showScene(n: number) {
    setShown((s) => s.map((x, i) => (groups[i].id === "another" ? Math.max(x, n + 1) : x)));
    activate(scenes[n]);
  }
  function goBack() {
    hush();
    const k = group.items.findIndex((i) => i.key === active.key);
    if (group.id === "another" && k > 0) activate(group.items[k - 1]);
    else openGroup(g - 1);
  }
  // While the student reads down the page, the book marks the part being read.
  function track() {
    const box = thread.current;
    if (!box || !reading.current || group.id !== "learn") return;
    const room = box.scrollHeight - box.clientHeight;
    const line = box.scrollTop + (room > 0 ? box.scrollTop / room : 0) * box.clientHeight + 24;
    const at = [...box.querySelectorAll<HTMLElement>("[data-key]")].filter((e) => e.offsetTop <= line).at(-1)?.dataset.key;
    const item = items.find((i) => i.key === at);
    if (item && item.key !== activeKey) { setActiveKey(item.key); setView({ page: item.page!, box: item.box }); setFocus((n) => n + 1); }
  }
  const byHand = () => { reading.current = true; };

  function openGroup(i: number) {
    hush(); setG(i); setError("");
    const list = groups[i].items.slice(0, shown[i]);
    // Learn opens at the start of the page being read, or at its beginning when everything is open.
    const from = list[list.length - 1];
    activate(groups[i].id !== "learn" ? from : list.length === groups[i].items.length ? list[0] : list.find((x) => x.page === from.page)!);
  }
  function reveal(k: number) {
    hush();
    setShown((s) => s.map((n, i) => (i === g ? Math.max(n, pageEnd(group.items, k + 1)) : n)));
    activate(group.items[k]);
  }
  /** Turning a page of the book also turns the explanation, or opens the lesson or exercise that belongs to the page. */
  function turnTo(n: number) {
    hush();
    const here = findPage(groups, n);
    if (!here) {
      setView({ page: n });
      if (d.pageHref[n]) startTurn(() => router.push(d.pageHref[n]));
      return;
    }
    const list = groups[here.g].items;
    if (here.g !== g) { setError(""); setG(here.g); }
    setShown((s) => s.map((x, i) => (i === here.g ? Math.max(x, pageEnd(list, here.k + 1)) : x)));
    activate(list[here.k]);
  }
  async function nextGroup() {
    const from = group.id;
    openGroup(g + 1);
    if (from !== "learn" && from !== "another") return;
    try { await post("/api/progress", { lessonId: place, step: from }); } catch (x) { setError(`Your progress was not saved. ${(x as Error).message}`); }
  }

  const heardNothing = Promise.resolve(false);
  /** Asks the tutor. The promise settles when the answer is written; `heard` settles when the voice has read it. */
  function ask(text: string, kind: AskKind, speakIt: boolean, use: { pick: typeof pick; lang: Lang; at?: string } = { pick, lang: tutorLang }, spoken = false): Promise<Asked> {
    if (draft) return Promise.resolve({ ok: false, heard: heardNothing });
    hush(); setChatError(""); setAsked(use.pick);
    const at = use.at ?? active.key, quote = use.pick?.lines.map((l) => l[4].trim()).join(" ").replace(/\s+/g, " ");
    setDraft({ question: text, quote, answer: "" });
    const ctl = new AbortController(); stop.current = ctl;
    const sound = speakIt && d.voiceReady ? speakPieces() : null;
    if (!sound) silence();
    let question = text, answer = "", saved = false, pieces = 0, lost = "", quiet = false; // lost: why the live voice stopped
    return new Promise<Asked>((settle) => {
      const heard = sound ? sound.done.then((all) => {
        // The student stopped the voice: do not make more of it.
        if (!all && saved) ctl.abort();
        if (!all || !lost || pieces || quiet) { setSpeaking(false); if (all && lost) setChatError(lost); return; }
        // The live voice did not come: the voice of the device reads the answer.
        setChatError(lost);
        return new Promise<void>((ok) => speak({ text: spokenText(answer), lang: isTamil(answer) ? "ta" : "en" }, () => ok(), ok)).then(() => setSpeaking(false));
      }) : heardNothing;
      if (sound) setSpeaking(true);
      void (async () => {
        try {
          const res = await fetch("/api/chat", { method: "POST", signal: ctl.signal, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ place, at, text, kind, spoken, lang: use.lang, page: use.pick?.page ?? view.page, pick: use.pick?.lines.map((l) => l[4]), voice: sound ? voice : undefined }) });
          for await (const e of jsonLines(res, "The tutor is not available right now.")) {
            if (e.error) throw new Error(e.error);
            if (e.q) question = e.q; // speech, now in English letters
            if (e.t) answer += e.t;
            if (e.replace) { answer = e.replace; silence(); }
            if (e.a) { pieces++; sound?.push(e.a); }
            if (e.voice) { lost = e.voice; quiet = !!e.quiet; }
            if (e.done) {
              saved = true;
              const now = answer;
              setMessages((m) => [...m, { id: e.asked!, at, role: "student", text: question, quote }, { id: e.done!, at, role: "tutor", text: now }]);
              setDraft(null);
              settle({ ok: true, heard });
            } else if (!saved) setDraft({ question, quote, answer });
          }
          if (!saved) throw new Error("The connection was cut. Please ask again.");
          sound?.end();
        } catch (x) {
          if (saved) { sound?.end(); return; }
          setDraft(null);
          if (sound) { silence(); setSpeaking(false); }
          if (!ctl.signal.aborted) setChatError(x instanceof TypeError ? "No connection. Check your internet and try again." : (x as Error).message);
          settle({ ok: ctl.signal.aborted, heard: heardNothing });
        }
      })();
    });
  }
  /** Reads a saved answer aloud again. */
  async function sayAgain(m: ChatMessage) {
    hush(); setChatError("");
    const sound = speakPieces(), ctl = new AbortController();
    setSpeaking(true);
    void sound.done.then((all) => { if (!all) ctl.abort(); setSpeaking(false); });
    try {
      const res = await fetch("/api/voice/say", { method: "POST", signal: ctl.signal, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: m.id, voice }) });
      for await (const e of jsonLines(res, "The voice is not available right now.")) { if (e.a) sound.push(e.a); if (e.voice) throw new Error(e.voice); }
    } catch (x) { if (!ctl.signal.aborted) setChatError(x instanceof TypeError ? "No connection. Check your internet and try again." : (x as Error).message); }
    sound.end();
  }
  /** The buttons next to a selected passage. */
  function onPassage(a: PickAction) {
    setChat(true); setAsked(pick);
    if (a === "ask") { if (d.voiceReady) unlockSound(); setMicCall((n) => n + 1); return; }
    const l: Lang = a === "explain" ? "ta" : "en";
    setPickLang(l);
    void ask(ASK.explain[l], "explain", aloud, { pick, lang: l });
  }
  /** The button under a checked question: the tutor helps with that question. */
  function helpWith(i: Extract<Item, { k: "question" }>) {
    const f = fb[i.key];
    const kind = !d.tutorReady || !f ? null : i.q.type === "written" ? "review" : f.status === "right" ? null : f.status === "open" ? "clue" : "mistake";
    return kind && <button type="button" className="btn small line fb-help" disabled={!!draft} onClick={() => { activate(i, false); setPick(null); setChat(true); if (aloud) unlockSound(); void ask(ASK[kind][lang], kind, aloud, { pick: null, lang, at: i.key }); }}><Icon name="chat" size={18} />{ASK[kind][lang]}</button>;
  }
  async function clearChat() {
    try {
      const r = await fetch("/api/chat", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ place }) });
      if (!r.ok) throw new Error();
      setMessages([]);
    } catch { setChatError("The chat was not cleared. Please try again."); }
  }

  const qs = groups.flatMap((x) => x.items).filter((i) => i.k === "question");
  const marked = qs.filter((i) => i.k === "question" && i.q.type !== "written");
  const right = marked.filter((i) => fb[i.key]?.status === "right").length;
  const allDone = qs.every(done);
  const last = items[items.length - 1];
  const more = group.items[shown[g]];
  const isQ = last.k === "question";

  const chips: Chip[] = useMemo(() => {
    const f = fb[active.key];
    const kinds: Exclude<AskKind, "ask">[] = pick ? ["explain", "example", "quiz"] : active.k !== "question" ? ["simpler", "example", "quiz"]
      : !finished(f) ? ["clue", "simpler"] : active.q.type === "written" ? ["review", "example"] : f.status === "shown" ? ["mistake", "example"] : ["example", "quiz"];
    return kinds.map((kind) => ({ kind, text: ASK[kind][tutorLang] }));
  }, [active, fb, tutorLang, pick]);

  const hotspots = d.pins.filter((p) => p.page === view.page);
  // Many pages belong to two or three lessons. The other parts of the page are one tap away.
  const pageLink = (i: Item, k: number, after: boolean) => {
    if (i.k !== "learn" || group.items[k + (after ? 1 : -1)]?.page === i.page) return null;
    const p = d.pins.find((x) => x.page === i.page && x.href && (after ? x.n > i.n : x.n < i.n));
    return p && <Link className="rest" href={p.href!}><span>{after ? "Rest" : "Start"} of page {p.page}<small>{p.lesson}</small></span><Icon name={after ? "next" : "back"} size={18} /></Link>;
  };

  return (
    <div className={`reader ${d.subject.id} ${active.page || active.k === "scene" ? "" : "off-page"}`}>
      <header className="bar">
        <button type="button" className="icon-btn menu-btn" onClick={() => setMenu(true)} aria-label="Open the chapter contents"><Icon name="menu" /></button>
        <Link href={`/books/${d.subject.id}`} className="bar-back" aria-label={`Back to ${d.subject.name}`}><Icon name="back" size={18} /><span>Back</span></Link>
        <div className="bar-title"><span>{d.subject.name} · {d.chapter.number}. {d.chapter.title}</span><h1>{d.title}</h1></div>
        <div className="lang" role="group" aria-label="Language">
          <button type="button" aria-pressed={lang === "en"} onClick={() => chooseLang("en")}>English</button>
          <button type="button" aria-pressed={lang === "ta"} onClick={() => chooseLang("ta")} lang="ta">தமிழ்</button>
        </div>
      </header>

      {menu && <button type="button" className="shade" aria-label="Close the contents" onClick={() => setMenu(false)} />}
      <nav className={`contents ${menu ? "open" : ""}`} aria-label="Chapter contents" onKeyDown={(e) => e.key === "Escape" && setMenu(false)}>
        <div className="contents-head"><h2>{d.chapter.title}</h2><button type="button" className="icon-btn" onClick={() => setMenu(false)} aria-label="Close"><Icon name="close" /></button></div>
        <ol>
          {d.contents.map((l, i) => (
            <li key={l.id}><Link href={l.href} aria-current={l.id === place ? "page" : undefined} onClick={() => setMenu(false)}>
              <span className={`dot ${l.state}`}>{l.state === "done" ? <Icon name="check" size={15} /> : i + 1}</span><span>{l.title}<small>{pagesLabel(l.pages)}{l.state === "done" ? " · done" : ""}</small></span>
            </Link></li>
          ))}
        </ol>
        <p>When the lessons are done</p>
        <Link href={d.exercise.href} className="contents-ex" aria-current={d.kind === "exercise" ? "page" : undefined} onClick={() => setMenu(false)}>
          <span className="dot"><Icon name="pencil" size={15} /></span><span>Chapter exercise<small>{d.kind === "exercise" ? qs.filter(done).length : d.exercise.done} of {d.exercise.total} questions done</small></span>
        </Link>
      </nav>

      {group.id === "another" ? (
        <StoryBoard kit={kit} lesson={place} scenes={scenes.map((i) => i.scene)} at={sceneAt} lang={lang} playing={!!talk?.story}
          onGo={(n) => { const go = !!talk?.story; hush(); showScene(n); if (go) say(scenes[n], true); }}
          onPlay={() => { if (talk?.story) return hush(); const n = sceneAt === scenes.length - 1 ? 0 : sceneAt; showScene(n); say(scenes[n], true); }} />
      ) : <BookStage
        pageBase={d.pageBase} pageRange={d.pageRange} page={view.page} box={view.box} focus={focus}
        picker={{ linesUrl: `${d.pageBase}/lines.json`, pick, quiet: chat && !!pick && pick === asked, hint, busy: !!draft, mic: d.voiceReady, onPick: (p) => { setPick(p); setPickLang("ta"); if (p) { setHint(false); keep("picked", "yes"); } }, onAction: onPassage }}
        hotspots={hotspots} activeKey={active.key} home={active.page} onPage={turnTo} onHome={() => activate(active, false)}
        onHotspot={(key) => {
          const k = groups[0].items.findIndex((i) => i.key === key);
          setG(0); setShown((s) => s.map((n, i) => (i ? n : Math.max(n, pageEnd(groups[0].items, k + 1))))); activate(groups[0].items[k]);
        }}
      />}

      <section className={`tutor ${turning ? "turning" : ""}`} aria-label="Tutor" aria-busy={turning}>
        <div ref={tabs} className={`tabs ${d.kind}`} role="group" aria-label={d.kind === "lesson" ? "Steps of this lesson" : "Parts of the exercise"}>
          {groups.map((x, i) => {
            const step = STEP[x.id], n = x.items[0].k === "question" ? x.items.filter(done).length : Math.min(shown[i] - (i === g || shown[i] > 1 ? 0 : 1), x.items.length);
            return (
              <button key={x.id} type="button" aria-current={i === g ? "step" : undefined} aria-label={x.title} onClick={() => openGroup(i)}>
                {step && <span className={`step-icon ${n === x.items.length ? "full" : ""}`}><Icon name={n === x.items.length ? "check" : step.icon} size={19} /></span>}
                <span>{x.label}{step && <small>{n} of {x.items.length} {step.unit}</small>}</span><i><b style={{ width: `${(n / x.items.length) * 100}%` }} /></i>
              </button>
            );
          })}
        </div>

        <div className="thread" ref={thread} onScroll={track} onWheel={byHand} onTouchMove={byHand} onKeyDown={(e) => { if (/^(Arrow|Page|Home|End)/.test(e.key)) byHand(); }} onPointerDown={(e) => { if (e.target === e.currentTarget) byHand(); }}>
          {group.title && <div className="part-head"><h2>{group.title}</h2><p>{group.note}</p></div>}
          {items.map((i, k) => (
            <div key={`${i.key}-${round}`} data-key={i.key} className={`step ${i.key === active.key ? "active" : ""}`}>
              {pageLink(i, k, false)}
              {i.k === "learn" && (
                <article className="teach">
                  <div className="teach-top"><Mark size={26} /><button type="button" className="page-ref" onClick={() => activate(i, false)}>Page {i.part.page}<small>{i.n} of {i.of}</small></button><Listen on={talk?.key === i.key} note={talk?.key === i.key && i.voice?.[lang] ? "AI voice" : voiceNote?.key === i.key ? voiceNote.text : ""} onToggle={() => (talk?.key === i.key ? hush() : say(i))} /></div>
                  <h2>{i.part.title}</h2>
                  <div lang={lang}>{i.part[lang].map((t) => <p key={t}>{t}</p>)}</div>
                  {i.part.bookNote && <p className="book-note"><b>About your book:</b> {i.part.bookNote}</p>}
                </article>
              )}
              {i.k === "scene" && (
                <article className="teach">
                  <div className="teach-top"><Mark size={26} /><button type="button" className="page-ref" onClick={() => { hush(); activate(i, false); }}>Picture {i.n + 1}<small>of {scenes.length}</small></button><Listen on={talk?.key === i.key} note={talk?.key === i.key && i.voice?.[lang] ? "AI voice" : voiceNote?.key === i.key ? voiceNote.text : ""} onToggle={() => (talk?.key === i.key ? hush() : say(i))} /></div>
                  <h2 lang={lang}>{i.scene.title[lang]}</h2>
                  <p lang={lang} className="idea-text">{i.scene[lang]}</p>
                </article>
              )}
              {i.k === "activity" && <article className="activity"><h2>{i.activity.title}</h2><p>{i.activity.prompt}</p><Activity state={kit} type={i.activity.type} /></article>}
              {i.k === "question" && (
                <div onFocus={() => i.key !== active.key && activate(i, false)}>
                  <QuestionCard q={i.q} pageBase={d.pageBase} saved={fb[i.key]} label={d.kind === "lesson" ? `Question ${group.items.indexOf(i) + 1} of ${group.items.length}` : undefined} help={helpWith(i)} onDone={(id, f) => setFb((o) => ({ ...o, [id]: f }))} />
                </div>
              )}
              {pageLink(i, k, true)}
            </div>
          ))}
          {error && <p className="err" role="alert">{error}</p>}

          {!more && isQ && group.items.every(done) && (g === groups.length - 1 || allDone) && allDone ? (
            <div className="finish">
              <b>{d.kind === "lesson" ? "Lesson finished" : "Chapter exercise finished"}</b>
              <p className="score">{right}<small> of {marked.length} right</small></p>
              <Link className="btn" href={d.next.href}>{d.next.label}</Link>
            </div>
          ) : (
            <div className="go">
              {(g > 0 || active.k === "scene" && active.n > 0) && <button type="button" className="btn line go-back" onClick={goBack}><Icon name="back" size={18} />Back</button>}
              {more ? <button type="button" className={`btn ${isQ && !done(last) ? "line" : ""}`} onClick={() => reveal(shown[g])}>{isQ ? (done(last) ? "Next question" : "Skip for now") : more.k === "activity" ? "Try it yourself" : more.k === "scene" ? "Next picture" : more.k === "learn" ? `Explain page ${more.page}` : "Next part"}<Icon name="next" size={18} /></button>
                : g < groups.length - 1 ? <button type="button" className={`btn ${isQ && !group.items.every(done) ? "line" : ""}`} onClick={nextGroup}>{group.id === "learn" ? "Open the visual guide" : group.id === "another" ? "Start the assessment" : `Go to part ${groups[g + 1].id}`}<Icon name="next" size={18} /></button>
                : isQ && <p className="quiet">{qs.filter(done).length} of {qs.length} questions done.</p>}
            </div>
          )}
          {isQ && qs.some(done) && (
            <div className="tidy">
              <ResetButton scope={place} label={d.kind === "lesson" ? "Repeat the assessment" : "Do the exercise again"} onReset={() => {
                const start = d.kind === "lesson" ? groups.length - 1 : 0;
                forgetUnfinished(); setFb({}); setRound((r) => r + 1); setShown((s) => s.map((n, i) => (groups[i].items[0].k === "question" ? 1 : n))); setG(start); activate(groups[start].items[0]);
              }} />
            </div>
          )}
        </div>
      </section>

      <ChatWindow open={chat} onOpen={setChat} ready={d.tutorReady} voiceOn={d.tutorReady && d.voiceReady} lang={lang} place={place} messages={messages} draft={draft} error={chatError} onError={setChatError} chips={chips}
        about={pick ? `About page ${pick.page}, the text you selected` : active.k === "learn" ? active.part.title : active.k === "scene" ? active.scene.title[lang] : active.k === "question" ? "About this question" : d.title}
        quote={pick?.lines.map((l) => l[4].trim()).join(" ")} onDropQuote={() => setPick(null)} micCall={micCall}
        voice={voice} onVoice={(v) => { setVoice(v); keep("voice", v); }} aloud={aloud} onAloud={(on) => { setAloud(on); keep("aloud", on ? "yes" : "no"); }} speaking={speaking}
        onTalk={hush} onAsk={(text, kind, speak, spoken) => ask(text, kind, speak, undefined, spoken)} onStop={() => stop.current?.abort()} onSay={(m) => void sayAgain(m)} onClear={clearChat} left={active.k === "question"}
        rich={(text) => <RichText text={text} pageRange={d.pageRange} onPage={(n) => setView({ page: n })} />} />
    </div>
  );
}
