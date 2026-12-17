import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const card = `MIDNIGHT PANTRY RESCUE: CHILI-CRUNCH PEANUT NOODLES
Serves 1 · 10 min · one pan

INGREDIENTS (exact ratios)
80 g spaghetti or instant noodles
Sauce 2:1:1 — 2 tbsp peanut butter : 1 tbsp soy sauce : 1 tbsp hot noodle water
1 tsp vinegar/lemon · 1 tsp sugar/honey · pinch of salt
1 tbsp oil · 1 garlic clove grated (or 1/2 tsp powder) · 1/2-1 tsp chili flakes
Optional: frozen peas, fried egg, sesame seeds

METHOD
1. Boil noodles in salted water 1 min shy of packet time; save 250 ml cooking water, drain.
2. Whisk peanut butter, soy, vinegar, sugar + 1 tbsp hot water in your bowl until glossy.
3. Heat oil in the pan; fry garlic + chili 20-30 sec, fragrant not brown.
4. Noodles into bowl, chili oil over, toss hard. Splash in noodle water 1 tbsp at a time (3-5 total) until sauce clings like satin.
5. Tune: soy=salt, vinegar=brightness, sugar=tames heat. Top with peas/egg/sesame if handy.

PRO TIP: Add starchy noodle water slowly while tossing; all at once turns the sauce gluey, not silky.`;

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const file = join(outDir, "entry.txt");
writeFileSync(file, card + "\n");
chmodSync(file, 0o644);
console.log(`wrote ${file} (${card.length + 1} chars)`);
