// Compound Interest — the word bank.
//
// Every entry is one compound word, split into its two halves, with the
// definition the customer asks for. The definition is the only thing that
// tells the true compound apart from the decoys: several decoy pairs on the
// shelf also spell real words, so the player has to read, not just match.
//
// Keep definitions short, vivid and unique: each one should point at exactly
// one compound in this list.

export const COMPOUNDS = [
  { a: "SUN", b: "FLOWER", def: "A tall yellow flower that turns to follow the sun" },
  { a: "BUTTER", b: "FLY", def: "An insect with bright wings that was once a caterpillar" },
  { a: "RAIN", b: "BOW", def: "A curved band of colours that appears in the sky after rain" },
  { a: "MOON", b: "LIGHT", def: "The pale glow the moon lends to a dark night" },
  { a: "STAR", b: "FISH", def: "A five-armed sea creature shaped like a star" },
  { a: "SEA", b: "HORSE", def: "A tiny upright fish with a curled tail and a horse-like head" },
  { a: "BLACK", b: "BERRY", def: "A dark, juicy berry that grows on thorny bushes" },
  { a: "STRAW", b: "BERRY", def: "A red heart-shaped berry dotted with tiny seeds" },
  { a: "BLUE", b: "BERRY", def: "A small round blue fruit that grows on bushes" },
  { a: "WATER", b: "MELON", def: "A huge green fruit with sweet red flesh and black seeds" },
  { a: "PINE", b: "APPLE", def: "A spiky tropical fruit with sweet yellow flesh" },
  { a: "CUP", b: "CAKE", def: "A tiny cake baked in a cup, often topped with frosting" },
  { a: "PAN", b: "CAKE", def: "A flat round cake fried in a pan, served with syrup" },
  { a: "POP", b: "CORN", def: "Kernels that burst into fluffy white puffs when heated" },
  { a: "FIRE", b: "FLY", def: "A beetle that blinks its own little lantern at night" },
  { a: "LADY", b: "BUG", def: "A tiny red beetle dotted with black spots" },
  { a: "DRAGON", b: "FLY", def: "A long-bodied insect with four shimmering wings" },
  { a: "HONEY", b: "MOON", def: "The holiday newlyweds take right after the wedding" },
  { a: "SWEET", b: "HEART", def: "Someone you love dearly; a term of endearment" },
  { a: "BREAK", b: "FAST", def: "The first meal of the day, which breaks the night's fast" },
  { a: "LUNCH", b: "BOX", def: "A small container that carries your midday meal" },
  { a: "BACK", b: "PACK", def: "A bag you carry on your back, for school or hiking" },
  { a: "NOTE", b: "BOOK", def: "Bound blank pages for writing notes in class" },
  { a: "KEY", b: "BOARD", def: "The board of keys you type on" },
  { a: "FOOT", b: "BALL", def: "A sport played by kicking a ball toward a goal" },
  { a: "BASE", b: "BALL", def: "A bat-and-ball game played on a diamond" },
  { a: "BASKET", b: "BALL", def: "A game where you shoot a ball through a raised hoop" },
  { a: "SNOW", b: "MAN", def: "A figure built by stacking three big snowballs" },
  { a: "SUN", b: "SHINE", def: "Bright light beaming down from the sun" },
  { a: "DAY", b: "LIGHT", def: "The natural light of the daytime sun" },
  { a: "MID", b: "NIGHT", def: "Twelve o'clock at night, the middle of the night" },
  { a: "THUNDER", b: "STORM", def: "A loud, flashing storm with rain and lightning" },
  { a: "SNOW", b: "FLAKE", def: "A single delicate crystal of falling snow" },
  { a: "RAIN", b: "DROP", def: "A single bead of falling rain" },
  { a: "WIND", b: "MILL", def: "A tall building whose giant blades spin in the wind" },
  { a: "LIGHT", b: "HOUSE", def: "A tall tower whose beam guides ships safely home" },
  { a: "BOOK", b: "STORE", def: "A shop that sells books" },
  { a: "PLAY", b: "GROUND", def: "An outdoor place with swings and slides for children" },
  { a: "SKY", b: "SCRAPER", def: "A tower so tall it seems to scrape the sky" },
  { a: "UNDER", b: "GROUND", def: "Beneath the surface of the earth; also the subway" },
  { a: "OVER", b: "COAT", def: "A long heavy coat worn over your clothes in winter" },
  { a: "FINGER", b: "PRINT", def: "The unique pattern of ridges on your fingertip" },
  { a: "EYE", b: "BROW", def: "The strip of hair above your eye" },
  { a: "TOOTH", b: "BRUSH", def: "A small brush for cleaning your teeth" },
  { a: "SUN", b: "GLASSES", def: "Dark lenses that shield your eyes from bright sun" },
  { a: "HEAD", b: "PHONES", def: "Speakers you wear over your ears to listen in private" },
  { a: "DOOR", b: "BELL", def: "The button by a door that rings inside when pressed" },
  { a: "WINDOW", b: "SILL", def: "The flat ledge at the bottom of a window" },
  { a: "BED", b: "ROOM", def: "The room where you sleep" },
  { a: "BATH", b: "ROOM", def: "The room with the bath, shower and sink" },
  { a: "CLASS", b: "ROOM", def: "The room where a class is taught" },
  { a: "HOME", b: "WORK", def: "Schoolwork you do at home" },
  { a: "SCHOOL", b: "BUS", def: "The yellow bus that carries children to school" },
  { a: "AIR", b: "PLANE", def: "A flying machine with wings that carries passengers" },
  { a: "FIRE", b: "WORKS", def: "Bursts of coloured light that explode in the night sky" },
  { a: "BIRTH", b: "DAY", def: "The anniversary of the day you were born" },
  { a: "TEA", b: "CUP", def: "A small cup for drinking tea" },
  { a: "ICE", b: "CREAM", def: "Frozen sweet cream you eat from a cone or a bowl" },
  { a: "MILK", b: "SHAKE", def: "A thick cold drink of milk and ice cream, blended" },
  { a: "CHEESE", b: "CAKE", def: "A rich cake made with soft cheese on a biscuit base" },
  { a: "GINGER", b: "BREAD", def: "Spiced brown cake, often shaped like a little man" },
  { a: "CANDY", b: "CANE", def: "A striped peppermint stick curved like a walking cane" },
  { a: "JELLY", b: "FISH", def: "A soft sea creature that drifts and can sting" },
  { a: "STAR", b: "LIGHT", def: "The faint light that comes from distant stars" },
  { a: "MOON", b: "BEAM", def: "A shaft of moonlight" },
  { a: "SUN", b: "BEAM", def: "A ray of bright sunlight" },
  { a: "RAIN", b: "COAT", def: "A waterproof coat you wear in the rain" },
  { a: "SNOW", b: "BOARD", def: "A wide board you ride standing up down snowy slopes" },
  { a: "SKATE", b: "BOARD", def: "A board on four small wheels you ride standing up" },
  { a: "STORY", b: "BOOK", def: "A book that tells a story, often for children" },
  { a: "HAND", b: "BAG", def: "A small bag carried in the hand" },
  { a: "SUIT", b: "CASE", def: "A case for packing clothes when you travel" },
  { a: "KEY", b: "CHAIN", def: "A ring that keeps your keys together" },
  { a: "DOOR", b: "MAT", def: "The mat you wipe your feet on at the door" },
  { a: "DOOR", b: "STEP", def: "The step just outside a door" },
  { a: "HALL", b: "WAY", def: "The corridor inside a house or building" },
  { a: "FIRE", b: "PLACE", def: "The hearth where a fire burns inside a house" },
  { a: "SUN", b: "SET", def: "The moment the sun sinks below the horizon" },
  { a: "SUN", b: "RISE", def: "The moment the sun climbs over the horizon" },
  { a: "DAY", b: "BREAK", def: "The first light of morning" },
  { a: "NIGHT", b: "FALL", def: "The moment darkness arrives at dusk" },
  { a: "SEA", b: "SHORE", def: "The land where the sea meets the beach" },
  { a: "SAND", b: "CASTLE", def: "A castle sculpted from wet beach sand" },
  { a: "LIFE", b: "GUARD", def: "The person who watches swimmers and rescues them" },
  { a: "LIFE", b: "TIME", def: "The whole span of a person's life" },
  { a: "SNOW", b: "BALL", def: "A ball of packed snow, for throwing or stacking" },
  { a: "FOOT", b: "PRINT", def: "The mark a foot leaves in sand or snow" },
  { a: "HAND", b: "PRINT", def: "The mark a hand leaves in paint or mud" },
  { a: "BUTTER", b: "CUP", def: "A small yellow wildflower shaped like a cup" },
];

