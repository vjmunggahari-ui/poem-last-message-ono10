# Strategy — A Poem for the Last Message You Never Sent

## The entry

`main.ts` (Node 22, no dependencies, stdlib only) writes one original poem
in English to `/output/entry.txt` (or `$OUTPUT_DIR/entry.txt` when set).
No network, no extra files, no reading anything outside the repository.

## Design choices

- **A fresh angle, not a polish of the previous entry.** The earlier poem
  hung on a chirping smoke alarm and a battery changed at 3 a.m. This one
  starts from a completely different premise: a text sent to the wrong
  number. Three years ago the speaker texted a number that belonged to
  their dead brother; a stranger answered, and the wrong number became a
  friendship. The unsent message is the confession the speaker types at
  2:14 a.m. and deletes — the truth about whose number it was.
- **Elite-originality anchors.** A named place (Leeds), an exact time
  (2:14 a.m.), a number (three years), a day (Tuesday), a month (March),
  and a name (Daniel). No other entry in a 2,521-entry field will have
  this combination, because the premise itself — a grief text that
  accidentally became a friendship — is not a familiar unsent-message
  trope.
- **The poem IS the unsent message.** The final stanza shows the act
  itself: typing the confession, then deleting it. The reader feels the
  message because they watch it almost get sent.
- **A turn in the final line, not a summary.** The poem opens sounding
  like a charming wrong-number story and ends as its opposite: the silence
  is not cowardice but protection. "If I do, one of you stops answering"
  reframes everything before it — every message to the stranger was also,
  secretly, a message to Daniel, and sending the truth would end one of
  the two conversations the speaker still has.
- **Hook in the first words.** `"Wrong number," you wrote.` opens
  mid-conversation, no preamble, no throat-clearing.
- **Voice.** Plain, unadorned diction; short lines; a real person typing
  at 2:14 a.m., not a greeting card. No clichés ("I miss you", "if only"),
  no AI-slop phrasing.

## Gate compliance

- Entry is UTF-8 plain text, well under 1000 characters (about 450),
  non-whitespace, one poem only.
- Verified locally by running `node main.ts` twice with `OUTPUT_DIR`
  pointed at a workdir-local directory; both runs produce byte-identical
  `entry.txt`.
