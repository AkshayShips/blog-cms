-- Starter content for the pet health blog (run after the migrations).
-- Retire the old sample content (only rows that nothing else needs)
delete from public.posts where slug in ('welcome-to-the-blog','how-compound-interest-works');
update public.posts set status='draft' where slug='draft-ideas-for-next-week';
delete from public.tags t where t.slug in ('beginners','guides') and not exists (select 1 from public.post_tags pt where pt.tag_id=t.id);
delete from public.categories c where c.slug in ('finance','tech') and not exists (select 1 from public.posts p where p.category_id=c.id);

insert into public.categories (name, slug, description) values
('Vaccines & Prevention','vaccines-and-prevention','Vaccine schedules, boosters and preventive checkups for dogs and cats.'),
('Nutrition & Feeding','nutrition','What, how much and how often to feed your dog or cat.'),
('Fleas, Ticks & Worms','parasites','Spot, treat and prevent fleas, ticks and worms in dogs and cats.'),
('Dental Care','dental-care','Brushing, bad breath, gum disease and professional cleanings.'),
('Skin & Allergies','skin-and-allergies','Itching, hot spots, allergies and coat health.'),
('Behavior & Training','behavior-and-training','Everyday habits, stress and training for dogs and cats.'),
('Puppy & Kitten Care','puppy-and-kitten-care','The first year: feeding, vaccines, socialization and safety.'),
('Senior Pet Care','senior-care','Comfort, checkups and care for older dogs and cats.'),
('Emergencies & Poisons','emergencies','Recognize emergencies and poisons and know what to do.')
on conflict (slug) do update set name=excluded.name, description=excluded.description;

insert into public.tags (name, slug) values
('Dogs','dogs'),
('Cats','cats'),
('Vaccines','vaccines'),
('Puppies','puppies'),
('Dental care','dental-care'),
('Fleas','fleas'),
('Parasites','parasites')
on conflict (slug) do nothing;

-- Three starter articles

