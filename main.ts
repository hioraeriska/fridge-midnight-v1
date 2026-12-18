import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "12:04 a.m.: I finished Priya's labeled lasagna; the leftovers voted, and I was tonight's special.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
