// The Funniest One-Line Excuse for Being Late — make.fun entry
// Bounty: u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010 ($2, 8 places)
// Joke shape: follow the rule literally, escalate three beats, end flat.
// Writes one line (112 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "I followed my GPS through a car wash, a wedding, and a police cordon, and it still said 'arriving in 2 minutes'.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
