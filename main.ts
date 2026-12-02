import { mkdirSync, writeFileSync } from "node:fs";

// One funny excuse for being late to work, written for
// make.fun "Late Line, Big Laugh".
// Structure: straight setup (arrived at nine, on time) undercut by the
// twist — the lateness itself was spent rehearsing the apology for it.
const LINE =
  "Sorry I'm late \u2014 I arrived at nine, then spent twenty minutes in the car park rehearsing this apology.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
