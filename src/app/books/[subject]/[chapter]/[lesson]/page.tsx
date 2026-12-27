import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Reader } from "@/components/Reader";
import { findLessonById } from "@/lib/catalog";
import { readerData } from "@/lib/reader";
import { requireStudent } from "@/lib/student";

type Props = { params: Promise<{ subject: string; chapter: string; lesson: string }>; searchParams: Promise<{ part?: string | string[] }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: findLessonById((await params).lesson)?.title };
}
export default async function LessonPage({ params, searchParams }: Props) {
  const student = await requireStudent();
  const p = await params;
  const data = await readerData(student, p.subject, p.chapter, p.lesson);
  if (!data) notFound();
  // ?part=3 opens the lesson at its third explained part. The numbers on the book page link to it.
  const n = Number((await searchParams).part);
  const part = Number.isInteger(n) && n >= 1 && n <= data.groups[0].items.length ? n : undefined;
  return <Reader key={`${data.place}-${part}`} {...data} part={part} />;
}
