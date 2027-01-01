import { createReadStream } from "node:fs";
import { createInterface } from "node:readline";
const rl = createInterface({ input: createReadStream(process.argv[2]) });
const seen = new Set<string>();
for await (const line of rl) {
  const m = line.match(/(--sub-[a-z0-9-]+):\s*([0-9.]+s)/);
  if (m) seen.add(`${m[1]},${m[2]}`);
}
for (const row of [...seen].sort()) console.log(row);