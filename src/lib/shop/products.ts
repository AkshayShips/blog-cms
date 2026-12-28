// Shop catalogue. Descriptions are our own words. No prices: Amazon only allows
// prices that come from its API, so shoppers see the live price on Amazon.
export type Product = {
  id: string;
  name: string;
  category: string;
  pet: "dog" | "cat" | "both";
  /** 1 budget, 2 mid-range, 3 premium (our rough grouping, not a price). */
  tier: number;
  about: string;
  check: string;
};

export const PRODUCTS: Product[] = [
  {
    "id": "purina-pro-plan-adult-chicken-rice-dry-dog-food",
    "name": "Purina Pro Plan Adult Chicken & Rice Dry Dog Food",
    "category": "Food",
    "pet": "dog",
    "tier": 2,
    "about": "An everyday kibble for adult dogs with chicken as a main ingredient, mixed with shredded pieces for texture. A widely stocked option from a large manufacturer.",
    "check": "Pick the formula for your dog's life stage and size, and change foods gradually over about a week."
  },
  {
    "id": "hill-s-science-diet-adult-dry-dog-food",
    "name": "Hill's Science Diet Adult Dry Dog Food",
    "category": "Food",
    "pet": "dog",
    "tier": 3,
    "about": "A dry food for adult dogs from a brand often stocked by vet clinics, sold in several protein and breed-size versions.",
    "check": "This is not a prescription diet. Ask your vet if your dog has a medical condition."
  },
  {
    "id": "royal-canin-size-health-nutrition-puppy-food",
    "name": "Royal Canin Size Health Nutrition Puppy Food",
    "category": "Food",
    "pet": "dog",
    "tier": 3,
    "about": "Puppy kibble sold by expected adult size, with kibble shape and nutrients adjusted for each group.",
    "check": "Choose by expected adult weight, not current weight."
  },
  {
    "id": "iams-proactive-health-adult-minichunks",
    "name": "Iams ProActive Health Adult MiniChunks",
    "category": "Food",
    "pet": "dog",
    "tier": 1,
    "about": "A lower-cost chicken-based kibble with small pieces that suit many adult dogs.",
    "check": "Measure portions by body condition, using the bag chart only as a starting point."
  },
  {
    "id": "blue-buffalo-life-protection-formula-adult-dog-food",
    "name": "Blue Buffalo Life Protection Formula Adult Dog Food",
    "category": "Food",
    "pet": "dog",
    "tier": 2,
    "about": "A dry food that lists meat first and includes whole grains, fruit and vegetables.",
    "check": "Compare calories per cup before switching, as they differ between brands."
  },
  {
    "id": "purina-one-smartblend-adult-dry-dog-food",
    "name": "Purina ONE SmartBlend Adult Dry Dog Food",
    "category": "Food",
    "pet": "dog",
    "tier": 1,
    "about": "A budget-friendly everyday food that combines crunchy kibble with tender morsels.",
    "check": "Check the life stage statement on the bag."
  },
  {
    "id": "purina-pro-plan-adult-dry-cat-food",
    "name": "Purina Pro Plan Adult Dry Cat Food",
    "category": "Food",
    "pet": "cat",
    "tier": 2,
    "about": "A protein-forward dry food for adult cats, available in several recipes.",
    "check": "Cats drink little, so consider adding wet food and keep water fresh."
  },
  {
    "id": "hill-s-science-diet-indoor-cat-dry-food",
    "name": "Hill's Science Diet Indoor Cat Dry Food",
    "category": "Food",
    "pet": "cat",
    "tier": 2,
    "about": "A dry food aimed at less active indoor cats, with fibre to support hairball control.",
    "check": "Weigh portions, because indoor cats gain weight easily."
  },
  {
    "id": "royal-canin-kitten-dry-food",
    "name": "Royal Canin Kitten Dry Food",
    "category": "Food",
    "pet": "cat",
    "tier": 3,
    "about": "Small kibble made for the fast growth stage of kittens.",
    "check": "Switch to adult food when your vet advises, usually around one year."
  },
  {
    "id": "purina-fancy-feast-classic-pate-variety-pack",
    "name": "Purina Fancy Feast Classic Pate Variety Pack",
    "category": "Food",
    "pet": "cat",
    "tier": 1,
    "about": "Small cans of smooth wet food in mixed flavours, handy for adding moisture to a cat's day.",
    "check": "Check each flavour is labelled complete and balanced, not for supplemental feeding."
  },
  {
    "id": "sheba-perfect-portions-wet-cat-food",
    "name": "Sheba Perfect Portions Wet Cat Food",
    "category": "Food",
    "pet": "cat",
    "tier": 2,
    "about": "Twin-pack trays that give single servings, so there is less half-used food in the fridge.",
    "check": "Count the calories from trays alongside any dry food."
  },
  {
    "id": "weruva-cats-in-the-kitchen-variety-pack",
    "name": "Weruva Cats in the Kitchen Variety Pack",
    "category": "Food",
    "pet": "cat",
    "tier": 3,
    "about": "Wet food with visible shreds in broth, popular with cats that prefer texture to pate.",
    "check": "Confirm the recipe is complete and balanced for your cat's age."
  },
  {
    "id": "greenies-original-dental-dog-treats",
    "name": "Greenies Original Dental Dog Treats",
    "category": "Treats and chews",
    "pet": "dog",
    "tier": 2,
    "about": "A chewable daily treat shaped to scrape teeth as the dog works through it.",
    "check": "Match the size to body weight and supervise. It does not replace brushing."
  },
  {
    "id": "greenies-feline-dental-cat-treats",
    "name": "Greenies Feline Dental Cat Treats",
    "category": "Treats and chews",
    "pet": "cat",
    "tier": 1,
    "about": "Small crunchy treats designed to help reduce tartar in cats.",
    "check": "Treats add calories, so reduce meals slightly."
  },
  {
    "id": "milk-bone-original-dog-biscuits",
    "name": "Milk-Bone Original Dog Biscuits",
    "category": "Treats and chews",
    "pet": "dog",
    "tier": 1,
    "about": "A classic hard biscuit for rewards, sold in several sizes.",
    "check": "Keep treats to a small share of daily calories."
  },
  {
    "id": "zuke-s-mini-naturals-training-treats",
    "name": "Zuke's Mini Naturals Training Treats",
    "category": "Treats and chews",
    "pet": "dog",
    "tier": 2,
    "about": "Tiny soft treats that are quick to eat, which keeps training sessions moving.",
    "check": "Break them smaller for small dogs."
  },
  {
    "id": "wellness-soft-puppy-bites",
    "name": "Wellness Soft Puppy Bites",
    "category": "Treats and chews",
    "pet": "dog",
    "tier": 2,
    "about": "Soft, small rewards made with puppies in mind.",
    "check": "Introduce one new treat at a time."
  },
  {
    "id": "greenies-pill-pockets-for-dogs",
    "name": "Greenies Pill Pockets for Dogs",
    "category": "Treats and chews",
    "pet": "dog",
    "tier": 2,
    "about": "Soft pouches that wrap around a tablet or capsule to make dosing easier.",
    "check": "Ask your vet whether the medicine can be given with food."
  },
  {
    "id": "greenies-pill-pockets-for-cats",
    "name": "Greenies Pill Pockets for Cats",
    "category": "Treats and chews",
    "pet": "cat",
    "tier": 2,
    "about": "A smaller soft pouch for hiding cat tablets.",
    "check": "Never crush or open medicine unless your vet says it is safe."
  },
  {
    "id": "inaba-churu-lickable-cat-treats",
    "name": "Inaba Churu Lickable Cat Treats",
    "category": "Treats and chews",
    "pet": "cat",
    "tier": 2,
    "about": "A creamy puree in a tube that can be hand-fed, useful for bonding and coaxing shy cats.",
    "check": "It is a treat, not a meal."
  },
  {
    "id": "temptations-classic-crunchy-cat-treats",
    "name": "Temptations Classic Crunchy Cat Treats",
    "category": "Treats and chews",
    "pet": "cat",
    "tier": 1,
    "about": "Crunchy outside and soft inside, a common low-cost reward.",
    "check": "Easy to overfeed, so count them out."
  },
  {
    "id": "purebites-freeze-dried-chicken-breast-treats",
    "name": "PureBites Freeze Dried Chicken Breast Treats",
    "category": "Treats and chews",
    "pet": "both",
    "tier": 2,
    "about": "A single-ingredient treat of freeze-dried chicken that crumbles well over food.",
    "check": "Wash hands after handling and store sealed."
  },
  {
    "id": "benebone-wishbone-chew-toy",
    "name": "Benebone Wishbone Chew Toy",
    "category": "Treats and chews",
    "pet": "dog",
    "tier": 2,
    "about": "A hard flavoured nylon chew with a shape dogs can prop up with their paws.",
    "check": "Hard chews can crack teeth. Bin it when worn small."
  },
  {
    "id": "whimzees-natural-dental-dog-chews",
    "name": "Whimzees Natural Dental Dog Chews",
    "category": "Treats and chews",
    "pet": "dog",
    "tier": 2,
    "about": "Plant-based chews with ridges and grooves in various shapes.",
    "check": "Choose by weight and supervise gulpers."
  },
  {
    "id": "virbac-c-e-t-enzymatic-toothpaste",
    "name": "Virbac C.E.T. Enzymatic Toothpaste",
    "category": "Dental care",
    "pet": "both",
    "tier": 2,
    "about": "A pet toothpaste with enzymes, made to be swallowed rather than rinsed.",
    "check": "Never use human toothpaste, which can contain xylitol or too much fluoride."
  },
  {
    "id": "vet-s-best-dental-care-gel-and-toothbrush-kit",
    "name": "Vet's Best Dental Care Gel and Toothbrush Kit",
    "category": "Dental care",
    "pet": "dog",
    "tier": 1,
    "about": "A starter kit with a gel and brush for dogs new to brushing.",
    "check": "Introduce it over several days with rewards."
  },
  {
    "id": "arm-hammer-dog-dental-kit",
    "name": "Arm & Hammer Dog Dental Kit",
    "category": "Dental care",
    "pet": "dog",
    "tier": 1,
    "about": "A low-cost brush and paste set for basic home care.",
    "check": "Read the ingredient list and stop if gums bleed often."
  },
  {
    "id": "h-h-pets-dog-and-cat-finger-toothbrushes",
    "name": "H&H Pets Dog and Cat Finger Toothbrushes",
    "category": "Dental care",
    "pet": "both",
    "tier": 1,
    "about": "Soft rubber caps that fit on a fingertip for gentle brushing.",
    "check": "Do not use on a pet that bites."
  },
  {
    "id": "tropiclean-fresh-breath-water-additive",
    "name": "TropiClean Fresh Breath Water Additive",
    "category": "Dental care",
    "pet": "dog",
    "tier": 2,
    "about": "A liquid added to drinking water to freshen breath.",
    "check": "Check your pet still drinks normally. Sudden bad breath needs a vet."
  },
  {
    "id": "nylabone-advanced-oral-care-dog-dental-kit",
    "name": "Nylabone Advanced Oral Care Dog Dental Kit",
    "category": "Dental care",
    "pet": "dog",
    "tier": 1,
    "about": "A kit with paste and brushes, including a finger brush.",
    "check": "Start with the outer surfaces of the back teeth."
  },
  {
    "id": "furminator-undercoat-deshedding-tool",
    "name": "FURminator Undercoat Deshedding Tool",
    "category": "Grooming",
    "pet": "both",
    "tier": 3,
    "about": "A comb-like blade that lifts loose undercoat from shedding breeds. Sold in sizes and hair lengths.",
    "check": "Use light strokes. It is unsuitable for some curly or single-coated pets."
  },
  {
    "id": "hertzko-self-cleaning-slicker-brush",
    "name": "Hertzko Self-Cleaning Slicker Brush",
    "category": "Grooming",
    "pet": "both",
    "tier": 1,
    "about": "A fine-bristled brush with a button that pushes trapped hair off.",
    "check": "Brush gently to avoid scratching the skin."
  },
  {
    "id": "kong-zoomgroom-dog-brush",
    "name": "KONG ZoomGroom Dog Brush",
    "category": "Grooming",
    "pet": "dog",
    "tier": 1,
    "about": "A rubber curry brush that works wet or dry on short coats.",
    "check": "It will not remove deep mats."
  },
  {
    "id": "safari-pin-and-bristle-brush-for-dogs",
    "name": "Safari Pin and Bristle Brush for Dogs",
    "category": "Grooming",
    "pet": "dog",
    "tier": 1,
    "about": "A two-sided brush for detangling and then smoothing the coat.",
    "check": "Check coat type suits pins before buying."
  },
  {
    "id": "greyhound-style-stainless-steel-pet-comb",
    "name": "Greyhound Style Stainless Steel Pet Comb",
    "category": "Grooming",
    "pet": "both",
    "tier": 1,
    "about": "A metal comb with wide and narrow teeth for finding tangles and flea dirt.",
    "check": "Work from the tips of the hair toward the skin."
  },
  {
    "id": "chris-christensen-buttercomb",
    "name": "Chris Christensen Buttercomb",
    "category": "Grooming",
    "pet": "both",
    "tier": 3,
    "about": "A smooth, well-finished comb used by professional groomers.",
    "check": "Worth it mainly for long coats."
  },
  {
    "id": "earthbath-oatmeal-and-aloe-pet-shampoo",
    "name": "Earthbath Oatmeal and Aloe Pet Shampoo",
    "category": "Grooming",
    "pet": "both",
    "tier": 2,
    "about": "A soap-free shampoo for dogs and cats with dry skin.",
    "check": "Persistent itching needs a vet, not a new shampoo."
  },
  {
    "id": "burt-s-bees-oatmeal-dog-shampoo",
    "name": "Burt's Bees Oatmeal Dog Shampoo",
    "category": "Grooming",
    "pet": "dog",
    "tier": 1,
    "about": "A mild shampoo with colloidal oat for routine baths.",
    "check": "Keep it out of eyes and ears."
  },
  {
    "id": "vet-s-best-waterless-cat-bath-foam",
    "name": "Vet's Best Waterless Cat Bath Foam",
    "category": "Grooming",
    "pet": "cat",
    "tier": 1,
    "about": "A no-rinse foam for cats that dislike water.",
    "check": "Use only products labelled safe for cats."
  },
  {
    "id": "dremel-pet-nail-grooming-kit",
    "name": "Dremel Pet Nail Grooming Kit",
    "category": "Grooming",
    "pet": "both",
    "tier": 3,
    "about": "A rotary grinder that files nails gradually instead of clipping them.",
    "check": "Touch each nail briefly to avoid heat."
  },
  {
    "id": "safari-professional-nail-trimmer",
    "name": "Safari Professional Nail Trimmer",
    "category": "Grooming",
    "pet": "dog",
    "tier": 1,
    "about": "A scissor-style clipper with a safety stop for dog nails.",
    "check": "Trim small amounts and keep styptic powder nearby."
  },
  {
    "id": "jw-pet-gripsoft-cat-nail-clipper",
    "name": "JW Pet GripSoft Cat Nail Clipper",
    "category": "Grooming",
    "pet": "cat",
    "tier": 1,
    "about": "A small clipper sized for cat claws.",
    "check": "Cut only the clear tip, avoiding the pink quick."
  },
  {
    "id": "miracle-care-kwik-stop-styptic-powder",
    "name": "Miracle Care Kwik Stop Styptic Powder",
    "category": "Grooming",
    "pet": "both",
    "tier": 1,
    "about": "A powder that helps stop minor bleeding from a nail cut too short.",
    "check": "Heavy or ongoing bleeding needs a vet."
  },
  {
    "id": "wahl-pet-clipper-kit",
    "name": "Wahl Pet Clipper Kit",
    "category": "Grooming",
    "pet": "both",
    "tier": 2,
    "about": "A home clipper set with guide combs for light trims.",
    "check": "Do not cut mats close to skin. Ask a groomer."
  },
  {
    "id": "earth-rated-dog-grooming-wipes",
    "name": "Earth Rated Dog Grooming Wipes",
    "category": "Grooming",
    "pet": "both",
    "tier": 1,
    "about": "Large wipes for paws and coat between baths.",
    "check": "Dispose of in the bin, not the toilet."
  },
  {
    "id": "virbac-epi-otic-advanced-ear-cleanser",
    "name": "Virbac Epi-Otic Advanced Ear Cleanser",
    "category": "Ear, eye and paw care",
    "pet": "both",
    "tier": 2,
    "about": "A vet-brand liquid for routine ear cleaning.",
    "check": "Do not clean painful, red or smelly ears. See a vet first."
  },
  {
    "id": "zymox-ear-solution",
    "name": "Zymox Ear Solution",
    "category": "Ear, eye and paw care",
    "pet": "both",
    "tier": 3,
    "about": "An enzyme-based ear product sold with and without hydrocortisone.",
    "check": "Use only after a vet has checked the ear."
  },
  {
    "id": "vetericyn-plus-eye-wash",
    "name": "Vetericyn Plus Eye Wash",
    "category": "Ear, eye and paw care",
    "pet": "both",
    "tier": 2,
    "about": "A sterile rinse for flushing debris from around the eyes.",
    "check": "Squinting, cloudiness or injury is urgent."
  },
  {
    "id": "vet-s-best-ear-relief-wash",
    "name": "Vet's Best Ear Relief Wash",
    "category": "Ear, eye and paw care",
    "pet": "dog",
    "tier": 1,
    "about": "A plant-based wash for keeping the outer ear clean.",
    "check": "Never push anything into the ear canal."
  },
  {
    "id": "musher-s-secret-paw-protection-wax",
    "name": "Musher's Secret Paw Protection Wax",
    "category": "Ear, eye and paw care",
    "pet": "dog",
    "tier": 2,
    "about": "A wax that forms a barrier against snow, salt and rough ground.",
    "check": "Wipe and check paws after walks."
  },
  {
    "id": "burt-s-bees-paw-and-nose-lotion",
    "name": "Burt's Bees Paw and Nose Lotion",
    "category": "Ear, eye and paw care",
    "pet": "dog",
    "tier": 1,
    "about": "A moisturising lotion for dry pads and noses.",
    "check": "Cracks that bleed or a changing nose need a vet."
  },
  {
    "id": "qumy-dog-boots",
    "name": "QUMY Dog Boots",
    "category": "Ear, eye and paw care",
    "pet": "dog",
    "tier": 2,
    "about": "Boots with straps and grippy soles for hot, icy or rough surfaces.",
    "check": "Measure paw width carefully and allow a settling-in period."
  },
  {
    "id": "frontline-plus-for-dogs",
    "name": "Frontline Plus for Dogs",
    "category": "Flea, tick and parasite control",
    "pet": "dog",
    "tier": 3,
    "about": "A monthly spot-on for fleas and ticks, sold by weight band.",
    "check": "Ask your vet first. Never use a dog product on a cat."
  },
  {
    "id": "frontline-plus-for-cats",
    "name": "Frontline Plus for Cats",
    "category": "Flea, tick and parasite control",
    "pet": "cat",
    "tier": 3,
    "about": "A monthly spot-on for fleas and ticks on cats and older kittens.",
    "check": "Check the minimum age and weight on the label."
  },
  {
    "id": "advantage-ii-flea-treatment-for-cats",
    "name": "Advantage II Flea Treatment for Cats",
    "category": "Flea, tick and parasite control",
    "pet": "cat",
    "tier": 3,
    "about": "A topical flea treatment by weight. It does not cover ticks.",
    "check": "Ask your vet which parasites matter where you live."
  },
  {
    "id": "capstar-flea-tablets",
    "name": "Capstar Flea Tablets",
    "category": "Flea, tick and parasite control",
    "pet": "both",
    "tier": 2,
    "about": "A fast, short-acting tablet that kills adult fleas already on the pet.",
    "check": "It gives no lasting protection. Follow weight limits."
  },
  {
    "id": "safari-flea-comb",
    "name": "Safari Flea Comb",
    "category": "Flea, tick and parasite control",
    "pet": "both",
    "tier": 1,
    "about": "A fine-toothed comb for checking and removing fleas.",
    "check": "Drop caught fleas into soapy water."
  },
  {
    "id": "tickcheck-tick-remover-set",
    "name": "TickCheck Tick Remover Set",
    "category": "Flea, tick and parasite control",
    "pet": "both",
    "tier": 1,
    "about": "Fine tweezers for gripping a tick close to the skin.",
    "check": "Pull steadily without twisting or burning, and watch the site."
  },
  {
    "id": "arca-pet-cat-and-dog-first-aid-kit",
    "name": "ARCA PET Cat and Dog First Aid Kit",
    "category": "First aid and health",
    "pet": "both",
    "tier": 2,
    "about": "A compact pouch of basic bandaging and cleaning supplies.",
    "check": "Add your vet's and a poison line number. It is not a substitute for care."
  },
  {
    "id": "kurgo-pet-first-aid-kit",
    "name": "Kurgo Pet First Aid Kit",
    "category": "First aid and health",
    "pet": "dog",
    "tier": 2,
    "about": "A portable kit made for travel and hikes.",
    "check": "Check expiry dates twice a year."
  },
  {
    "id": "vetericyn-plus-wound-and-skin-care-spray",
    "name": "Vetericyn Plus Wound and Skin Care Spray",
    "category": "First aid and health",
    "pet": "both",
    "tier": 2,
    "about": "A rinse-style spray for minor scrapes.",
    "check": "Deep wounds and bites need a vet the same day."
  },
  {
    "id": "3m-vetrap-bandaging-tape",
    "name": "3M Vetrap Bandaging Tape",
    "category": "First aid and health",
    "pet": "both",
    "tier": 1,
    "about": "A self-sticking wrap that does not cling to fur.",
    "check": "Wrapping too tight can cut circulation."
  },
  {
    "id": "comfy-cone-e-collar",
    "name": "Comfy Cone E-Collar",
    "category": "First aid and health",
    "pet": "both",
    "tier": 2,
    "about": "A soft padded recovery collar to stop licking.",
    "check": "Measure neck and snout length."
  },
  {
    "id": "suitical-recovery-suit-for-dogs",
    "name": "Suitical Recovery Suit for Dogs",
    "category": "First aid and health",
    "pet": "dog",
    "tier": 3,
    "about": "A fitted garment that covers the torso after surgery or for skin spots.",
    "check": "Confirm with your vet that it suits the wound site."
  },
  {
    "id": "iproven-pet-thermometer",
    "name": "iProven Pet Thermometer",
    "category": "First aid and health",
    "pet": "both",
    "tier": 1,
    "about": "A digital rectal thermometer for pets.",
    "check": "Ask a vet to show you how first."
  },
  {
    "id": "greater-goods-digital-pet-scale",
    "name": "Greater Goods Digital Pet Scale",
    "category": "First aid and health",
    "pet": "both",
    "tier": 2,
    "about": "A flat scale for tracking the weight of cats and small dogs.",
    "check": "Weigh at the same time each week."
  },
  {
    "id": "ezy-dose-pet-pill-splitter",
    "name": "Ezy Dose Pet Pill Splitter",
    "category": "First aid and health",
    "pet": "both",
    "tier": 1,
    "about": "A small device for halving tablets cleanly.",
    "check": "Some tablets must not be split."
  },
  {
    "id": "nutramax-cosequin-joint-supplement-for-dogs",
    "name": "Nutramax Cosequin Joint Supplement for Dogs",
    "category": "First aid and health",
    "pet": "dog",
    "tier": 3,
    "about": "A glucosamine and chondroitin chew. Evidence for benefit is mixed.",
    "check": "Talk to your vet about pain, weight and proven options first."
  },
  {
    "id": "nutramax-proviable-probiotic-for-cats-and-dogs",
    "name": "Nutramax Proviable Probiotic for Cats and Dogs",
    "category": "First aid and health",
    "pet": "both",
    "tier": 2,
    "about": "A probiotic capsule used for digestive support.",
    "check": "Diarrhoea with blood, vomiting or lethargy needs a vet."
  },
  {
    "id": "dr-elsey-s-ultra-unscented-clumping-litter",
    "name": "Dr. Elsey's Ultra Unscented Clumping Litter",
    "category": "Litter and clean-up",
    "pet": "cat",
    "tier": 2,
    "about": "A hard-clumping clay litter without added fragrance.",
    "check": "Mix in gradually when changing litter."
  },
  {
    "id": "arm-hammer-clump-and-seal-litter",
    "name": "Arm & Hammer Clump and Seal Litter",
    "category": "Litter and clean-up",
    "pet": "cat",
    "tier": 1,
    "about": "A clumping clay litter with odour control.",
    "check": "Some cats dislike scented versions."
  },
  {
    "id": "world-s-best-cat-litter",
    "name": "World's Best Cat Litter",
    "category": "Litter and clean-up",
    "pet": "cat",
    "tier": 3,
    "about": "A clumping litter made from corn.",
    "check": "Store dry and sealed."
  },
  {
    "id": "kocat-natural-wood-clumping-litter",
    "name": "Ökocat Natural Wood Clumping Litter",
    "category": "Litter and clean-up",
    "pet": "cat",
    "tier": 2,
    "about": "A wood-fibre litter that is lighter than clay.",
    "check": "Introduce slowly."
  },
  {
    "id": "petfusion-large-litter-box",
    "name": "PetFusion Large Litter Box",
    "category": "Litter and clean-up",
    "pet": "cat",
    "tier": 2,
    "about": "A roomy open tray with high sides.",
    "check": "Aim for one box per cat plus one."
  },
  {
    "id": "iris-usa-top-entry-litter-box",
    "name": "IRIS USA Top Entry Litter Box",
    "category": "Litter and clean-up",
    "pet": "cat",
    "tier": 2,
    "about": "A box entered from the top, which limits scatter.",
    "check": "Avoid for kittens, seniors or arthritic cats."
  },
  {
    "id": "litter-genie-cat-litter-disposal-system",
    "name": "Litter Genie Cat Litter Disposal System",
    "category": "Litter and clean-up",
    "pet": "cat",
    "tier": 2,
    "about": "A lidded pail that seals used clumps until bin day.",
    "check": "Refills are an ongoing cost."
  },
  {
    "id": "earth-rated-poop-bags",
    "name": "Earth Rated Poop Bags",
    "category": "Litter and clean-up",
    "pet": "dog",
    "tier": 1,
    "about": "Thick leak-resistant waste bags on rolls.",
    "check": "Compostable claims depend on local facilities."
  },
  {
    "id": "nature-s-miracle-stain-and-odor-remover",
    "name": "Nature's Miracle Stain and Odor Remover",
    "category": "Litter and clean-up",
    "pet": "both",
    "tier": 1,
    "about": "An enzyme cleaner for accidents on floors and fabric.",
    "check": "Patch test and keep pets off until dry."
  },
  {
    "id": "rocco-roxie-stain-and-odor-eliminator",
    "name": "Rocco & Roxie Stain and Odor Eliminator",
    "category": "Litter and clean-up",
    "pet": "both",
    "tier": 2,
    "about": "An enzyme spray for carpet and upholstery.",
    "check": "New indoor accidents can signal illness."
  },
  {
    "id": "chomchom-pet-hair-remover",
    "name": "ChomChom Pet Hair Remover",
    "category": "Litter and clean-up",
    "pet": "both",
    "tier": 2,
    "about": "A reusable roller that collects hair from sofas and bedding.",
    "check": "Works poorly on smooth surfaces."
  },
  {
    "id": "catit-flower-water-fountain",
    "name": "Catit Flower Water Fountain",
    "category": "Feeding and water",
    "pet": "cat",
    "tier": 2,
    "about": "A small recirculating fountain that encourages drinking.",
    "check": "Clean weekly and replace filters."
  },
  {
    "id": "petsafe-drinkwell-pet-fountain",
    "name": "PetSafe Drinkwell Pet Fountain",
    "category": "Feeding and water",
    "pet": "both",
    "tier": 3,
    "about": "A larger fountain with a free-falling stream.",
    "check": "Check pump noise and cleaning effort."
  },
  {
    "id": "outward-hound-fun-feeder-slow-bowl",
    "name": "Outward Hound Fun Feeder Slow Bowl",
    "category": "Feeding and water",
    "pet": "dog",
    "tier": 1,
    "about": "A bowl with ridges that slows fast eaters.",
    "check": "Choose ridge depth to suit muzzle shape."
  },
  {
    "id": "lickimat-classic-slow-feeder-mat",
    "name": "LickiMat Classic Slow Feeder Mat",
    "category": "Feeding and water",
    "pet": "both",
    "tier": 1,
    "about": "A textured mat for spreading soft food.",
    "check": "Avoid xylitol in any spread, and supervise."
  },
  {
    "id": "loving-pets-bella-bowl",
    "name": "Loving Pets Bella Bowl",
    "category": "Feeding and water",
    "pet": "both",
    "tier": 1,
    "about": "A stainless steel lined bowl with a non-slip base.",
    "check": "Wash daily."
  },
  {
    "id": "petsafe-automatic-pet-feeder",
    "name": "PetSafe Automatic Pet Feeder",
    "category": "Feeding and water",
    "pet": "both",
    "tier": 3,
    "about": "A programmable dispenser for dry food.",
    "check": "Test it for days before relying on it."
  },
  {
    "id": "vittles-vault-airtight-food-container",
    "name": "Vittles Vault Airtight Food Container",
    "category": "Feeding and water",
    "pet": "both",
    "tier": 2,
    "about": "A sealed bin that keeps dry food fresh.",
    "check": "Keep the bag for lot numbers in case of recalls."
  },
  {
    "id": "kong-classic-dog-toy",
    "name": "KONG Classic Dog Toy",
    "category": "Toys and enrichment",
    "pet": "dog",
    "tier": 1,
    "about": "A hollow rubber toy that can be stuffed and frozen.",
    "check": "Size up if in doubt, to prevent swallowing."
  },
  {
    "id": "chuckit-ultra-ball",
    "name": "Chuckit! Ultra Ball",
    "category": "Toys and enrichment",
    "pet": "dog",
    "tier": 1,
    "about": "A tough, bouncy, bright ball for fetch.",
    "check": "The ball must be too large to lodge in the throat."
  },
  {
    "id": "chuckit-sport-ball-launcher",
    "name": "Chuckit! Sport Ball Launcher",
    "category": "Toys and enrichment",
    "pet": "dog",
    "tier": 1,
    "about": "A handled thrower that adds distance without bending.",
    "check": "Warm up and avoid endless hard sprints."
  },
  {
    "id": "outward-hound-hide-a-squirrel-puzzle",
    "name": "Outward Hound Hide A Squirrel Puzzle",
    "category": "Toys and enrichment",
    "pet": "dog",
    "tier": 2,
    "about": "A plush trunk with squeaky squirrels to pull out.",
    "check": "Remove damaged pieces."
  },
  {
    "id": "nina-ottosson-dog-brick-puzzle",
    "name": "Nina Ottosson Dog Brick Puzzle",
    "category": "Toys and enrichment",
    "pet": "dog",
    "tier": 2,
    "about": "A treat puzzle with sliding and lifting pieces.",
    "check": "Supervise and help at first."
  },
  {
    "id": "west-paw-zogoflex-toppl",
    "name": "West Paw Zogoflex Toppl",
    "category": "Toys and enrichment",
    "pet": "dog",
    "tier": 2,
    "about": "A wobbling treat cup that is easy to fill and wash.",
    "check": "Count the filling as food."
  },
  {
    "id": "snuffle-mat-for-dogs",
    "name": "Snuffle Mat for Dogs",
    "category": "Toys and enrichment",
    "pet": "dog",
    "tier": 1,
    "about": "A fabric mat that hides dry food for nose work.",
    "check": "Put it away after use so it is not chewed."
  },
  {
    "id": "cat-dancer-original-cat-toy",
    "name": "Cat Dancer Original Cat Toy",
    "category": "Toys and enrichment",
    "pet": "cat",
    "tier": 1,
    "about": "A springy wire with cardboard ends that darts unpredictably.",
    "check": "Store out of reach after play."
  },
  {
    "id": "da-bird-feather-wand",
    "name": "Da Bird Feather Wand",
    "category": "Toys and enrichment",
    "pet": "cat",
    "tier": 1,
    "about": "A wand with a spinning feather lure.",
    "check": "Never leave string toys unattended."
  },
  {
    "id": "catstages-tower-of-tracks",
    "name": "Catstages Tower of Tracks",
    "category": "Toys and enrichment",
    "pet": "cat",
    "tier": 1,
    "about": "Stacked tracks with balls for solo batting.",
    "check": "Rotate toys to keep interest."
  },
  {
    "id": "smartykat-catnip-mice",
    "name": "SmartyKat Catnip Mice",
    "category": "Toys and enrichment",
    "pet": "cat",
    "tier": 1,
    "about": "Small soft mice with catnip for pouncing.",
    "check": "Check for loose parts."
  },
  {
    "id": "petfusion-cat-scratcher-lounge",
    "name": "PetFusion Cat Scratcher Lounge",
    "category": "Toys and enrichment",
    "pet": "cat",
    "tier": 2,
    "about": "A curved cardboard scratcher that doubles as a bed.",
    "check": "Replace when it sheds heavily."
  },
  {
    "id": "smartcat-ultimate-scratching-post",
    "name": "SmartCat Ultimate Scratching Post",
    "category": "Toys and enrichment",
    "pet": "cat",
    "tier": 3,
    "about": "A tall, stable sisal post that allows a full stretch.",
    "check": "Place it where the cat already scratches."
  },
  {
    "id": "furhaven-orthopedic-dog-bed",
    "name": "Furhaven Orthopedic Dog Bed",
    "category": "Beds and comfort",
    "pet": "dog",
    "tier": 2,
    "about": "A foam bed with a removable cover.",
    "check": "Measure your dog stretched out."
  },
  {
    "id": "best-friends-by-sheri-calming-donut-bed",
    "name": "Best Friends by Sheri Calming Donut Bed",
    "category": "Beds and comfort",
    "pet": "both",
    "tier": 2,
    "about": "A round plush bed with a raised rim for curling up.",
    "check": "Check the whole bed or cover is washable for your size."
  },
  {
    "id": "k-h-thermo-kitty-heated-cat-bed",
    "name": "K&H Thermo-Kitty Heated Cat Bed",
    "category": "Beds and comfort",
    "pet": "cat",
    "tier": 3,
    "about": "A gently warmed bed for cats that seek heat.",
    "check": "Inspect the cord and follow indoor-use rules."
  },
  {
    "id": "coolaroo-elevated-pet-bed",
    "name": "Coolaroo Elevated Pet Bed",
    "category": "Beds and comfort",
    "pet": "dog",
    "tier": 1,
    "about": "A raised mesh bed that lets air flow underneath.",
    "check": "Chewers may damage the fabric."
  },
  {
    "id": "midwest-homes-folding-dog-crate",
    "name": "MidWest Homes Folding Dog Crate",
    "category": "Beds and comfort",
    "pet": "dog",
    "tier": 2,
    "about": "A wire crate with divider and tray.",
    "check": "Size it so the dog can stand and turn."
  },
  {
    "id": "feliway-classic-diffuser-for-cats",
    "name": "Feliway Classic Diffuser for Cats",
    "category": "Beds and comfort",
    "pet": "cat",
    "tier": 3,
    "about": "A plug-in that releases a synthetic cat facial pheromone.",
    "check": "Results vary. Hiding or spraying can have medical causes."
  },
  {
    "id": "adaptil-calm-diffuser-for-dogs",
    "name": "Adaptil Calm Diffuser for Dogs",
    "category": "Beds and comfort",
    "pet": "dog",
    "tier": 3,
    "about": "A plug-in dog-appeasing pheromone.",
    "check": "Use alongside training, not instead of it."
  },
  {
    "id": "thundershirt-anxiety-jacket",
    "name": "ThunderShirt Anxiety Jacket",
    "category": "Beds and comfort",
    "pet": "both",
    "tier": 2,
    "about": "A snug wrap applying gentle pressure during storms or travel.",
    "check": "Do not let the pet overheat."
  },
  {
    "id": "ruffwear-front-range-harness",
    "name": "Ruffwear Front Range Harness",
    "category": "Walking and travel",
    "pet": "dog",
    "tier": 3,
    "about": "A padded everyday harness with two lead points.",
    "check": "Measure the chest and check for rubbing."
  },
  {
    "id": "petsafe-easy-walk-harness",
    "name": "PetSafe Easy Walk Harness",
    "category": "Walking and travel",
    "pet": "dog",
    "tier": 1,
    "about": "A front-clip harness that discourages pulling.",
    "check": "Pair with reward training."
  },
  {
    "id": "flexi-retractable-dog-leash",
    "name": "Flexi Retractable Dog Leash",
    "category": "Walking and travel",
    "pet": "dog",
    "tier": 1,
    "about": "An extending lead for open areas.",
    "check": "Avoid near roads and never grab the cord."
  },
  {
    "id": "max-and-neo-double-handle-leash",
    "name": "Max and Neo Double Handle Leash",
    "category": "Walking and travel",
    "pet": "dog",
    "tier": 2,
    "about": "A strong lead with a second handle for close control.",
    "check": "Inspect the clip and stitching."
  },
  {
    "id": "kurgo-car-seat-belt-tether",
    "name": "Kurgo Car Seat Belt Tether",
    "category": "Walking and travel",
    "pet": "dog",
    "tier": 1,
    "about": "A short strap linking a harness to a seat belt buckle.",
    "check": "Clip to a harness, never a collar."
  },
  {
    "id": "sherpa-original-deluxe-pet-carrier",
    "name": "Sherpa Original Deluxe Pet Carrier",
    "category": "Walking and travel",
    "pet": "both",
    "tier": 2,
    "about": "A soft-sided carrier with mesh panels.",
    "check": "Confirm your airline's size rules."
  },
  {
    "id": "petmate-two-door-pet-kennel",
    "name": "Petmate Two Door Pet Kennel",
    "category": "Walking and travel",
    "pet": "both",
    "tier": 2,
    "about": "A hard carrier with front and top access.",
    "check": "Leave it out at home so the pet gets used to it."
  },
  {
    "id": "apple-airtag-pet-collar-holder",
    "name": "Apple AirTag Pet Collar Holder",
    "category": "Walking and travel",
    "pet": "both",
    "tier": 1,
    "about": "A holder that fixes a tracker to a collar (tracker sold separately).",
    "check": "A tracker is not a GPS collar or a substitute for a microchip."
  }
];
