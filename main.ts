import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "Can't make it — my smoke alarm went off and my dog called an emergency meeting about it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse);