// A tiny deterministic random generator, so a screenshot seed always deals
// the same shelf. Mulberry32: small, fast, good enough for a card game.
export function makeRng(seed) {
  let t = seed >>> 0;
  return function next() {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffle(list, rng) {
  const out = list.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

// Deal one order: the target compound plus three decoy first-halves and
// three decoy second-halves, all shuffled. Decoy halves are drawn from other
// compounds, so a wrong pairing can still spell a real word — the definition
// is what makes the target the right answer. Each side prefers one "trap":
// a decoy half that brews a REAL word with the target's other half
// (SUN + SET is a word — just not the one ordered), so the shelves bite.
export function dealOrder(used, rng) {
  const pool = COMPOUNDS.filter((c) => !used.has(c.a + c.b));
  const target = pool[Math.floor(rng() * pool.length)];
  const trapRight = shuffle(
    COMPOUNDS.filter((c) => c.b !== target.b && isRealCompound(target.a, c.b)).map(
      (c) => c.b,
    ),
    rng,
  );
  const trapLeft = shuffle(
    COMPOUNDS.filter((c) => c.a !== target.a && isRealCompound(c.a, target.b)).map(
      (c) => c.a,
    ),
    rng,
  );
  const firstPool = shuffle(
    COMPOUNDS.filter((c) => c.a !== target.a && !trapLeft.includes(c.a)).map((c) => c.a),
    rng,
  );
  const secondPool = shuffle(
    COMPOUNDS.filter((c) => c.b !== target.b && !trapRight.includes(c.b)).map((c) => c.b),
    rng,
  );
  const left = shuffle(
    [target.a, ...trapLeft.slice(0, 1), ...firstPool.slice(0, 3 - Math.min(1, trapLeft.length))],
    rng,
  );
  const right = shuffle(
    [target.b, ...trapRight.slice(0, 1), ...secondPool.slice(0, 3 - Math.min(1, trapRight.length))],
    rng,
  );
  return { target, left, right, word: target.a + target.b };
}

// Is this pairing a real compound word in the bank (even when it is not the
// order)? Used to give the player a smarter "so close" message.
export function isRealCompound(a, b) {
  return COMPOUNDS.some((c) => c.a === a && c.b === b);
}

export function findCompound(word) {
  return COMPOUNDS.find((c) => c.a + c.b === word);
}
