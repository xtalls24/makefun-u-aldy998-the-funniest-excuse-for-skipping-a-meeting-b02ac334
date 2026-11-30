import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "Can't make the meeting — my cat opened a bank account and I need to find out how.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse);
