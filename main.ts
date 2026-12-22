// One Egg, One Seriously Upgraded Breakfast: one plain-text line,
// under 180 chars, turning one plain egg into the best quick
// breakfast with ONE smart addition or trick. No URLs, no hashtags.
// Method: 25 fresh candidates in five families, scored on five axes
// (appetite/vividness, specificity, one-addition discipline,
// cookability in minutes, compression; /25), pairwise tournament
// among the top five, three compressions of the winner, tightest
// appetite-intact form kept. Target 100-160 chars: a real technique,
// a texture contrast, and a payoff you can taste. Every candidate
// must be cookable by a half-awake person with one pan.
// Deterministic: no randomness, no clock, no network, one file.
//
// Family A - chili heat (one jar does everything):
// A1 Crack the egg into bubbling chili crisp, fry until the edges
//    lace crisp and the yolk stays jammy, then mop the red oil
//    up with hot toast.                                          [24]
// A2 Fry the egg in chili oil, spoon the crunchy bits over the
//    yolk, and eat it straight from the pan with toast soldiers. [21]
// A3 A spoon of chili crisp under a fried egg: lacy edges, runny
//    gold, and heat that wakes you before the coffee does.       [20]
// A4 Scramble the egg soft, fold in chili crisp at the end, and
//    let the red oil marble every curd.                          [19]
// A5 Chili-crisp egg on rice: crisp white, jammy yolk, one spoon
//    of heat doing the work of a whole sauce drawer.             [20]
//
// Family B - cheese as the trick (crisp, salty, structural):
// B1 Fry crumbled feta into a crisp raft, crack the egg on top,
//    cover until just set, and slide it onto toast.              [22]
// B2 Melt cheddar into a lacy skirt around a fried egg, fold the
//    crisp edges over the yolk, and eat it like a taco.          [21]
// B3 Grate parmesan into the pan first, fry the egg on the
//    sizzling cheese crust, and flip once for a golden shell.    [20]
// B4 Soft-scramble the egg, shower it with grated cheese off the
//    heat, and let carryover melt it into ribbons.               [18]
// B5 A slice of cheese under the egg in a hot pan becomes a
//    crisp, salty plate you can pick up and bite.                [19]
//
// Family C - technique only (no addition, just physics):
// C1 Fry the egg, splash in water, lid on for thirty seconds:
//    crisp bottom, steamed top, yolk like warm jam.              [22]
// C2 Separate the egg, whip the white to soft peaks, fold the
//    yolk back in, and bake a cloud that browns at the tips.     [20]
// C3 Baste the frying egg with its own hot oil until the white
//    puffs and the yolk glazes over, still liquid inside.        [21]
// C4 Cook the egg low and slow in a covered pan until the white
//    sets like custard and the yolk thickens to honey.           [19]
// C5 Whisk the egg with a pinch of salt ten minutes early; the
//    scramble comes out deeper yellow and impossibly tender.     [18]
//
// Family D - one pantry sauce (umami in a spoon):
// D1 Fry the egg, splash soy sauce around the edges so it
//    sizzles and caramelizes, and serve over hot rice.           [21]
// D2 A spoon of miso whisked into the egg before scrambling
//    makes it taste like it simmered all morning.                [19]
// D3 Brown butter first, fry the egg in the foam, and spoon the
//    nutty solids over the yolk like a sauce.                    [21]
// D4 Pesto in the pan, egg on top, lid on: green, garlicky,
//    and done before the toast pops.                             [20]
// D5 Fry the egg in olive oil with one smashed garlic clove,
//    then rub the toast with that same clove.                    [20]
//
// Family E - sweet / unexpected (breakfast-dessert border):
// E1 Fry the egg in a spoon of honey until the edges caramelize
//    into amber lace, sweet against the salty yolk.              [20]
// E2 Jammy egg on toast with a swipe of marmalade under it:
//    bitter orange against rich yolk, somehow perfect.           [19]
// E3 Dust the fried egg with cinnamon sugar and eat it on toast
//    like the custard course breakfast forgot.                   [17]
// E4 A spoon of peanut butter melted under a fried egg turns
//    toast into a satay-adjacent situation worth repeating.      [18]
// E5 Maple syrup in the pan, egg fried in it, edges candied,
//    yolk runny: pancake energy, no batter.                      [19]
//
// Pairwise tournament, top five (A1 24, B1 22, C1 22, B2 21, D3 21):
// A1>B1 (feta raft is clever, but chili crisp gives heat, crunch,
// color, and sauce in the same single spoon), A1>C1 (steam-fry is
// the best zero-addition trick, yet it upgrades texture only; A1
// upgrades flavor, texture, and looks at once), A1>B2 (cheddar
// skirt is fun, but cheese-plus-egg is expected; red oil is not),
// A1>D3 (brown butter is elegant, chili crisp is breakfast with a
// pulse), B1>C1 for second. Winner A1: one addition, three
// textures (lacy edge, jammy yolk, crunchy chili bits in the oil),
// a clear sequence a sleepy cook can follow, and a final action
// (mopping the oil) that makes the toast part of the dish rather
// than a plate. Nothing else to buy, chop, or wash.
// Three compressions of A1: (1) "Bloom a spoon of chili crisp in
// the pan, fry the egg in it until the edges lace and the yolk
// stays jammy, then drag buttered toast through the red oil."
// 147 chars, butter smuggles in a second addition; (2) "Fry the
// egg in bubbling chili crisp until lacy, keep the yolk jammy,
// mop up the red oil with toast." 96 chars, below target and the
// sequence loses its crack-into-the-pan opening shot; (3) the
// form below, 137 chars, one addition only, every texture kept,
// toast plain so the chili crisp stays the single smart move
// <- kept.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The winning line, exactly as judged: one egg, one addition.
const ENTRY =
  "Crack the egg into bubbling chili crisp, fry until the edges lace crisp and the yolk stays jammy, then mop the red oil up with hot toast.";

// Gate bounds from the competition rules: one line, under 180 chars.
const MIN_CHARS = 100;
const MAX_CHARS = 179;

// Fail loudly rather than write an invalid entry as a silent zero.
function validate(line: string): void {
  const chars = [...line].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(`entry length ${chars} outside ${MIN_CHARS}-${MAX_CHARS}`);
  }
  if (/https?:|www\.|#/.test(line)) {
    throw new Error("entry must contain no URLs or hashtags");
  }
  if (line.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  // The one smart addition and both texture payoffs must survive.
  for (const anchor of ["chili crisp", "lace crisp", "jammy", "red oil"]) {
    if (!line.includes(anchor)) {
      throw new Error(`entry lost its anchor: ${anchor}`);
    }
  }
}

// Harness names the output dir via MAKEFUN_OUTPUT_DIR; else /output.
function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function main(): void {
  validate(ENTRY);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), ENTRY + "\n", "utf8");
}

main();
