import type { Chapter } from "@/lib/types";
import { exercise } from "./exercise";
import { lessons } from "./lessons";
import pageText from "./pages.json";
import spots from "./spots.json";

export const forces: Chapter = {
  id: "forces", number: 2, title: "Forces and Pressure",
  pageBase: "/books/class-8/science/forces",
  lessons, exercise, pageText,
  spots: spots as unknown as Chapter["spots"],
};
