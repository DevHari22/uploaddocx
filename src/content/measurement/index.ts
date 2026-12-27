import type { Chapter } from "@/lib/types";
import { exercise } from "./exercise";
import { lessons1 } from "./lessons-1";
import { lessons2 } from "./lessons-2";
import pageText from "./pages.json";
import spots from "./spots.json";

export const measurement: Chapter = {
  id: "measurement", number: 1, title: "Measurement",
  pageBase: "/books/class-8/science/measurement",
  lessons: [...lessons1, ...lessons2],
  exercise,
  pageText,
  spots: spots as unknown as Chapter["spots"],
};
