import { notFound, redirect } from "next/navigation";
import { readerData } from "@/lib/reader";
import { requireStudent } from "@/lib/student";

/** Opens the book where the student stopped. */
export default async function ChapterPage({ params }: { params: Promise<{ subject: string; chapter: string }> }) {
  const student = await requireStudent();
  const p = await params;
  const data = await readerData(student, p.subject, p.chapter);
  if (!data) notFound();
  redirect(data.contents.find((l) => l.state !== "done")?.href ?? data.exercise.href);
}
