import Link from "next/link";
import type { ReactNode } from "react";
import { BRAND } from "@/lib/brand";
import type { Student } from "@/lib/student";
import { Mark } from "./Icon";

/** The bar at the top of the dashboard and of a book. */
export function TopBar({ student, children }: { student: Student; children?: ReactNode }) {
  return (
    <header className="top">
      <Link href="/books" className="brand"><Mark size={34} /><span>{BRAND}</span></Link>
      {children}
      <div className="who"><span aria-hidden="true">{[...student.name.trim()][0]?.toUpperCase()}</span><p><b>{student.name}</b><small>Class {student.classLevel}</small></p></div>
    </header>
  );
}
