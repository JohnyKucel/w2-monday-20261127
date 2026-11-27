import { mkdirSync, writeFileSync } from "node:fs";

const entry = "One star. The commute took forty minutes, my inbox took the other seven hours, and my weekend has filed for a restraining order.";

if (entry.length < 1 || entry.length > 200 || entry.trim().length === 0 || entry.includes("\n")) {
  throw new Error("entry must be one line of 1 to 200 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
