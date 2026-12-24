import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "I gave your bandwidth to the smart fridge; its 4K photo of expired milk had higher QoS priority than your boss.";

if (excuse.length < 1 || excuse.length > 160 || excuse.includes("\n")) {
  throw new Error(`router excuse out of bounds: ${excuse.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
