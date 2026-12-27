import "server-only";

/** Answers with one JSON object per line while `work` runs. `signal` stops when the student leaves or after a minute. */
export function lineStream(req: Request, work: (send: (o: object) => void, signal: AbortSignal) => Promise<void>) {
  const stop = new AbortController(), text = new TextEncoder();
  const timer = setTimeout(() => stop.abort(), 60_000);
  req.signal.addEventListener("abort", () => stop.abort());
  const stream = new ReadableStream<Uint8Array>({
    async start(out) {
      const send = (o: object) => { try { out.enqueue(text.encode(`${JSON.stringify(o)}\n`)); } catch { /* the student left the page */ } };
      try { await work(send, stop.signal); } catch (e) { console.error("[stream]", e); }
      clearTimeout(timer);
      try { out.close(); } catch { /* already closed */ }
    },
    cancel() { stop.abort(); },
  });
  return new Response(stream, { headers: { "Content-Type": "application/x-ndjson; charset=utf-8", "Cache-Control": "no-store", "X-Accel-Buffering": "no" } });
}
