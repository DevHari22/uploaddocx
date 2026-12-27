export type StreamLine = { t?: string; q?: string; a?: string; voice?: string; quiet?: boolean; replace?: string; done?: number; asked?: number; error?: string };

/** Reads an answer that arrives as one JSON object per line. */
export async function* jsonLines(res: Response, problem: string): AsyncGenerator<StreamLine> {
  if (!res.ok || !res.body) throw new Error((await res.json().catch(() => null))?.error ?? problem);
  const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
  let buffer = "";
  for (;;) {
    const { done, value } = await reader.read();
    if (done) return;
    const lines = (buffer + value).split("\n"); buffer = lines.pop()!;
    for (const line of lines) yield JSON.parse(line) as StreamLine;
  }
}
