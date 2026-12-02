// Pitch the 1 kg High-Protein Pizza — entry program.
//
// Writes the pitch, one text, to /output/entry.txt.
// The gate wants UTF-8 text of 1 to 600 characters, not only whitespace,
// so the file holds exactly the pitch and nothing else: no trailing
// newline, no decoration.
//
// The pitch makes the protein concrete with ingredients and amounts a
// cook can believe — 200 g grilled chicken, 150 g mozzarella, Greek
// yoghurt in the dough, about 140 g protein across the whole kilo —
// then sells the eating (crackling crust, cheese that pulls) and keeps
// it practical (flour and shop-bought toppings, a home oven, 12 minutes
// at 240°C). The last line is the turn: a Friday-night pizza that just
// happens to carry a day's protein.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "One kilo of pizza, 140 grams of protein, zero compromise: a dough of flour and Greek yoghurt, topped with 200 g of grilled chicken, 150 g of mozzarella and a proper tomato sauce, baked 12 minutes in a home oven at 240°C. The crust still crackles, the cheese still pulls, and every slice eats like pizza, not like a gym chore — a Friday-night pizza that just happens to carry a day’s protein in a single pie. Bake it tonight.";

// Say the actual length in the error, not just that it failed: if
// this ever trips, the next person to touch the pitch knows by how
// much it missed instead of guessing. The bound is the gate's own:
// 600 characters, counted the way JavaScript counts string length.
if (LINE.length < 1 || LINE.length > 600) {
  throw new Error(`pitch is ${LINE.length} chars long; the gate accepts 1-600`);
}

// The gate also rejects whitespace-only text and wants exactly one
// line, which a length check alone does not catch: a single space
// passes it, and so does a line with a newline smuggled inside.
if (LINE.trim().length === 0 || LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single non-blank line");
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
}

main();
