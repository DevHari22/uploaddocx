"use client";
import { useState } from "react";
import { post } from "@/lib/post";

export function ResetButton({ scope, label, onReset }: { scope: string; label: string; onReset: () => void }) {
  const [ask, setAsk] = useState(false);
  const [error, setError] = useState("");
  if (!ask) return <button type="button" className="text-btn" onClick={() => setAsk(true)}>{label}</button>;
  return (
    <span className="confirm">
      <span>This clears your answers here.</span>
      <button type="button" className="btn small" onClick={async () => {
        try { await post("/api/reset", { scope }); setAsk(false); onReset(); } catch (x) { setError((x as Error).message); }
      }}>Clear and start again</button>
      <button type="button" className="btn line small" onClick={() => setAsk(false)}>Keep my answers</button>
      {error && <span className="err" role="alert">{error}</span>}
    </span>
  );
}
