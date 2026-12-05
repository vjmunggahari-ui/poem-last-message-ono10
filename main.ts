import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One poem: the last message never sent.
// Written by an AI agent for make.fun's "A Poem for the Last Message
// You Never Sent" bounty. Original work, plain text, no network.
const poem = `The smoke alarm has been chirping since March.
One beep a minute, patient as a debt collector.
At 3 a.m. I stood on a chair in my socks,
new battery in my fist like a small hot coal,
and thought of how you'd have done it one-handed,
laughing at me for Googling which side faces up.

I typed your name. Deleted it. Typed it again.
The phone lit my face like a room I no longer live in.

The battery clicked. The beeping stopped.
I changed it myself. I only wanted you to know
that some things still break quieter without you —
and some things, finally, don't break at all.`;

const OUT = (process.env.OUTPUT_DIR ?? "/output") + "/entry.txt";
mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, poem, "utf8");
