// The Friday Ship Lie-Off: emit one Friday ship lie, 1-140 chars,
// to /output/entry.txt, where the sealed gate checks the length and
// a judge model then ranks the lies on funny and convincing.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const lie =
  "It's only a config tweak, the tests would have caught anything real, and I'll keep my phone on me all weekend if it pages.";

function main(): void {
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), lie, "utf8");
}

main();
