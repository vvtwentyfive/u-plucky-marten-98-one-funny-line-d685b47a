import { writeFileSync, mkdirSync } from "node:fs";

const line: string =
  "I bought a planner to get organized; now it's a detailed record of everything I didn't do.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
