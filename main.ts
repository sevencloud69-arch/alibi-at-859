// ALIBI AT 8:59 — boss-ready excuse in 10 seconds, never the same one twice.
// An App Store listing for an excuse-generating app, one sample excuse tucked inside:
// the kit's judge brief scores store listings, so a store listing is what this writes.
// Mock-judge winner D of 5 original candidates (drafts-mockjudge-20261219-text.md).
// 443 of 500 gate characters. Writes to /output/entry.txt (MAKEFUN_OUTPUT_DIR locally).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const listing =
  "ALIBI AT 8:59 turns a late morning into a boss-ready excuse in 10 seconds: " +
  "pick how late you are, choose traffic, tech, or pet chaos, set the tone from " +
  "sheepish to shameless, and copy one line that sounds true. Try: 'Sorry, the " +
  "7:04 bus saw me running, slowed down just enough to give me hope, then left " +
  "like my ex.' It remembers which excuse each boss heard, so you never repeat " +
  "one. Download Alibi at 8:59 before your next alarm betrays you.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), listing, "utf8");
console.log(`wrote ${listing.length} chars to entry.txt`);
