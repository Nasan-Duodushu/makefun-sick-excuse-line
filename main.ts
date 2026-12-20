// "Crash Detection" — the sneeze was violent enough to trigger
// the watch's emergency protocol, which is all the sick note
// anyone should need.
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const incident = [
  "Calling in sick:",
  "I sneezed so hard my smartwatch asked if I'd been in a car crash",
  "and started dialling my emergency contact.",
];

const excuse = incident.join(" ");

if (excuse.length > 160) {
  throw new Error(`excuse runs ${excuse.length} chars, limit is 160`);
}

const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
await mkdir(destination, { recursive: true });
await writeFile(join(destination, "entry.txt"), excuse, "utf8");
console.log(`sick note filed (${excuse.length}/160 chars)`);
