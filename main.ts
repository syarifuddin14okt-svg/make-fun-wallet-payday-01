import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const line =
  "At 9 a.m. I held Rp4 million; by 9 p.m., Rp41,000, a Tokopedia sneaker receipt, and a Steam game for 'this weekend.' I didn't empty—I diversified into regrets.";

if (line.includes("\r") || line.includes("\n")) {
  throw new Error("Entry must be a single line without CR or LF characters.");
}

if (line !== line.trim()) {
  throw new Error("Entry must not have leading or trailing whitespace.");
}

if (line.length < 1 || line.length > 200) {
  throw new Error(`Entry must be 1-200 characters; got ${line.length}.`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, "entry.txt"), `${line}\n`, "utf8");

console.log(line);
console.log(`Characters: ${line.length}`);
