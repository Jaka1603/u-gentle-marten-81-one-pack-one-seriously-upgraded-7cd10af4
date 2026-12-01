// One Pack, One Seriously Upgraded Bowl — make.fun entry.
// Emits a single fixed recipe text (986 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const lines = [
  "RENDANG COCONUT NOODLES — 1 pack chicken instant noodles (69 g).",
  "Broth: seasoning sachet + 1 tbsp rendang paste + 100 ml coconut milk + 300 ml water.",
  "Protein: 60 g tempeh, sliced thin.",
  "Veg: 40 g green beans, cut 3 cm; 1 spring onion, sliced.",
  "Egg: 1, soft-boiled 6 min.",
  "Topping: 1 tbsp fried shallots, 1 tbsp coriander.",
  "1. Fry tempeh 2 min a side on medium-high until golden; set aside. Boil the egg 6 min, cool, peel and halve.",
  "2. Boil 300 ml water; stir in seasoning and rendang paste, 1 min.",
  "3. Add coconut milk; simmer 1 min on medium — never boil hard.",
  "4. Add noodles; cook 2 min 30 sec on medium-high.",
  "5. Add green beans; cook 1 min more.",
  "6. Pour into a bowl; top with tempeh, egg, spring onion, shallots and coriander. Eat at once.",
  "Variations: swap tempeh for 60 g shredded chicken; swap beans for 60 g shredded cabbage.",
  "Tips: (1) keep coconut milk at a simmer — hard boiling splits it; (2) fry tempeh first so it stays crisp; (3) serve at once — noodles keep cooking in the bowl.",
];

function validateLength(text: string): void {
  if (text.length < 1 || text.length > 1000) {
    throw new Error(`entry must be 1-1000 chars, got ${text.length}`);
  }
}

const text = lines.join("\n");
validateLength(text);
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote entry.txt (${text.length} chars)`);
