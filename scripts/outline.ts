/** Writes src/content/outline.json. Run after changing a lesson or adding a unit: npm run outline */
import { writeFileSync } from "node:fs";
import { allUnits } from "../src/content/units";
import { outlineOf } from "../src/lib/outline";

allUnits().then((units) => {
  writeFileSync("src/content/outline.json", `[\n${units.map((u) => JSON.stringify(outlineOf(u))).join(",\n")}\n]\n`);
  console.log(`${units.length} units in the outline`);
});
