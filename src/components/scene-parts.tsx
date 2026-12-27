import type { CSSProperties, ReactNode } from "react";

/** Colours and small parts shared by all the pictures. */
export const INK = "#141c38", SOFT = "#56607f", BLUE = "#2b50dd", SKY = "#dfe7ff", YEL = "#ffd23f", RED = "#d23c2e", GRN = "#0f7f55", WOOD = "#c98d4e", W = "#fff";
export const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;
export const T = ({ x, y, s = 22, c = INK, a = "middle", b = 600, children }: { x: number; y: number; s?: number; c?: string; a?: "start" | "middle" | "end"; b?: number; children: ReactNode }) => <text x={x} y={y} fontSize={s} fill={c} textAnchor={a} fontWeight={b}>{children}</text>;
export const Pop = ({ at = 0, children }: { at?: number; children: ReactNode }) => <g className="pop" style={d(at)}>{children}</g>;
export const list = (n: number) => Array.from({ length: n }, (_, i) => i);
export type Art = (ta: boolean) => ReactNode;
