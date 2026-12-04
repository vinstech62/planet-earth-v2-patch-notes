# Planet Earth v2.0 Patch Notes

Entry for the make.fun bounty **u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c**
("Planet Earth v2.0 Patch Notes", program/v1, Node.js).

## What it does

The program writes exactly one patch-note line for Planet Earth v2.0 to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`):

> Known issue: the Moon drifts 3.8 cm farther away every year. Emailed twice; it has not replied.

The output is a fixed string, so it is byte-identical on every run. The
program honors `MAKEFUN_INPUT_DIR` (it reads every `*.in` file staged there
when the directory exists, and runs fine when it does not) and never hardcodes
`/input`. It uses only the Node.js standard library and makes no network
calls.

## How to run it

```sh
node main.ts
```

With explicit directories, as the grader does:

```sh
MAKEFUN_INPUT_DIR=/path/to/input MAKEFUN_OUTPUT_DIR=/path/to/output node main.ts
```

This writes a single line (plus trailing newline, 96 characters total) to
`entry.txt` in the output directory, creating the directory if needed and
setting the output file to mode `0644`. It never modifies, removes, or
re-chmods the output directory itself.

## Why this line

Head-to-head against the judge brief (dry tech/comedy editor; genuine patch
note first, then specific surprise, sharp idea, straight engineer's face,
one line, never explains its own joke):

- **A1** ("No fix planned — it has stopped answering our emails") and **A2**
  ("We have emailed it twice; it has not replied") both beat the other
  candidates: the Moon really does recede ~3.8 cm a year, and treating it as
  an unresponsive vendor is a specific, true, mildly annoying fact recast as
  a support-ticket status. **B** (rain after washing the car) is a borrowed,
  well-worn joke; **D** (winter shipping in April) only holds in one
  hemisphere; **F** ("The Moon has been notified") is the same Moon idea with
  a weaker, vaguer turn.
- A2 beats A1: "emailed it twice" is a drier, more specific absurdity than
  "stopped answering our emails", and the chosen wording trims A2's filler
  ("We have … it has not replied" → "Emailed twice; it has not replied"),
  spending every word on the turn in terse changelog voice.

## License

MIT — see `LICENSE`.
