// Donut Duel: The 1 kg High-Protein Recipe — recipe generator + validator
// Bounty: https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731
// Gate (from bounty brief): one complete recipe for 1 kg of high-protein flour:
// exact amounts of flour, yeast, sugar, eggs, milk, butter and salt; kneading,
// proofing and frying steps with times and temperatures; two topping/glaze
// variations; three fail-proof tips. Judged on deliciousness, beginner clarity
// and measurement accuracy.
const fs = require('fs');

// Baker's percentages are relative to flour = 1000 g (100%).
const INGREDIENTS = [
  { name: 'High-protein (bread) flour', amount: 1000, unit: 'g', pct: 100 },
  { name: 'Whole milk, lukewarm (35°C)', amount: 480, unit: 'g', pct: 48 },
  { name: 'Eggs, large (2, lightly beaten)', amount: 100, unit: 'g', pct: 10 },
  { name: 'Caster sugar', amount: 100, unit: 'g', pct: 10 },
  { name: 'Unsalted butter, softened', amount: 80, unit: 'g', pct: 8 },
  { name: 'Instant yeast', amount: 10, unit: 'g', pct: 1 },
  { name: 'Fine salt', amount: 12, unit: 'g', pct: 1.2 },
  { name: 'Vanilla extract', amount: 10, unit: 'ml', pct: 1 },
];

const FRY_TEMP_C = 175; // 170-180 C window
const FRY_SECONDS_PER_SIDE = 90;

function validate() {
  const errors = [];
  const flour = INGREDIENTS.find(i => i.name.startsWith('High-protein'));
  if (flour.amount !== 1000) errors.push(`flour must be exactly 1000 g, got ${flour.amount}`);
  const milk = INGREDIENTS.find(i => i.name.startsWith('Whole milk')).amount;
  const eggs = INGREDIENTS.find(i => i.name.startsWith('Eggs')).amount;
  const hydration = ((milk + eggs) / flour.amount) * 100;
  if (hydration < 55 || hydration > 65) errors.push(`hydration ${hydration.toFixed(1)}% outside 55-65%`);
  const yeast = INGREDIENTS.find(i => i.name.startsWith('Instant yeast')).pct;
  if (yeast < 0.8 || yeast > 1.5) errors.push(`yeast ${yeast}% outside 0.8-1.5%`);
  const salt = INGREDIENTS.find(i => i.name.startsWith('Fine salt')).pct;
  if (salt < 1 || salt > 2) errors.push(`salt ${salt}% outside 1-2%`);
  const sugar = INGREDIENTS.find(i => i.name.startsWith('Caster sugar')).pct;
  if (sugar < 8 || sugar > 12) errors.push(`sugar ${sugar}% outside 8-12%`);
  const butter = INGREDIENTS.find(i => i.name.startsWith('Unsalted butter')).pct;
  if (butter < 5 || butter > 10) errors.push(`butter ${butter}% outside 5-10%`);
  if (FRY_TEMP_C < 170 || FRY_TEMP_C > 180) errors.push(`fry temp ${FRY_TEMP_C}C outside 170-180C`);
  const total = INGREDIENTS.reduce((s, i) => s + i.amount, 0);
  return { errors, hydration, total };
}

// Scale the recipe to any flour weight (baker's % stay constant).
function scaleRecipe(flourGrams) {
  return INGREDIENTS.map(i => ({ name: i.name, amount: Math.round(i.amount * flourGrams / 1000), unit: i.unit }));
}
console.log('Half batch (500 g flour):', scaleRecipe(500).map(i => `${i.name.split(',')[0]} ${i.amount}${i.unit}`).join(', '));

const { errors, hydration, total } = validate();
console.log(`Flour: 1000 g | Hydration: ${hydration.toFixed(1)}% | Total dough: ~${total} g (~24 donuts x 70 g)`);
if (errors.length) { console.error('GATE FAILED:', errors.join('; ')); process.exit(1); }
console.log('Gate: PASS (1 kg flour, all ratios in range, fry temp in range)');

const rows = INGREDIENTS.map(i => `| ${i.name} | ${i.amount} ${i.unit} | ${i.pct}% |`).join('\n');
const recipe = `# Donut Duel: 1 kg High-Protein Flour Donuts

Makes about 24 classic ring donuts (about 70 g each). Soft inside, golden outside,
not greasy — if you follow the thermometer and the poke test.

## Ingredients (baker's %, flour = 1000 g)

| Ingredient | Amount | % |
| --- | --- | --- |
${rows}

## Method

1. **Mix (5 min):** Whisk flour, sugar, yeast and salt in a large bowl. Add milk, eggs
   and vanilla; stir until no dry flour remains. Rest 10 minutes.
2. **Knead (10-12 min):** Add the softened butter in two batches. Knead until the
   dough is smooth, elastic and passes the windowpane test (stretch a piece thin
   enough to see light through without tearing).
3. **First proof (60-90 min):** Cover and rest in a warm spot (26-28°C) until doubled
   in size.
4. **Shape (10 min):** Roll to 1.5 cm thick. Cut 8 cm rings with a 2.5 cm hole.
   Re-roll scraps once only — more handling makes tough donuts.
5. **Second proof (30-40 min):** Rest on floured trays until puffy. Poke test: a
   gentle press should spring back slowly, not instantly and not stay dented.
6. **Fry (3 min per batch):** Heat neutral oil to **175°C**. Fry 3-4 donuts at a time,
   **90 seconds per side**, until deep golden. Drain on a wire rack, never on paper.
7. **Glaze while warm:** Dip the top of each donut and let it set 10 minutes.

## Two glazes

- **Classic vanilla glaze:** 200 g icing sugar + 45 ml milk + 5 ml vanilla extract.
  Whisk until smooth and ribbon-like.
- **Chocolate ganache glaze:** 150 g dark chocolate + 120 ml hot cream. Stir until
  glossy; dip and sprinkle with chopped roasted hazelnuts if you like.

## Three fail-proof tips

1. **Trust the thermometer, not your eyes.** Below 170°C the donuts soak up oil and
   turn greasy; above 180°C they brown before the inside cooks. Keep the oil at
   175°C and let it recover between batches.
2. **Never over-proof.** If the rings collapse when you lift them, they went too far
   — the gas escapes in the fryer and they come out flat. The poke test never lies.
3. **Drain on a rack, not paper towels.** Paper traps steam underneath and the bottom
   goes soggy; a wire rack keeps every side crisp while the excess oil drips away.
`;
fs.writeFileSync(__dirname + '/recipe.md', recipe);
console.log('Wrote recipe.md');
