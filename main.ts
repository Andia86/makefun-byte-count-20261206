// Byte count sprint: reads the one file in /input as raw bytes and writes
// one "value count" line per byte value that occurs, ascending, to
// /output/<id>.out. The input is never decoded as text — a byte counts
// as itself.
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const inDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const name = readdirSync(inDir).find((f) => f.endsWith(".in"));
if (!name) throw new Error("no .in file in " + inDir);
const buf = readFileSync(join(inDir, name));

const counts = new Uint32Array(256);
// One indexed pass, no decoding, no per-byte function calls: on the
// 17 MB cases the loop itself is the whole cost of the entry.
for (let i = 0; i < buf.length; i++) counts[buf[i]]++;

let out = "";
for (let v = 0; v < 256; v++) {
  if (counts[v] > 0) out += `${v} ${counts[v]}\n`;
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, name.replace(/\.in$/, ".out")), out, "latin1");
