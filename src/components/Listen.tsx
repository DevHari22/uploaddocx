"use client";
import { Icon } from "./Icon";

export function Listen({ on, note, onToggle }: { on: boolean; note?: string; onToggle: () => void }) {
  return <span className="listen">{note && <span className="quiet" role="status">{note}</span>}<button type="button" className={`text-btn ${on ? "talking" : ""}`} onClick={onToggle}><Icon name={on ? "stop" : "sound"} size={18} />{on ? "Stop" : "Listen"}</button></span>;
}
