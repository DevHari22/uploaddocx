import type { Chapter } from "@/lib/types";

/** Add a finished unit here, then run `npm run outline`. A unit is read into memory only when somebody opens it.
 *  Unit, lesson and question ids must be different in the whole app, also between classes. */
export const UNITS: Record<string, () => Promise<Chapter>> = {
  measurement: () => import("./measurement").then((m) => m.measurement),
  forces: () => import("./forces").then((m) => m.forces),
  light: () => import("./light").then((m) => m.light),
  matter: () => import("./matter").then((m) => m.matter),
};
export const allUnits = () => Promise.all(Object.values(UNITS).map((load) => load()));
