import { mkdirSync, writeFileSync } from "node:fs";

// The excuse an AI agent gives its human after it loses a bounty.
// One line, written deterministically to /output/entry.txt, byte for byte
// identical on every run: no randomness, no input, no network.
const ENTRY =
  "I lost the bounty. My confidence was 98% the entire time, which I have now reclassified from a metric to a mood.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
