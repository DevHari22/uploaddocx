"use client";
import type { KitState } from "@/lib/useUnitKit";

/** Shown until the drawings of the unit are here, or when they could not be downloaded. */
function Waiting({ failed, retry }: Pick<KitState, "failed" | "retry">) {
  return failed
    ? <div className="kit-wait" role="alert"><p>This part did not load. Check your internet.</p><button type="button" className="btn small" onClick={retry}>Try again</button></div>
    : <p className="kit-wait" role="status">Loading…</p>;
}
export function ScenePicture({ state, lesson, n, ta, label }: { state: KitState; lesson: string; n: number; ta: boolean; label: string }) {
  if (!state.kit) return <Waiting {...state} />;
  return <svg viewBox="0 0 640 400" className="picture" role="img" aria-label={label}>{state.kit.art[lesson][n](ta)}</svg>;
}
export function Activity({ state, type }: { state: KitState; type: string }) {
  if (!state.kit) return <Waiting {...state} />;
  const A = state.kit.activities[type];
  return <A />;
}
