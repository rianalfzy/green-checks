// Deterministic: same line every run, no network.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Green checks everywhere. The only failing test was reality, and we don't run that one.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
