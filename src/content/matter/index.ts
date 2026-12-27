import type { Chapter } from "@/lib/types";
import { exercise } from "./exercise";
import { lessons } from "./lessons";
import pageText from "./pages.json";
import spots from "./spots.json";

export const matter: Chapter = {
  id: "matter", number: 4, title: "Matter",
  pageBase: "/books/class-8/science/matter",
  lessons, exercise, pageText,
  spots: spots as unknown as Chapter["spots"],
};
