"use client";
import { useEffect } from "react";
import { speaking } from "./speak";
import { MAX_BEAT } from "./study";

const TICK = 5_000, SEND = 30_000, IDLE = 180_000;
const SIGNS = ["pointerdown", "pointermove", "keydown", "wheel", "touchmove", "scroll"] as const;

/** Counts time while this screen is in view and in use. It stops 3 minutes after the last touch, key or scroll, unless a voice is reading. */
export function useStudyTime() {
  useEffect(() => {
    let last = Date.now(), used = last, ms = 0;
    const count = () => {
      const now = Date.now(), gone = now - last;
      last = now;
      // A longer gap means that the computer was asleep.
      if (gone > 0 && gone < TICK * 3 && (now - used < IDLE || speaking())) ms = Math.min(MAX_BEAT, ms + gone);
    };
    const send = () => {
      if (ms < 1_000) return;
      const part = Math.round(ms);
      ms = 0;
      fetch("/api/time", { method: "POST", keepalive: true, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ms: part }) })
        .catch(() => { ms = Math.min(MAX_BEAT, ms + part); }); // no connection: try again with the next piece
    };
    const touch = () => { used = Date.now(); };
    const tick = setInterval(() => { if (document.visibilityState === "hidden") return; count(); if (ms >= SEND) send(); }, TICK);
    const view = () => { if (document.visibilityState === "hidden") { count(); send(); } else { last = Date.now(); touch(); } };
    const leave = () => { if (document.visibilityState === "visible") count(); send(); };
    for (const s of SIGNS) addEventListener(s, touch, { passive: true, capture: true });
    document.addEventListener("visibilitychange", view);
    addEventListener("pagehide", leave);
    return () => {
      clearInterval(tick);
      for (const s of SIGNS) removeEventListener(s, touch, { capture: true });
      document.removeEventListener("visibilitychange", view);
      removeEventListener("pagehide", leave);
      leave();
    };
  }, []);
}
