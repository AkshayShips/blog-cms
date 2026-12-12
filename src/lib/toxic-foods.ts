// Data for the toxic foods checker (used by the full page and the homepage preview).
export type Pet = "dogs" | "cats";
export type Item = {
  name: string;
  pets: Pet[];
  level: "Dangerous" | "Risky";
  why: string;
  signs: string;
};

export const ITEMS: Item[] = [
  { name: "Chocolate and cocoa", pets: ["dogs", "cats"], level: "Dangerous", why: "Contains theobromine and caffeine. Dark chocolate and baking chocolate are the most concentrated.", signs: "Vomiting, restlessness, fast heartbeat, tremors, seizures." },
  { name: "Xylitol (sugar-free gum, candy, some peanut butters and baked goods)", pets: ["dogs", "cats"], level: "Dangerous", why: "In dogs, xylitol can cause a sudden drop in blood sugar and liver injury, even from small amounts.", signs: "Vomiting, weakness, wobbling, collapse, seizures." },
  { name: "Grapes, raisins, currants and sultanas", pets: ["dogs", "cats"], level: "Dangerous", why: "Linked to kidney failure in dogs. The toxic dose is unpredictable, so any amount is treated as serious.", signs: "Vomiting, lethargy, reduced appetite, less urine." },
  { name: "Onions, garlic, chives and leeks", pets: ["dogs", "cats"], level: "Dangerous", why: "Can damage red blood cells and cause anemia. Cats are especially sensitive. Cooked, raw and powdered forms all count.", signs: "Pale gums, weakness, fast breathing, vomiting, dark urine (often days later)." },
  { name: "Lilies (Lilium and Hemerocallis species)", pets: ["cats"], level: "Dangerous", why: "Among the most dangerous plants for cats. Even pollen, a leaf or vase water can cause kidney failure.", signs: "Vomiting, drooling, no appetite, lethargy. Needs emergency care." },
  { name: "Macadamia nuts", pets: ["dogs"], level: "Risky", why: "Can cause weakness, tremors and vomiting in dogs.", signs: "Weak back legs, vomiting, tremors, high temperature." },
  { name: "Alcohol and raw bread dough", pets: ["dogs", "cats"], level: "Dangerous", why: "Pets are very sensitive to alcohol. Raw yeast dough also expands in the stomach and produces alcohol.", signs: "Wobbling, vomiting, swollen belly, slow breathing, collapse." },
  { name: "Coffee, tea and caffeine products", pets: ["dogs", "cats"], level: "Dangerous", why: "Caffeine over-stimulates the heart and nervous system. Includes grounds, tea bags, energy drinks and some pills.", signs: "Restlessness, panting, fast heartbeat, tremors, seizures." },
  { name: "Human pain relievers (ibuprofen, naproxen, acetaminophen/paracetamol)", pets: ["dogs", "cats"], level: "Dangerous", why: "Can cause stomach ulcers and kidney or liver damage. Acetaminophen is especially dangerous for cats. Never give human medicines unless a vet tells you to.", signs: "Vomiting, black stools, lethargy, swollen face or paws (cats), poor appetite." },
  { name: "Cooked bones", pets: ["dogs", "cats"], level: "Risky", why: "Can splinter, block the intestines or injure the mouth and throat.", signs: "Gagging, drooling, vomiting, straining, blood in stool." },
  { name: "Fatty scraps and rich leftovers", pets: ["dogs", "cats"], level: "Risky", why: "A sudden fatty meal can trigger pancreatitis, which is painful and can be serious.", signs: "Vomiting, belly pain, hunched posture, no appetite." },
  { name: "Very salty snacks and salt dough", pets: ["dogs", "cats"], level: "Risky", why: "Too much salt can cause salt poisoning with severe thirst, vomiting and neurological signs.", signs: "Vomiting, extreme thirst, tremors, seizures." },
  { name: "Moldy food and compost", pets: ["dogs", "cats"], level: "Dangerous", why: "Some molds produce toxins that cause tremors and seizures.", signs: "Vomiting, shaking, high temperature, seizures." },
  { name: "Corn on the cob", pets: ["dogs"], level: "Risky", why: "The cob is a common cause of intestinal blockage in dogs.", signs: "Repeated vomiting, belly pain, no stool, lethargy." },
  { name: "Milk and dairy", pets: ["cats", "dogs"], level: "Risky", why: "Many adult pets are lactose intolerant. Not poisonous, but often causes diarrhea and an upset stomach.", signs: "Gas, loose stool, vomiting." },
  { name: "Essential oils and tea tree oil", pets: ["cats", "dogs"], level: "Dangerous", why: "Concentrated oils can be absorbed through skin or swallowed when grooming. Cats are especially sensitive.", signs: "Drooling, wobbling, vomiting, low body temperature, tremors." },
];

