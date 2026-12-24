import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "I gave your bandwidth to the smart fridge; its 4K photo of expired milk had higher QoS priority than your boss.";

// Bounty contract: a single non-empty line, capped at 160 characters.
// Reject stray carriage returns too, so the file stays exactly one line.
if (
  excuse.trim().length < 1 ||
  excuse.length > 160 ||
  /[\r\n]/.test(excuse)
) {
  throw new Error(
    `single-line excuse must be 1-160 chars with no line breaks; got ${excuse.length}`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
