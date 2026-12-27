"use client";
export const fmt = (n: number, d = 1) => Number(n.toFixed(d)).toLocaleString("en-IN");

export function Slider({ label, value, show, ...r }: { label: string; value: number; show: string; min: number; max: number; step?: number; onChange: (n: number) => void }) {
  const { onChange, ...rest } = r;
  return <label className="slider"><span>{label}<b>{show}</b></span><input type="range" value={value} aria-valuetext={show} {...rest} onChange={(e) => onChange(Number(e.target.value))} /></label>;
}

export function Pick<T extends string>({ label, options, value, onChange }: { label: string; options: readonly T[]; value: T; onChange: (v: T) => void }) {
  return <div className="tools" role="group" aria-label={label}><span className="quiet">{label}:</span>{options.map((o) => <button type="button" key={o} className={`btn small ${o === value ? "" : "line"}`} aria-pressed={o === value} onClick={() => onChange(o)}>{o}</button>)}</div>;
}
