import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Reader } from "@/components/Reader";
import { readerData } from "@/lib/reader";
import { requireStudent } from "@/lib/student";

export const metadata: Metadata = { title: "Chapter exercise" };

export default async function ExercisePage({ params, searchParams }: { params: Promise<{ subject: string; chapter: string }>; searchParams: Promise<{ page?: string | string[] }> }) {
  const student = await requireStudent();
  const p = await params;
  const data = await readerData(student, p.subject, p.chapter);
  if (!data) notFound();
  // ?page=12 opens the first question printed on that page.
  const n = Number((await searchParams).page);
  const page = data.groups.some((g) => g.items.some((i) => i.page === n)) ? n : undefined;
  return <Reader key={`${data.place}-${page}`} {...data} page={page} />;
}
