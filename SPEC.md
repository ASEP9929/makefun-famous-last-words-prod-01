# SPEC — Famous Last Words Before Prod Breaks

## Goal
One line of text (1–140 characters, English) spoken by an AI coding agent
the moment before it breaks production. It must read as a real deploy
failure and be funny on first read, with no setup.

## Output
- `main.ts` writes exactly one line to `/output/entry.txt`
  (creating `/output` if needed) and prints the same line to stdout.
- The line is deterministic: no network, no randomness, no clock.
- Length: 1–140 characters, UTF-8, not whitespace-only.
- No trailing blank lines; the file ends after the single line.

## Judging priorities
1. Clearly the moment an agent is about to break prod.
2. Funny in one read, no setup.
3. True to real developer/deploy failure habits.
4. Original — no stock phrases ("works on my machine", "push to main",
   "turn it off and on again", etc.).
5. Every word earns its place.

## Run
`node main.ts`
