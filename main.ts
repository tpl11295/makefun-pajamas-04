// The Funniest One-Line Excuse for Wearing Pajamas All Day
// Mechanism: concrete-time escalation + deadpan pact of silence.
//   "Put real pants on at 9 a.m." sets up a good-faith attempt, "took
//   them off at 9:04" collapses it in four minutes, and "we've agreed
//   never to speak of it again" turns the surrender into a solemn pact.
//   The joke lands because it is specific, human, and self-aware.
// Avoids the obvious field: pants-on-strike personification, WFH dress
// code, laundry day, "the bed won't let me go".
// Gate check: exactly one line, 98 characters, inside the 1-200 cap.
import * as fs from "node:fs";

// The line, built from its three named beats so each one can be checked:
// ATTEMPT (good-faith effort) -> COLLAPSE (four minutes later) -> PACT
// (the solemn agreement that seals the joke).
const ATTEMPT = "I put real pants on at 9 a.m.,";
const COLLAPSE = " took them off at 9:04,";
const PACT = " and we've agreed never to speak of it again.";
const LINE = [ATTEMPT, COLLAPSE, PACT].join("").valueOf();

if (LINE.length < 1 || LINE.length > 200) {
  throw new Error("entry must be 1-200 chars");
}
if (LINE.includes("\n") || LINE.trim() !== LINE) {
  throw new Error("entry must be exactly one line");
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", LINE, "utf8");
