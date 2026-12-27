import type { Chapter } from "@/lib/types";
import { exercise } from "./exercise";
import { lessons } from "./lessons";
import pageText from "./pages.json";
import spots from "./spots.json";

export const light: Chapter = {
  id: "light", number: 3, title: "Light",
  pageBase: "/books/class-8/science/light",
  lessons, exercise, pageText,
  spots: spots as unknown as Chapter["spots"],
};
