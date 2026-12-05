// A Poem for the Last Message You Never Sent.
// Node 22, standard library only, deterministic, no network.
// Writes the finished poem byte-for-byte to /output/entry.txt.
// The poem is embedded verbatim: no generation, no randomness, no I/O
// besides the single output write, so every run produces identical bytes.
import { mkdirSync, writeFileSync } from "node:fs";

const poem = `I typed it at 2 a.m. —
three lines, then deleted them,
then typed them again,
as if the words would behave
the second time around.

'I miss you' sat in the draft
like a light left on
in an empty house.

I never sent it.
Some messages are not for sending —
they are for keeping,
folded small,
carried in the pocket
of the person you were
at 2 a.m.,
when the truth was awake
and you were brave enough
to almost say it.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", poem, "utf8");
