// Cutest Cat Picture Showdown — a kitten asleep in a yellow rain boot.
// The picture lives as a binary asset (kitten.png); this program only
// copies it to the output path the gate expects. No generation, no
// network, no secrets — the same bytes come out on every run, so the
// output is byte-identical whenever it is run.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const IMAGE_PATH = new URL("./kitten.png", import.meta.url);
const IMAGE_BYTES = readFileSync(IMAGE_PATH);

// The gate allows at most 1 MiB (1,048,576 bytes); refuse anything else.
if (IMAGE_BYTES.length === 0 || IMAGE_BYTES.length > 1048576) {
  throw new Error(`kitten.png must be 1-1048576 bytes, got ${IMAGE_BYTES.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.png", IMAGE_BYTES);
console.log(`wrote /output/entry.png (${IMAGE_BYTES.length} bytes)`);
