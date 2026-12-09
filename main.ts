// Four Words, One Room: The Line You Said Out Loud — the one line said
// out loud to a room and immediately regretted. At a funeral, the speaker
// leans to the widow and compliments the wrong thing, then corrects
// themselves mid-breath: the correction is the regret, and it lands on
// the flowers instead of the body.
// 78 chars, 55.7% of the 140-char gate; two beats (blurt / correction);
// kicker is 4 words, inside the quote, no explanation.
import * as fs from "node:fs";

const entry =
  "At the funeral I whispered to the widow, \"He looks great. I mean the flowers.\"";

// The bounty only accepts entries between 1 and 140 characters long.
if (entry.length < 1 || entry.length > 140) {
  throw new Error(`entry is ${entry.length} chars, outside the 1-140 gate`);
}

// A stray space at either end would look sloppy, so refuse it outright.
if (entry !== entry.trim()) {
  throw new Error("entry has leading or trailing whitespace");
}

// The line is quoted speech, so it ends with a period inside the closing quote.
if (!entry.endsWith('."')) {
  throw new Error('entry must end with a period inside the closing quote');
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(`${outDir}/entry.txt`, entry, "utf8");
console.log(`wrote ${entry.length} chars to ${outDir}/entry.txt`);
