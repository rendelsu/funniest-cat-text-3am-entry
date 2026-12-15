import { mkdirSync, writeFileSync } from "node:fs";

process.umask(0o022);

const line =
  "per my last scream at 2:47, the bedroom door remains closed. this is a formal follow-up. bring snacks.";

if (line.length < 1 || line.length > 120 || line.includes("\n")) {
  throw new Error("entry line outside the 1-120 character gate");
}

mkdirSync("/output", { recursive: true, mode: 0o755 });
writeFileSync("/output/entry.txt", line + "\n", { mode: 0o644 });
