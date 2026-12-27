import { Fragment } from "react";

/** Shows the tutor's plain text: **bold**, simple lists, and [page N] as a button that opens that page. */
export function RichText({ text, pageRange, onPage }: { text: string; pageRange: [first: number, last: number]; onPage: (n: number) => void }) {
  const inline = (s: string) => s.split(/(\*\*[^*]+\*\*|\[page \d+\])/gi).map((x, i) => {
    if (/^\*\*[^*]+\*\*$/.test(x)) return <b key={i}>{x.slice(2, -2)}</b>;
    const n = Number(/^\[page (\d+)\]$/i.exec(x)?.[1]);
    if (n >= pageRange[0] && n <= pageRange[1]) return <button key={i} type="button" className="page-ref" onClick={() => onPage(n)}>Page {n}</button>;
    return <Fragment key={i}>{x}</Fragment>;
  });
  const blocks: { type: "p" | "ul" | "ol"; lines: string[] }[] = [];
  for (const line of text.split("\n").map((l) => l.trim())) {
    if (!line) { blocks.push({ type: "p", lines: [] }); continue; }
    const type = /^[-•*] /.test(line) ? "ul" : /^\d+[.)] /.test(line) ? "ol" : "p";
    const last = blocks.at(-1);
    const body = type === "p" ? line : line.replace(/^([-•*]|\d+[.)]) /, "");
    if (last && last.type === type && last.lines.length) last.lines.push(body); else blocks.push({ type, lines: [body] });
  }
  return <>{blocks.filter((b) => b.lines.length).map((b, i) => {
    if (b.type === "p") return <p key={i}>{b.lines.map((l, j) => <Fragment key={j}>{j > 0 && <br />}{inline(l)}</Fragment>)}</p>;
    const T = b.type;
    return <T key={i}>{b.lines.map((l, j) => <li key={j}>{inline(l)}</li>)}</T>;
  })}</>;
}
