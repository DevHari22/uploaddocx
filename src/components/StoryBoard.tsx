"use client";
import type { Scene } from "@/lib/types";
import { Icon } from "./Icon";
import type { KitState } from "@/lib/useUnitKit";
import { ScenePicture } from "./UnitDrawing";

/** The big picture board that takes the place of the book page during "Visual guide". */
export function StoryBoard({ kit, lesson, scenes, at, lang, playing, onGo, onPlay }: {
  kit: KitState; lesson: string; scenes: Scene[]; at: number; lang: "en" | "ta"; playing: boolean; onGo: (n: number) => void; onPlay: () => void;
}) {
  const s = scenes[at];
  return (
    <section className="stage story-board" aria-label="Picture story">
      <div className="board-card" key={at}>
        <h2 lang={lang}>{s.title[lang]}</h2>
        <ScenePicture state={kit} lesson={lesson} n={at} ta={lang === "ta"} label={s.title[lang]} />
      </div>
      <div className="board-bar">
        <button type="button" onClick={() => onGo(at - 1)} disabled={at === 0} aria-label="Previous picture"><Icon name="back" /></button>
        <button type="button" className="board-play" onClick={onPlay}><Icon name={playing ? "stop" : "play"} />{playing ? "Stop" : "Play the story"}</button>
        <button type="button" onClick={() => onGo(at + 1)} disabled={at === scenes.length - 1} aria-label="Next picture"><Icon name="next" /></button>
        <span className="board-dots" role="img" aria-label={`Picture ${at + 1} of ${scenes.length}`}>{scenes.map((x, i) => <i key={x.title.en} className={i <= at ? "on" : ""} />)}</span>
      </div>
    </section>
  );
}
