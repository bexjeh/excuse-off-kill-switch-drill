import { writeFileSync } from "node:fs";

const ENTRY =
  "I tested the production kill switch at noon, checkout died at once, the test passed, one alert fired, no incident was filed, and the postmortem signed it off as a clean drill.";

if (ENTRY.length < 1 || ENTRY.length > 180 || ENTRY.includes("\n")) {
  throw new Error(`entry out of gate: ${ENTRY.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
