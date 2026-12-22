import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const lines = [
  "Good Girl-inspired EDP, 50.0g (16.8% scent)",
  "Perfumer's alcohol 96%: 41.6g",
  "Tuberose absolute 1.6g; jasmine sambac absolute 1.4g",
  "Coffee CO2 1.5g; cacao absolute 1.1g",
  "Tonka absolute 1.2g; vanillin crystals 1.4g; benzaldehyde (almond) 0.2g",
  "Total 50.0g: florals lead, coffee-cacao warms the middle, almond-tonka-vanilla sweetens the base.",
  "1) Gloves on, away from flame. Alcohol in a clean glass bottle, in 30C water; never heat it directly.",
  "2) Add vanillin, swirl till dissolved. Add tonka, cacao, coffee, tuberose, jasmine; benzaldehyde last. Cap, shake 30 seconds.",
  "3) Macerate dark, 20-22C, 14 days; shake 5 seconds daily in week 1. Cure undisturbed 7 days, coffee-filter into a spray bottle; label/date it.",
  "4) Patch-test one spray inside the elbow, wait 48 hours; use only with no redness/itch, never on broken skin. Keep from eyes, children, heat.",
  "Fixes: almond sharp -> benzaldehyde 0.1g, alcohol 41.7g. Florals buried -> tuberose 1.8g, alcohol 41.4g. Too sweet -> vanillin 1.1g, alcohol 41.9g.",
];

const entry = lines.join("\n") + "\n";
if (entry.length > 1000) throw new Error("entry over 1000 characters");
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
