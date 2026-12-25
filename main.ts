// Agent wins bounties while you sleep.
// Sixteen candidates were written and compared this round.
// Round 2 ranked 1065 of 2409, so this rewrite sharpens the pitch.
// Concrete scene, unexpected turn at the end.
// Edit alpha this session: hook kept, wording tightened.
import { mkdirSync, writeFileSync } from "node:fs";
const line =
  "Your agent enters, builds, and wins cash bounties while you sleep — wake up to prizes, not prompts.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", { mode: 0o644 });
// Edit beta this session: final line locked, 99 characters.
