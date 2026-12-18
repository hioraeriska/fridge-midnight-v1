import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "12:04 a.m.: I finished Priya's labeled lasagna; the leftovers voted, and I was tonight's special.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