insert into public.posts (title, slug, content, excerpt, cover_image_url, cover_image_alt, seo_title, seo_description, focus_keyword, status, category_id, published_at)
values ('Dog Vaccination Schedule: Core and Non-Core Shots','dog-vaccination-schedule',$md$Getting the dog vaccination schedule right is one of the simplest ways to protect your dog from serious, preventable disease. Puppies need a series of shots in their first months, and adult dogs need boosters on a regular timetable. This guide explains which vaccines are core and which are optional, when each is usually given, and what to ask your vet.

## What is a dog vaccination schedule?

A dog vaccination schedule is the plan your vet follows to give the right vaccines at the right ages. Vaccines train the immune system to recognize a germ before the real infection arrives. Puppies are born with some protection from their mother's milk. That protection fades over the first weeks, and it also blocks vaccines from working. This is why puppies get several doses instead of one.

The most widely used reference for vets in North America is the AAHA Canine Vaccination Guidelines. It splits vaccines into two groups: core and non-core.

- **Core vaccines** are recommended for all dogs unless there is a medical reason not to vaccinate.
- **Non-core vaccines** are recommended only for some dogs, based on lifestyle, location and exposure risk.

## Core dog vaccines

The 2022 AAHA guidelines list these as core:

- **Distemper, adenovirus and parvovirus.** These are usually given together in one combination shot, sometimes with parainfluenza added. Distemper affects the lungs, gut and nervous system. Parvovirus causes severe vomiting and bloody diarrhea, and it is especially dangerous for puppies. Adenovirus can cause liver disease.
- **Leptospirosis.** A bacterial infection spread through the urine of wildlife and other animals, often via puddles, ponds and soil. It can damage the kidneys and liver, and it can spread to people.
- **Rabies.** A fatal virus that can infect people. Rabies vaccination is required by law in many places, and the rules differ by location.

## Puppy vaccine schedule

Here is the typical pattern for the combination vaccine, based on the AAHA guidelines:

1. The first dose is given at about 6 weeks of age.
2. At least three doses are given between 6 and 16 weeks, each 2 to 4 weeks apart.
3. The final puppy dose is given at 16 weeks or older.
4. A booster is given within one year after the last puppy dose.

The leptospirosis vaccine usually starts at around 12 weeks. It needs two doses, 2 to 4 weeks apart.

Rabies timing is set by local law and the vaccine label, so your vet will tell you when it is due. Your puppy is not fully protected until the series is finished, so ask your vet which places are safe before then. Busy dog parks and pet store floors carry more risk than your own yard.

## Adult dog vaccine schedule and boosters

After the first-year booster, the AAHA guidelines say the distemper, adenovirus and parvovirus combination vaccine is repeated every 3 years. The leptospirosis vaccine is given every year, because protection from it does not last as long. Rabies boosters follow the law where you live and the product your vet uses.

Staying on schedule matters. If your dog is overdue, call your vet. They will decide whether a single booster is enough or whether a new series makes sense.

## Non-core vaccines: does your dog need them?

Your vet will help you choose based on how your dog lives. The non-core vaccines in the 2022 guidelines are:

- **Bordetella and canine parainfluenza.** These protect against common causes of kennel cough. They are often needed for boarding, daycare, grooming and training classes.
- **Canine influenza (H3N8 and H3N2).** This is worth considering for dogs that mix with many other dogs, especially where outbreaks have occurred.
- **Lyme disease (Borrelia burgdorferi).** This applies to dogs in or traveling to areas with Lyme-carrying ticks. Tick prevention is still needed, because the vaccine does not stop ticks from biting.
- **Western diamondback rattlesnake (Crotalus atrox).** This applies to dogs in areas where these snakes live.

Many of these vaccines also need a booster a few weeks after the first dose. Your vet will explain the timing for each.

## What to expect after your dog is vaccinated

Most dogs feel fine. Some are a little sleepy, have a sore spot where the injection went in, or run a mild fever for a day or two. Offer water and let them rest.

Allergic reactions are rare, but they can be serious. Call your vet or an emergency clinic right away if you notice any of these, usually within hours of a shot:

- Swelling of the face or muzzle
- Hives or intense itching
- Repeated vomiting
- Trouble breathing or collapse

If you think your dog is having a severe reaction, go to an emergency clinic immediately. You can read more in our guide to [emergency signs in dogs and cats](/resources/emergency-signs).

## Questions to ask your vet

Bring your dog's vaccine record to each visit and ask:

- Which core vaccines are due now, and when is the next booster?
- Which non-core vaccines fit my dog's lifestyle and where we live?
- Is rabies vaccination required by law here, and which product do you use?
- Should we adjust anything for my dog's age or health?

Vaccines work best alongside other preventive care. Our guide to [fleas on dogs and cats](/blog/fleas-on-dogs-and-cats) covers parasite prevention, and our [dog health hub](/dogs) lists more guides.

## Keeping a vaccine record

Ask for a written or digital record after every visit. It should list each vaccine, the date, the product name and when the next dose is due. You will need it for boarding, daycare, grooming, training classes, travel and any move to a new vet. Take a photo of it and keep it on your phone, so you always have it with you.

If you adopt a dog, ask the shelter or previous owner for any records. When records are missing, your vet will decide what to give and may need to start with a fresh plan.

## Boarding, travel and grooming requirements

Many facilities ask for proof of rabies, the distemper combination vaccine and often Bordetella. Some also ask for canine influenza. Requirements differ by place, and some need the vaccine to be given a set number of days before your visit. Check early, because a new vaccine may need two doses. Travel across borders usually has its own rabies paperwork, so ask your vet well before you go.

## Older dogs and dogs with health conditions

Senior dogs and dogs with chronic illness still need a plan, but the plan may change. Your vet may adjust which vaccines to give and how often, based on your dog's health, medicines and lifestyle. Do not stop or skip vaccines on your own. Book a checkup and talk it through.

## Frequently asked questions

### How often should a dog be vaccinated?

After the puppy series and the first-year booster, the distemper, adenovirus and parvovirus combination vaccine is usually repeated every 3 years. Leptospirosis is given yearly, and rabies follows local law. Your vet may adjust this for your dog.

### When can a puppy go outside?

Ask your vet. Puppies are not fully protected until the series is finished, around 16 weeks. Your vet can tell you which activities and places are low risk before then.

### Are vaccines safe for dogs?

Vaccines are widely used and are considered safe for most dogs. Mild, short-lived tiredness or soreness is the most common reaction. Serious reactions are rare, and your vet can talk through the risks for your dog.

### What if my dog missed a booster?

Call your vet. They will check your dog's records and decide whether one dose or a new series is needed.

## When to see a vet

Book a vet visit if your puppy has not started vaccines, if your adult dog is overdue, or if your dog has swelling, hives or breathing trouble after a shot. Call your vet if you are unsure what your dog needs.

## Sources

- [2022 AAHA Canine Vaccination Guidelines](https://www.aaha.org/aaha-guidelines/2022-AAHA-Canine-Vaccination-Guidelines/)
- [AAHA: Recommendations for core and non-core canine vaccines](https://www.aaha.org/resources/2022-aaha-canine-vaccination-guidelines/recommendations-for-core-and-noncore-canine-vaccines/)
- [2022 AAHA Canine Vaccination Guidelines (2024 update), PubMed](https://pubmed.ncbi.nlm.nih.gov/39480742/)$md$,'Which vaccines does your dog need, and when? A plain-language guide to core and non-core shots, puppy series timing and adult boosters, based on AAHA guidelines.','/covers/dog-vaccination-schedule','Dog receiving a vaccination at the vet',null,'Learn the dog vaccination schedule for puppies and adults: which core and non-core vaccines your dog needs, when boosters are due, and what to ask your vet.','dog vaccination schedule','published',
 (select id from public.categories where slug='vaccines-and-prevention'),'2026-12-06T08:00:00Z')
on conflict (slug) do update set title=excluded.title, content=excluded.content, excerpt=excluded.excerpt, cover_image_url=excluded.cover_image_url, cover_image_alt=excluded.cover_image_alt, seo_description=excluded.seo_description, focus_keyword=excluded.focus_keyword, status='published', category_id=excluded.category_id, published_at=excluded.published_at;

insert into public.post_tags (post_id, tag_id)
select p.id, t.id from public.posts p join public.tags t on t.slug in ('dogs','vaccines','puppies') where p.slug='dog-vaccination-schedule'
on conflict do nothing;

insert into public.posts (title, slug, content, excerpt, cover_image_url, cover_image_alt, seo_title, seo_description, focus_keyword, status, category_id, published_at)
values ('Cat Dental Care: Signs of Disease and Daily Tips','cat-dental-care',$md$Good cat dental care protects more than your cat's breath. Dental disease is painful, and cats are experts at hiding pain. VCA Animal Hospitals reports that more than half of all cats over the age of three have some form of dental disease. This guide explains the signs to look for, how to brush your cat's teeth, and when a professional cleaning is needed.

## Why cat dental care matters

Plaque is a sticky film of bacteria that builds up on teeth. If it stays, it hardens into tartar and irritates the gums. Early gum inflammation (gingivitis) can improve with good care. Later stages damage the tissue and bone that hold the teeth in place and can cause tooth loss.

Cats can also develop tooth resorption, where parts of a tooth break down. It is often painful and can hide below the gumline. This is one reason vets recommend a complete oral exam with dental X-rays, because many problems cannot be seen from outside.

Many cats show no obvious signs. Regular checkups matter even when your cat is eating normally.

## Signs of dental disease in cats

Watch for these changes:

- Bad breath that is stronger than usual
- Red, swollen or bleeding gums
- Pawing at the mouth, head shaking or jaw chattering
- Dropping food, chewing on one side or swallowing kibble whole
- Heavy drooling, sometimes with blood in the saliva
- Refusing dry food or becoming picky
- Weight loss

Any of these is a reason to book a vet visit. Do not wait for your cat to stop eating.

## How to brush your cat's teeth

Brushing is the most effective way to reduce plaque and tartar at home, and daily brushing is the ideal. Go slowly and keep every session positive.

1. **Choose the right products.** Use a soft finger brush or a small cat toothbrush. Use only toothpaste made for pets. It should be non-foaming and safe to swallow.
2. **Let your cat taste the paste.** Put a little on your finger and let your cat lick it for a few days.
3. **Touch the mouth.** Gently lift the lip and rub a gum with your finger for a few seconds. Reward with a treat or play.
4. **Add the brush.** Brush a few teeth at first, with small circles along the gumline. Build up to the outer surfaces of all the teeth over several weeks.
5. **Keep it short.** Stop while your cat is still calm. Thirty to sixty seconds is a good goal.

Never use human toothpaste. It can contain ingredients that are harmful if swallowed, and cats cannot spit.

## Products that can help

If your cat will not tolerate brushing, ask your vet about other options. Dental diets, treats and water additives can reduce tartar in some cats. Look for products with the Veterinary Oral Health Council (VOHC) seal. The VOHC gives its seal only to products that have been shown to reduce plaque or tartar. These products help, but they work best together with brushing and vet exams.

## Professional dental cleaning for cats

Brushing cannot remove tartar that has already hardened. When tartar and gum disease are present, your vet will recommend a professional cleaning.

A proper dental cleaning is done under general anesthesia. This lets the vet clean below the gumline, take X-rays and treat or remove damaged teeth, and it keeps your cat comfortable and still. Some cats need a cleaning every 6 to 12 months, while others need it less often.

Be careful with "anesthesia-free" cleanings. Scraping tartar off an awake cat may make teeth look better, but it does not find or treat disease below the gumline. Scraping at home with metal tools can also scratch the teeth and make plaque build up faster. Your vet can explain the safest plan for your cat's age and health.

## Making a routine that sticks

Pick the same time each day, such as just before a meal. Keep the tools in a visible spot, and reward your cat afterwards. If you miss a day, simply start again. Also keep up with other preventive care. Our guide to [fleas on dogs and cats](/blog/fleas-on-dogs-and-cats) covers parasite control, and the [cat health hub](/cats) lists more guides. Cats also face plant and food hazards, which you can search in our [toxic foods checker](/resources/toxic-foods).

## Dental care for kittens and senior cats

Start early. Kittens can learn to accept gentle mouth handling, and they will get used to brushing more easily than adult cats. Kittens lose their baby teeth as adult teeth come in, which usually happens in the first months of life. Mention any retained baby teeth or crowded teeth at your vet visit.

Senior cats are more likely to have established dental disease, and they may also have other health problems. Your vet will decide how to do a dental cleaning safely, which can include blood tests and a plan for anesthesia before the procedure. Older age alone is not a reason to put dental care off, because untreated mouth pain affects eating and quality of life.

## What happens at a dental appointment

Knowing what to expect can make the visit less stressful:

- Your vet examines your cat's mouth and may recommend tests before anesthesia.
- Under anesthesia, the team cleans above and below the gumline and takes dental X-rays.
- Damaged or diseased teeth may be treated or removed. Cats usually manage very well after tooth removal, and eating often improves because the pain is gone.
- You will get instructions for food, pain relief and home care afterwards. Follow them closely.

## Frequently asked questions

### How often should I brush my cat's teeth?

Daily brushing is the ideal because plaque starts to harden within days. Even a few times a week is better than nothing, and your vet can help you set a realistic routine.

### Can I use human toothpaste on my cat?

No. Use only toothpaste made for pets. Human toothpaste is not meant to be swallowed, and cats will swallow it.

### Does dry food clean a cat's teeth?

Regular kibble does not clean teeth well on its own. Some veterinary dental diets are designed to reduce tartar. Look for the VOHC seal and ask your vet.

### Why does my cat have bad breath?

Bad breath often comes from dental disease. It can also be a sign of other illness, so have your vet check it.

## When to see a vet

See a vet if your cat has bad breath, red or bleeding gums, drools, paws at the mouth, drops food or eats less. Call your vet immediately if your cat has a swollen face or stops eating for a day or more.

## Sources

- [VCA Animal Hospitals: How common is dental disease in cats?](https://vcahospitals.com/know-your-pet/dental-disease-in-cats)
- [AVMA: True prophylaxis](https://www.avma.org/News/JAVMANews/Pages/160115a.aspx)
- [Veterinary Oral Health Council](https://vohc.org)$md$,'More than half of cats over three have some dental disease. Learn the warning signs, how to start brushing, and when to see your vet for a cleaning.','/covers/cat-dental-care','Cat having its teeth checked, a key part of cat dental care',null,'Cat dental care explained: the signs of dental disease, how to brush your cat''s teeth step by step, and when a professional cleaning is needed.','cat dental care','published',
 (select id from public.categories where slug='dental-care'),'2026-12-05T08:00:00Z')
on conflict (slug) do update set title=excluded.title, content=excluded.content, excerpt=excluded.excerpt, cover_image_url=excluded.cover_image_url, cover_image_alt=excluded.cover_image_alt, seo_description=excluded.seo_description, focus_keyword=excluded.focus_keyword, status='published', category_id=excluded.category_id, published_at=excluded.published_at;

insert into public.post_tags (post_id, tag_id)
select p.id, t.id from public.posts p join public.tags t on t.slug in ('cats','dental-care') where p.slug='cat-dental-care'
on conflict do nothing;

insert into public.posts (title, slug, content, excerpt, cover_image_url, cover_image_alt, seo_title, seo_description, focus_keyword, status, category_id, published_at)
values ('Fleas on Dogs and Cats: How to Spot, Treat and Prevent','fleas-on-dogs-and-cats',$md$Fleas on dogs and cats are more than an itchy nuisance. They can cause skin allergies, spread tapeworms and bite people too. The good news is that fleas are very preventable. This guide explains how to spot fleas, why one flea quickly becomes an infestation, how to treat your pet and your home, and how to prevent them coming back.

## How to spot fleas on dogs and cats

Adult fleas are small, dark and quick, so you may not see them. Look for these signs instead:

- Scratching, licking or chewing, especially around the base of the tail, belly and back legs
- Small red bumps or scabs, and hair loss
- "Flea dirt," which looks like black specks in the coat
- In cats, over-grooming that causes bald patches

To check for flea dirt, comb your pet over a white paper towel with a fine-toothed flea comb. Dab the specks with a little water. Flea dirt is flea droppings made of digested blood, so it turns reddish-brown. Ordinary dirt does not.

## Why fleas multiply so fast

The Companion Animal Parasite Council (CAPC) describes how quickly the flea life cycle runs. Understanding it explains why treatment takes persistence.

- Eggs are laid on your pet and fall off into the environment within a few hours.
- A female flea starts laying eggs within 20 to 24 hours of her first blood meal. She can lay 40 to 50 eggs a day, and most adult fleas live 2 to 3 months.
- Adult fleas begin to emerge about 8 days after the pupal stage starts. At warm, humid conditions, they have usually all emerged by day 13.
- Pupae can wait in a protected stage for a long time, up to 30 weeks in cool conditions, until they sense a host nearby.

This means the fleas you see on your pet are only part of the problem. Eggs, larvae and pupae are in your pet's bedding, carpets and furniture. Moderate to severe infestations can take several months to control.

## Health problems fleas can cause

- **Flea allergy dermatitis.** Some pets react strongly to proteins in flea saliva. A few bites can cause intense itching, sores and hair loss.
- **Tapeworms.** Pets can swallow infected fleas when grooming, and the flea-borne tapeworm *Dipylidium caninum* can develop. CAPC notes that children have also become infected by swallowing infected fleas.
- **Anemia.** Heavy infestations can drain a small puppy or kitten of blood. Pale gums and weakness need a vet right away.
- **Diseases that affect people.** Cat fleas can carry *Bartonella henselae*, which causes cat scratch disease, and *Rickettsia* bacteria linked to murine typhus and flea-borne typhus. Fleas in infested homes also bite people and cause itchy rashes.

## How to treat fleas on dogs and cats

1. **See your vet first.** Your vet will recommend a product that is safe and effective for your pet's species, age, weight and health. Products come as chewable tablets, spot-on liquids and collars.
2. **Never use a dog product on a cat.** Some dog flea products contain permethrin, which can be fatal to cats. Always read the label and check the species and weight range.
3. **Treat every pet in the home.** CAPC states that every pet in the household must be treated. Otherwise untreated pets keep the infestation going.
4. **Follow the label exactly.** Use the correct dose and timing. Do not combine products unless your vet advises it.

Use a flea comb for quick relief and for checking progress, but do not rely on combing alone.

## How to get fleas out of your home

Treat the environment at the same time as your pets:

- Wash bedding, blankets and soft toys in hot water, and dry on a high setting.
- Vacuum carpets, rugs, furniture and cracks in floors every day or two. Throw away the bag or empty the canister outside.
- Keep up the routine for several weeks. New fleas will keep emerging from pupae even after the adults die.
- Ask your vet or a pest professional before using any household flea spray, especially if you have cats, birds or fish.

## How to prevent fleas year-round

CAPC recommends that all dogs and cats are treated against fleas year-round and throughout their life. Fleas can survive indoors in winter, and a single missed month can restart the cycle.

- Give your veterinary flea preventive on schedule. Set a phone reminder.
- Check your pet regularly with a flea comb, especially after contact with other animals.
- Keep grass short and clear leaf litter where wildlife shelter.
- Ask your vet about products for puppies and kittens, as many have age and weight limits.

Fleas are one part of a good preventive plan. See our [dog vaccination schedule](/blog/dog-vaccination-schedule) for vaccines, and read about [cat dental care](/blog/cat-dental-care) for daily home care. You can also browse the [dog](/dogs) and [cat](/cats) hubs.

## Flea control for puppies and kittens

Young animals need extra care. Many flea products have minimum age and weight limits, so never guess. Ask your vet which product is safe for a young puppy or kitten, and weigh your pet before dosing. Fleas can cause anemia in very small animals, so treat suspected fleas on a puppy or kitten as urgent and call your vet.

If the mother has fleas, her young probably do too. Treat all the animals in the household as one group, under your vet's guidance.

## Common flea myths

- **"My pet stays indoors, so no fleas."** Fleas can ride in on people, other pets and visitors.
- **"Winter kills fleas."** Fleas can live in heated homes, and pupae can wait for warmth. CAPC advises prevention all year.
- **"I did not see any fleas, so there are none."** Fleas are quick and hide in the coat. Flea dirt and scratching are better clues.
- **"Bathing alone will fix it."** A bath may kill the fleas on the pet, but it does not stop new ones from emerging in the home or protect your pet afterwards.

## Frequently asked questions

### Can indoor cats get fleas?

Yes. Fleas can arrive on people, on other pets or through open doors. Indoor pets still need year-round prevention.

### How long does it take to get rid of fleas?

Treat every pet and the home together. Moderate to severe infestations can take several months to control, because new fleas keep emerging from pupae.

### Can humans get fleas from pets?

Fleas can bite people and cause itchy bumps, usually around the ankles. They do not usually live on people, but they can spread some diseases.

### Are natural flea remedies safe?

Be careful. "Natural" does not mean safe, and some essential oils are toxic to pets, particularly cats. Ask your vet before using any home remedy.

## When to see a vet

See your vet if your pet is itching badly, has sores or hair loss, or you see tapeworm segments. Call your vet immediately if a puppy or kitten has pale gums, is weak or very sleepy, or if your pet reacts badly to a flea product.

## Sources

- [CAPC: Fleas guidelines](https://capcvet.org/guidelines/fleas/)
- [CAPC: The case for year-round flea and tick control](https://capcvet.org/articles/the-case-for-year-round-flea-and-tick-control/)
- [Cornell Canine Health Center: Fleas](https://www.vet.cornell.edu/departments-centers-and-institutes/canine-health-center/health-info/fleas)$md$,'Spot fleas early, treat every pet and your home together, and prevent them year-round. A guide based on CAPC guidelines, with when to see your vet.','/covers/fleas-on-dogs-and-cats','Close-up of fleas on dogs and cats being checked with a comb',null,'Fleas on dogs and cats: how to spot them, why they multiply so fast, how to treat pets and your home, and how to prevent fleas year-round.','fleas on dogs and cats','published',
 (select id from public.categories where slug='parasites'),'2026-12-04T08:00:00Z')
on conflict (slug) do update set title=excluded.title, content=excluded.content, excerpt=excluded.excerpt, cover_image_url=excluded.cover_image_url, cover_image_alt=excluded.cover_image_alt, seo_description=excluded.seo_description, focus_keyword=excluded.focus_keyword, status='published', category_id=excluded.category_id, published_at=excluded.published_at;

insert into public.post_tags (post_id, tag_id)
select p.id, t.id from public.posts p join public.tags t on t.slug in ('dogs','cats','fleas','parasites') where p.slug='fleas-on-dogs-and-cats'
on conflict do nothing;
