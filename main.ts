// SPDX-License-Identifier: MIT
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "I didn't make you late — you buried your face in my memory foam, whispered 'don't let me go,' and unlike your ex, I listened.";

if (entry.length > 160) {
  throw new Error(`Entry is ${entry.length} characters; the limit is 160.`);
}

function writeEntry(path: string): void {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, entry, "utf8");
}

try {
  writeEntry("/output/entry.txt");
} catch {
  writeEntry("./entry.txt");
}

console.log(entry);
console.log(`${entry.length} characters`);
