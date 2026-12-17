// The Pillow's Alibi: One Funny Line
// A guilty pillow defends itself for making its owner late.
// Judge criteria, most important first: (1) a pillow excuse for lateness,
// (2) an unexpected punchline, (3) a distinct pillow voice with its own
// grudges and nerve, (4) immediate clarity, (5) one crisp line <= 160 chars.
// Twelve original candidates are scored against those criteria and the
// strongest one is written out. Fully deterministic, Node standard library.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

interface Candidate {
  line: string;
  // Scores out of 10, judged by hand against the published brief.
  surprise: number; // unexpected punchline / twist
  voice: number; // distinctly a pillow: grudges, logic, nerve
  clarity: number; // laugh arrives in a single reading
  crispness: number; // single line, no padding, no second weaker joke
}

const candidates: Candidate[] = [
  {
    line: "Your Honor, he hit snooze nine times and hugged me after each one — I'm not an accomplice, I'm the getaway car with feathers.",
    surprise: 9, voice: 8, clarity: 9, crispness: 8,
  },
  {
    line: "In my defense, he whispered 'five more minutes' to me so often I legally changed my name to Five More Minutes.",
    surprise: 9, voice: 8, clarity: 10, crispness: 9,
  },
  {
    line: "He flipped me for the cold side at 3 a.m., Your Honor — so I kept him asleep till nine. Not sabotage: revenge, served chilled.",
    surprise: 10, voice: 10, clarity: 9, crispness: 9,
  },
  {
    line: "I didn't keep him asleep; he drooled on me for six hours and I stayed. That's not sabotage, that's loyalty with stains.",
    surprise: 8, voice: 9, clarity: 9, crispness: 8,
  },
  {
    line: "Blame the alarm: it screamed, he slapped it, then hugged me like I was the apology.",
    surprise: 8, voice: 7, clarity: 10, crispness: 9,
  },
  {
    line: "He set five alarms and negotiated with every one — I'm a pillow, not his parole officer.",
    surprise: 8, voice: 8, clarity: 10, crispness: 9,
  },
  {
    line: "He punches me flat every night, then acts shocked I couldn't lift him by morning.",
    surprise: 7, voice: 9, clarity: 10, crispness: 9,
  },
  {
    line: "I tried to wake him; he mistook my corner for a snooze button and thanked me.",
    surprise: 8, voice: 8, clarity: 9, crispness: 9,
  },
  {
    line: "Your Honor, I held one head. He brought the dreams, the drool, and a 2 a.m. life crisis.",
    surprise: 9, voice: 9, clarity: 9, crispness: 8,
  },
  {
    line: "He doesn't sleep on me, he collapses on me like a building — I was just doing crowd control.",
    surprise: 8, voice: 8, clarity: 9, crispness: 8,
  },
  {
    line: "If I wanted him late, I'd hide. Instead I took a face to the chest for eight hours. You're welcome.",
    surprise: 8, voice: 9, clarity: 9, crispness: 7,
  },
  {
    line: "I am 90% feathers and 10% his worst decisions; the late part was already in him.",
    surprise: 7, voice: 8, clarity: 9, crispness: 9,
  },
];

// Weighted like the brief: surprise first, then voice, clarity, crispness.
function score(c: Candidate): number {
  return c.surprise * 4 + c.voice * 3 + c.clarity * 2 + c.crispness;
}

function pickWinner(pool: Candidate[]): Candidate {
  let best: Candidate | undefined;
  for (const c of pool) {
    if (c.line.length < 1 || c.line.length > 160) continue; // the gate
    if (best === undefined || score(c) > score(best)) best = c;
  }
  if (best === undefined) throw new Error("no candidate passes the 1-160 gate");
  return best;
}

const winner = pickWinner(candidates);
const outPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, winner.line + "\n", "utf8");
console.log(`wrote ${winner.line.length} chars to ${outPath}`);
