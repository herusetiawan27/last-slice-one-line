// Cold Cheese Confession — the last slice speaks, for make.fun
// Bounty: u-adzinsyariif-last-slice-one-line-12be72c5
// ("Last Slice, One Line")
//
// The slice has been sitting in the box since 8 p.m., watching
// everyone claim to be full. The line gives it two things: a time
// stamp that proves the neglect (since 8 p.m.) and an accusation
// that stings because it is probably true — nobody took it because
// nobody wants to admit they are scared of cold cheese. The joke
// lands in the second half: the slice offers a dignified exit (take
// me home) and then names the cowardice behind the refusal.
//
// The program writes exactly that one line to /output/entry.txt.
// The gate allows 1–140 characters; the line is 114. One line, one
// slice, one confession — the box is closed after this.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I've sat here since 8 p.m. while you all claimed to be full — take me home, or admit you're scared of cold cheese.";

// The brief demands the slice's own voice: first person, present
// tense, speaking from inside the box. Refuse anything else.
// The voice check: the line must open in the first person, as the
// slice itself — "I've" is the slice speaking, not someone about it.
if (!LINE.startsWith("I've ")) {
  throw new Error("entry line must open in the slice's own voice");
}
if (LINE.includes("\n") || LINE.length < 1 || LINE.length > 140) {
  throw new Error("entry line must be a single line of 1-140 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
