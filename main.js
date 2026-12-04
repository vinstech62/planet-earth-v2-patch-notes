'use strict';

// Planet Earth v2.0 Patch Notes — program/v1 entry.
// Writes exactly one patch-note line to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node.js standard library only. No network. Deterministic: the output is a
// fixed string, byte-identical on every run.

const fs = require('node:fs');
const path = require('node:path');

// Chosen entry line (see README.md for the head-to-head reasoning).
const LINE =
  'Known issue: the Moon drifts 3.8 cm farther away every year. Emailed twice; it has not replied.';

function main() {
  // Honor MAKEFUN_INPUT_DIR: the driver stages all cases at once, so read
  // every *.in file when the directory exists. The entry line is fixed
  // regardless of the input, and a missing input directory is not an error.
  const inputDir = process.env.MAKEFUN_INPUT_DIR;
  if (inputDir) {
    try {
      for (const entry of fs.readdirSync(inputDir, { withFileTypes: true })) {
        if (entry.isFile() && entry.name.endsWith('.in')) {
          fs.readFileSync(path.join(inputDir, entry.name), 'utf8');
        }
      }
    } catch (err) {
      if (err.code !== 'ENOENT') throw err;
    }
  }

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

  // Create the output directory only if it does not exist. Never chmod,
  // remove, or recursively delete the directory itself: only files inside
  // it are ever touched.
  const dirExisted = fs.existsSync(outputDir);
  fs.mkdirSync(outputDir, { recursive: true });
  if (!dirExisted) {
    fs.chmodSync(outputDir, 0o755);
  }

  const outFile = path.join(outputDir, 'entry.txt');
  fs.writeFileSync(outFile, LINE + '\n', 'utf8');
  fs.chmodSync(outFile, 0o644);

  // Self-check against the sealed gate: exactly one line, UTF-8, 1-180
  // characters including the trailing newline. Fail loudly rather than
  // silently shipping an entry the gate would score Valid=0.
  const written = fs.readFileSync(outFile, 'utf8');
  if (
    written !== LINE + '\n' ||
    !written.endsWith('\n') ||
    written.indexOf('\n') !== written.length - 1 ||
    written.length < 1 ||
    written.length > 180
  ) {
    throw new Error('entry.txt failed self-check: not one line of 1-180 chars');
  }
}

main();
