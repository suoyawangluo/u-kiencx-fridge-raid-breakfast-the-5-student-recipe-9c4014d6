// Fridge Raid Breakfast — u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6
// Writes one recipe text to <MAKEFUN_OUTPUT_DIR>/entry.txt.
// The grader sets MAKEFUN_OUTPUT_DIR to the output mount (/output in the
// sandbox); locally it defaults to ./output so `node main.ts` just works.
// No network, no secrets, no input files: the recipe is baked into this file.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `Golden Fridge-Raid Skillet

One pan, one hob, 10 minutes. Serves 1. About 35g protein per serving.

Ingredients:
- 2 eggs
- 40g rolled oats
- 150g Greek yogurt (100g in the mix, 50g on top)
- 30g grated cheddar
- 80g frozen mixed veg
- 1 tsp oil or butter
- Salt, black pepper, chilli flakes or hot sauce

Steps:
1. Crack the eggs into a bowl. Stir in the oats, 100g yogurt, cheddar, a pinch of salt and a good grind of pepper until thick.
2. Heat the oil in a pan over medium-high heat. Tip in the frozen veg and fry 2 minutes until hot and sizzling.
3. Pour the egg-oat mix over the veg, spread it flat, and cook 3 minutes until the underside is golden and crisp.
4. Flip it in one confident move, or slide it onto a plate and back into the pan, and cook 2 more minutes until set.
5. Slide onto a plate, dollop the remaining 50g yogurt on top, and finish with chilli flakes or hot sauce. Eat hot.

Crisp outside, soft and cheesy inside, cool yogurt on top.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
mkdirSync(outDir, { recursive: true });
const text = ENTRY.trim() + "\n";
writeFileSync(join(outDir, "entry.txt"), text, "utf8");

// Self-check against the published gate: UTF-8 text of 1 to 1000 characters
// (counted on the file exactly as written, trailing newline included).
const chars = text.length;
if (chars < 1 || chars > 1000) {
  console.error(`entry.txt is ${chars} chars, outside the 1-1000 gate`);
  process.exit(1);
}
console.log(`wrote ${join(outDir, "entry.txt")} (${chars} chars)`);
