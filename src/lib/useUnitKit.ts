"use client";
import { useCallback, useEffect, useState } from "react";
import { KITS, type UnitKit } from "@/units";

const loaded = new Map<string, UnitKit>();

/** Loads the drawings and activities of a unit while the student reads the first step. */
export function useUnitKit(unit: string) {
  const [kit, setKit] = useState(() => loaded.get(unit));
  const [failed, setFailed] = useState(false);
  const load = useCallback(() => {
    setFailed(false);
    KITS[unit]().then((m) => { loaded.set(unit, m.kit); setKit(m.kit); }, () => setFailed(true));
  }, [unit]);
  useEffect(() => { if (!loaded.has(unit)) load(); }, [unit, load]);
  return { kit, failed, retry: load };
}
export type KitState = ReturnType<typeof useUnitKit>;
