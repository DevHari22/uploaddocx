import type { ComponentType } from "react";
import type { Art } from "@/components/scene-parts";

/** The drawings and activities of one unit. The browser downloads them only when a lesson of that unit is open. */
export type UnitKit = { /** Pictures of the visual guide for each lesson id. */ art: Record<string, Art[]>; activities: Record<string, ComponentType> };

/** Add a unit here. Keep the import() calls: a normal import would send every unit to every student. */
export const KITS: Record<string, () => Promise<{ kit: UnitKit }>> = {
  measurement: () => import("./measurement"),
  forces: () => import("./forces"),
  light: () => import("./light"),
  matter: () => import("./matter"),
};
