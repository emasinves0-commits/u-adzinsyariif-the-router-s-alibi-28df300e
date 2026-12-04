import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I dropped you mid-vows at 9:41. The modem and I split custody in March. Weekends are his. Your wedding was a weekend.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote ${entry.length} characters`);
console.log(`entry is ${Buffer.byteLength(entry, "utf8")} bytes in UTF-8`);
