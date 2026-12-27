"use client";
export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return <main className="page"><h1>Something went wrong</h1><p>Your saved answers are safe. Please try again.</p><button className="btn" onClick={reset}>Try again</button></main>;
}
