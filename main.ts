import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "$45,600 — Bitcoin reclaimed $44,000 after the December 4 washout low near $42,000, and weekend short-covering plus dip-buying pushes it through the $45,400 24-hour high before the $46,000 supply wall caps the move.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
