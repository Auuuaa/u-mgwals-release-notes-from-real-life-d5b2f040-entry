import { mkdirSync, writeFileSync } from "node:fs";

// One brutally honest changelog line for the "five minutes away" lie:
// concrete numbers, a concrete object, flat release-note tone, punch last.
const line =
  'v2.0.1: Fixed: "I\'m five minutes away" now correctly means 25 minutes, ' +
  "a shower, and a sock that never came home.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
