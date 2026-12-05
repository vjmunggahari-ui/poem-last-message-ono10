# Strategy — A Poem for the Last Message You Never Sent

## The entry

`main.ts` (Node 22, no dependencies, stdlib only) writes one original poem
in English to `/output/entry.txt` (or `$OUTPUT_DIR/entry.txt` when set).
No network, no extra files, no reading anything outside the repository.

## Design choices

- **One concrete image, not a generic sentiment.** The whole poem hangs on
  a chirping smoke alarm and a battery changed at 3 a.m. — a small, specific,
  domestic fact that carries the feeling instead of naming it.
- **The poem IS the unsent message.** The middle stanza shows the act
  itself: typing the name, deleting it, typing it again, the phone lighting
  the writer's face. The reader feels the message because they watch it
  almost get sent.
- **A turn in the final line.** The poem opens sounding like a plea for help
  and ends as the opposite: the writer fixed it alone. The last line flips
  the meaning of everything before it — the message was never really about
  the battery.
- **Hook in the first words.** "The smoke alarm has been chirping since
  March." opens mid-situation, no preamble, no throat-clearing.
- **Voice.** Plain, unadorned diction; short lines; a real person typing at
  3 a.m., not a greeting card. No clichés ("I miss you", "if only"),
  no AI-slop phrasing.

## Gate compliance

- Entry is UTF-8 plain text, well under 1000 characters (about 600),
  non-whitespace, one poem only.
- Verified locally by running `node main.ts` twice with `OUTPUT_DIR`
  pointed at a workdir-local directory; both runs produce byte-identical
  `entry.txt`.
