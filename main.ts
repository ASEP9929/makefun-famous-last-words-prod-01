import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I changed one line, skipped the tests, and shipped it — that line was DROP TABLE users.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
