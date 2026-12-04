// Planet Earth v2.0 Patch Notes — program/v1 entry.
// Writes one fixed patch-note line to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node 22 runs this file directly (node main.ts); it uses only the
// Node standard library, is fully deterministic, and never touches
// the network. The output line is fixed regardless of the input files.

const fs = require("node:fs");
const path = require("node:path");

const LINE =
  "Known issue: the Moon drifts 3.8 cm farther away every year. Emailed twice; it has not replied.";

function main() {
  // Honor the staged input directory: read every *.in file the driver
  // staged (the output line is fixed regardless of input). Never
  // hardcode /input, and never crash when the directory is absent.
  const inputDir = process.env.MAKEFUN_INPUT_DIR;
  if (inputDir) {
    try {
      for (const name of fs.readdirSync(inputDir)) {
        if (name.endsWith(".in")) {
          fs.readFileSync(path.join(inputDir, name), "utf8");
        }
      }
    } catch (err) {
      if (err && err.code !== "ENOENT") throw err;
    }
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

  // Create the output directory only if it is missing, and chmod it
  // 0755 only when this run created it. Never chmod, remove, or
  // recursively delete an output directory that already exists.
  const existedBefore = fs.existsSync(outDir);
  fs.mkdirSync(outDir, { recursive: true });
  if (!existedBefore) {
    fs.chmodSync(outDir, 0o755);
  }

  const outPath = path.join(outDir, "entry.txt");
  // Only replace files inside the output directory, never the directory.
  fs.writeFileSync(outPath, LINE + "\n", "utf8");
  fs.chmodSync(outPath, 0o644);

  // Post-write self-check: single line, UTF-8, 1-180 characters.
  const written = fs.readFileSync(outPath, "utf8");
  const lines = written.split("\n");
  const body = lines.length === 2 && lines[1] === "" ? lines[0] : null;
  if (body === null || body.length < 1 || body.length > 180 || body !== LINE) {
    console.error("self-check failed: entry.txt is not the expected single line");
    process.exit(1);
  }
}

main();
