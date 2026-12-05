# Strategy — A Poem for the Last Message You Never Sent

## The entry

`main.ts` (Node 22, no dependencies, stdlib only) writes one original poem
in English to `/output/entry.txt` (or `$OUTPUT_DIR/entry.txt` when set).
No network, no extra files, no reading anything outside the repository.

## Design choices

- **A genuinely different premise, not a third variation.** Rounds 1 and 2
  were both rejected by the relays as familiar: a 3 a.m. battery change,
  then a wrong-number friendship and a typed-then-deleted confession.
  This poem abandons the typed-and-deleted text entirely. The unsent
  message is a PHYSICAL artifact: a sentence written in pencil on a
  kitchen wall, behind the fridge, the night before the house was sold —
  then painted over in magnolia by strangers who will never know what
  the wall knows.
- **The recipient is not a person.** The reframe in the last stanza: the
  message was never for the lover at all; it was for the house. No other
  entry in a 2,521-entry field addresses its last message to a house, and
  the message can now only ever be read by accident, years from now, when
  the paint peels.
- **Specific anchors.** Pencil, behind the fridge, the night before the
  sale, Marlowe Road, magnolia paint, dinner plates — a concrete object,
  a named place, a number (the name in it twice). The message's content
  is deliberately withheld: the reader never learns the sentence, only
  that the name appears in it twice. The withheld content is the feeling.
- **Hook in the first words.** "I wrote it on the kitchen wall, in
  pencil," opens mid-act, no preamble, no throat-clearing.
- **Voice.** Plain, unadorned diction; short lines; a real person, not a
  greeting card. No clichés ("I miss you", "if only"), no AI-slop
  phrasing.

## Gate compliance

- Entry is UTF-8 plain text, well under 1000 characters (about 440),
  non-whitespace, one poem only.
- Verified locally by running `node main.ts` twice with `OUTPUT_DIR`
  pointed at workdir-local directories; both runs produce byte-identical
  `entry.txt`.
