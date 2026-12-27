import Link from "next/link";
export default function NotFound() {
  return <main className="page"><h1>We could not find that page</h1><p>The lesson may have moved.</p><Link className="btn" href="/books">Go to my books</Link></main>;
}
