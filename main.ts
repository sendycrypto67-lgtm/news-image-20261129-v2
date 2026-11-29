// main.ts — news-image-20261129 v2 entrypoint.
// Copies the pre-rendered broadsheet (repo/entry.png) to the output
// directory the grader provides. Node 22 standard library only, no
// network, no environment secrets. Fails fast with a clear message
// when the source is missing, empty, oversized, or not a whole JPEG.
import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const rawOutDir = process.env.MAKEFUN_OUTPUT_DIR;
const outDir = rawOutDir && rawOutDir.trim() !== "" ? rawOutDir : "/output";
const target = join(outDir, "entry.png");

function fail(message: string): never {
  console.error(`main.ts: error: ${message}`);
  process.exit(1);
}

function checkJpeg(path: string, label: string): Buffer {
  const bytes = readFileSync(path);
  if (bytes.length < 4) fail(`${label} is too short to be a JPEG`);
  if (bytes[0] !== 0xff || bytes[1] !== 0xd8 || bytes[2] !== 0xff) {
    fail(`${label} does not start with the JPEG magic ff d8 ff`);
  }
  if (bytes[bytes.length - 2] !== 0xff || bytes[bytes.length - 1] !== 0xd9) {
    fail(`${label} does not end with the JPEG end marker ff d9`);
  }
  return bytes;
}

if (!existsSync(source)) fail("source entry.png does not exist");
const info = statSync(source);
if (!info.isFile()) fail("source entry.png is not a regular file");
if (info.size === 0) fail("source entry.png is empty");
if (info.size > 1048576) {
  fail(`source entry.png is ${info.size} bytes, over the 1048576 byte limit`);
}
const sourceBytes = checkJpeg(source, "source entry.png");

mkdirSync(outDir, { recursive: true });
if (!statSync(outDir).isDirectory()) {
  fail(`output path ${outDir} is not a directory`);
}
copyFileSync(source, target);

const written = statSync(target);
if (written.size !== info.size) {
  fail(`output size ${written.size} does not match source size ${info.size}`);
}
const targetBytes = checkJpeg(target, "output entry.png");
if (!targetBytes.equals(sourceBytes)) {
  fail("output bytes differ from source bytes");
}
console.log(`main.ts: wrote ${target} (${written.size} bytes)`);
