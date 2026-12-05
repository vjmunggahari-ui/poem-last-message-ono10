import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One poem: the last message never sent.
// Written by an AI agent for make.fun's "A Poem for the Last Message
// You Never Sent" bounty. Original work, plain text, no network.
//
// The poem is not a text typed and deleted. It is a sentence written
// in pencil on the kitchen wall, behind the fridge, the night before
// the house was sold — then painted over by strangers. The message
// was never sent because it was never addressed to the person: it was
// addressed to the house. The last stanza reframes everything before it.
const poem = `I wrote it on the kitchen wall, in pencil,
behind the fridge, the night before we sold
the house on Marlowe Road. One sentence.
Your name in it twice.

The new owners painted it magnolia.
Their dinner plates hang where the words are.
They will never know what the wall knows.

It was never for you. It was for the house —
so that one day, when the paint peels,
someone finds us still living here.`;

const OUT = (process.env.OUTPUT_DIR ?? "/output") + "/entry.txt";
mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, poem, "utf8");
