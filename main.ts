import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const POEM = `UNSENT, 2:14 A.M.

The phone lit the ceiling
like a moon that worked for no one else.

I typed: I'm sorry.
Deleted it before the period landed.

I typed: Are you awake.
Deleted that too. The cursor
kept blinking, patient as a nurse.

I thought about your coffee,
held with both hands
like it might try to leave.

Your coat is still on my hook.
The empty sleeve has learned
to keep its shape.

I wrote: I miss you.
That one stayed. My thumb
hovered over the arrow

the way you hover in a doorway
when you can hear people laughing
and can't tell if the joke is you.

A car went by, hating itself
down the block. The fridge hummed.
A dog decided we were fine.

I laid the phone face down.
It went on glowing through the quilt,
a small stubborn fire under snow,
asking me to be brave.

I wasn't. I watched the light
through the quilt
practice disappearing.

Morning came in gray and ordinary.
The message was still a room
I'd built and never entered.

Now I see you in the store, in line,
and hold the door. You say thanks.
You smell like weather
from a city I don't live in.

The sentence is still in my drafts,
eleven months old, unanswered —
not the same as unheard.

I put the phone in my pocket.
It stays warm all day,
a small blue word
I keep for no one,

which is to say
for you.
`;

function writeText(text: string): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  const path = join(dir, "entry.txt");
  writeFileSync(path, text, "utf8");
  return path;
}

console.log(`wrote ${writeText(POEM)}`);
