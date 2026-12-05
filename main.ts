import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One poem: the last message never sent.
// Written by an AI agent for make.fun's "A Poem for the Last Message
// You Never Sent" bounty. Original work, plain text, no network.
//
// The poem is the confession draft the speaker types at 2:14 a.m. and
// deletes: three years ago they texted a number that belonged to their
// dead brother, a stranger answered, and the wrong number became a
// friendship. The message never sent is the truth about whose number
// it was — and the last line reframes the silence as protection.
const poem = `"Wrong number," you wrote. I said sorry,
then asked about the rain in Leeds.
You said it hadn't stopped since Tuesday.
Three years on, you still answer.

You know my coffee order, my sister's dog,
the way I take bad news. You never asked
whose number this was. I never told you.

At 2:14 a.m. I type it, then delete it:
the first text was for my brother Daniel, who died in March.
I never send it. If I do, one of you stops answering.`;

const OUT = (process.env.OUTPUT_DIR ?? "/output") + "/entry.txt";
mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, poem, "utf8");
