import { features } from './journal-features.js';
// Editorial copy and original field drawings, December 2026.
const sources = {
  "eu": [
    "European Commission · From the Hives investigation and origin labelling",
    "https://food.ec.europa.eu/food-safety/eu-agri-food-fraud-network/eu-coordinated-actions/honey-2021-2022_en"
  ],
  "coorg": [
    "Coffee Board of India · Growing regions, including Coorg",
    "https://coffeeboard.gov.in/coffee-regions-india.html"
  ],
  "bake": [
    "King Arthur Baking · Side-by-side liquid sweetener tests",
    "https://www.kingarthurbaking.com/blog/2017/08/18/baking-with-liquid-sweeteners"
  ],
  "psu": [
    "Penn State Extension · Storing staple ingredients",
    "https://extension.psu.edu/storing-staple-ingredients-in-the-kitchen"
  ],
  "fao": [
    "FAO · Honey: production, properties and processing",
    "https://www.fao.org/4/w0076e/w0076e04.htm"
  ],
  "cdc": [
    "CDC · Botulism prevention",
    "https://www.cdc.gov/botulism/prevention/index.html"
  ],
  "fda": [
    "FDA · Food safety for children under five",
    "https://www.fda.gov/media/83740/download"
  ],
  "who": [
    "WHO · Guideline on sugars intake",
    "https://www.who.int/publications/i/item/9789241549028"
  ],
  "usda": [
    "USDA · Nutritive Value of Foods, honey entry",
    "https://www.ars.usda.gov/is/np/NutritiveValueofFoods/NutritiveValueofFoods.pdf"
  ],
  "collection": [
    "Nectra · Compare the collection and product descriptions",
    "/shop-honey"
  ]
};
const notes = {
  "honey-testing-news-what-a-label-can-tell-you": {
    "title": "The honey headline and the jar on your shelf",
    "lead": "A border investigation asked whether imported consignments might contain added sugars. That is a different question from “Is the honey in my cupboard genuine?” The difference lies in what was sampled.",
    "sections": [
      [
        "What investigators actually counted",
        "In its 2021–22 “From the Hives” action, the European Commission reported that 46% of 320 sampled import consignments were suspicious. Suspicious was a signal to investigate, not a final finding of fraud. The study was about imports entering Europe, not all jars sold worldwide."
      ],
      [
        "Read the headline a second time",
        "Imagine seeing “nearly half of honey is fake” beside a photo of an Indian grocery shelf. Look for the three missing details: where the samples came from, what unit was counted, and what the laboratory result meant. None identifies the jar in the photo."
      ],
      [
        "Take the question back to the label",
        "Photograph the jar’s identifying details before asking the packer for information about that lot. If shown a report, compare the sample identifier and the test named. A report about yesterday’s sample does not answer every question about today’s jar."
      ]
    ],
    "figure": "320 consignments · Screening result · Follow-up",
    "sources": [
      "eu"
    ]
  },
  "honey-for-babies-why-wait-until-one": {
    "title": "One pot of porridge, two different bowls",
    "lead": "If someone at the table is under 12 months old, keep honey out of their portion. A drizzle in porridge, a taste from a spoon and honey stirred into water all count.",
    "sections": [
      [
        "Why a little still matters",
        "Honey can contain spores that can cause infant botulism. You cannot spot them by looking at the jar. The CDC’s advice applies to honey itself; its colour, price and whether the label calls it raw do not change the rule."
      ],
      [
        "At a family breakfast",
        "Make the porridge plain. Serve the baby’s portion first with its own spoon. Anyone adding honey can then sweeten their own bowl. If honey has already gone into the shared pot, offer the baby a different, honey-free food rather than removing the visible drizzle."
      ],
      [
        "The easy detail to miss",
        "Think beyond the jar. The FDA specifically warns against honey on pacifiers. Tell anyone feeding the baby the same simple instruction: no honey before the first birthday, including in food or drink."
      ]
    ],
    "figure": "Plain porridge · Baby’s portion first · Honey stays separate",
    "sources": [
      "cdc",
      "fda"
    ]
  },
  "what-is-multiflora-honey": {
    "title": "Multiflora honey: a landscape in a spoon",
    "lead": "Multiflora means the bees gathered nectar from more than one kind of flower. Think of it as a harvest from a flowering neighbourhood, not a recipe in which someone measures equal parts of three nectars.",
    "sections": [
      [
        "Follow a flowering season",
        "Picture two hives beside the same orchard. While the trees bloom, their flowers are one possible stop. Later, plants along the field margins may offer more nectar. The patch has stayed put; the menu has changed. A jar name is not a list of everything the bees visited."
      ],
      [
        "What that means at breakfast",
        "Taste two harvests on separate spoons before stirring them into curd. One might leave a light floral note; the other might remind you of toasted sugar. Those are useful tasting notes, not a way to name the flowers with certainty."
      ],
      [
        "A good question for the beekeeper",
        "Ask “Where and when was this lot harvested?” rather than “Exactly how many flowers are in it?” Place and season give you a story you can check and a useful point of comparison when you open the next jar."
      ]
    ],
    "figure": "Different blossoms · Foraging bees · One harvest",
    "sources": [
      "fao"
    ]
  },
  "how-to-check-pure-honey": {
    "title": "Can a glass of water tell you if honey is pure?",
    "lead": "A ribbon of honey that sinks to the bottom makes a lovely kitchen demonstration. It does not tell you everything in the jar. A convincing pattern is not the same as a validated test.",
    "sections": [
      [
        "What the glass is showing you",
        "Pour the same honey from a cool spoon and a warm one. The flow can look different without anyone changing the ingredients. A water test asks you to infer composition from behaviour that also depends on temperature and handling."
      ],
      [
        "What a real investigation adds",
        "In the EU’s “From the Hives” investigation, analysts examined samples and investigators followed supply records. A glass of water offers neither a documented sample nor a method designed to detect particular added sugars. Skip flame tests, too."
      ],
      [
        "Ask for evidence you can match",
        "If a seller says “tested,” ask what was tested, when and on which sample. Put the identifier on the report beside the one on the jar. If the two cannot be connected, treat the report as background rather than proof for that purchase."
      ]
    ],
    "figure": "Observe flow · Identify lot · Check test scope",
    "sources": [
      "eu"
    ]
  },
  "why-honey-crystallises": {
    "title": "When smooth honey turns grainy",
    "lead": "A pale, grainy patch at the bottom of a jar can be honey changing texture. Some of its dissolved glucose has formed crystals. That change alone proves neither spoilage nor purity.",
    "sections": [
      [
        "Why the change starts in one corner",
        "Honey contains several sugars. As glucose leaves the liquid to form crystals, the texture can change unevenly. A scoop from the bottom may feel sandy while a spoon from the top still pours. Two harvests need not thicken on the same schedule."
      ],
      [
        "Spread it or loosen a little",
        "If the honey has been stored properly and nothing else appears wrong, try spreading the thicker portion on toast. For a drizzle, stand a small closed glass container of honey in warm water, keeping water below the lid. Warm only what you need."
      ],
      [
        "Know when this explanation stops",
        "Crystals are not an explanation for leaking packaging, pressure or an unusual sour smell. Set a questionable jar aside instead of tasting it to decide. Keep the label so the packer can identify it."
      ]
    ],
    "figure": "Clear liquid · Crystals form · Spreadable texture",
    "sources": [
      "psu"
    ]
  },
  "how-to-store-honey": {
    "title": "The dry spoon rule: where to keep an open jar",
    "lead": "For plain honey, a closed jar in a dry cupboard is a better everyday home than the shelf beside a steaming kettle. Follow your product’s label, especially if the jar also contains fruit or another ingredient.",
    "sections": [
      [
        "Walk through one cup of tea",
        "Take honey with a clean, dry spoon and put the lid back. Stir the tea with a different spoon. It sounds fussy until you notice the drop of tea clinging to the spoon on its way back to the jar."
      ],
      [
        "Choose a shelf you will actually use",
        "Pick somewhere easy to reach but away from the hob and direct sun. Penn State Extension recommends airtight storage in a dry place at room temperature. Refrigerating ordinary honey can encourage crystals; that is a texture change, not a freshness upgrade."
      ],
      [
        "If the label is hard to see",
        "When decanting a little for the breakfast table, keep the original container and its date. Don’t top up yesterday’s serving bowl with the rest of a fresh jar. A small refill and a clean, dry bowl make it easier to keep track."
      ]
    ],
    "figure": "Dry spoon · Closed lid · Dry cupboard",
    "sources": [
      "psu"
    ]
  },
  "tulasi-honey-vs-ginger-honey": {
    "title": "Tulasi or ginger honey? Choose by the cup",
    "lead": "If you want a herbal aroma, start by exploring tulasi. If what you crave is ginger’s warming bite, start there. The name gives you a direction; the ingredient list tells you what kind of product you are tasting.",
    "sections": [
      [
        "A blossom is not an ingredient list",
        "A floral-source name describes where nectar comes from. A preparation made with honey and an herb or spice describes a recipe. If the distinction matters to you, ask whether the name refers to nectar or an added ingredient rather than guessing from the front label."
      ],
      [
        "Try two small cups",
        "Divide warm water between two cups. Stir the same small measure of each product into its own cup. Smell before sipping, then notice what lingers: a leafy aroma, sweetness or a warming finish. Use water first so strong tea does not hide the difference."
      ],
      [
        "Choose for tomorrow, not for a promise",
        "If the ginger cup is lovely but too strong, use less in the next one. If the tulasi aroma disappears in milky tea, try it in plain warm water. Choose by the flavour you enjoy, not by a promise to treat an illness."
      ]
    ],
    "figure": "Herbal aroma · Ginger warmth · Same base",
    "sources": [
      "collection"
    ]
  },
  "what-makes-coorg-honey-different": {
    "title": "Coorg honey: what a place name can tell you",
    "lead": "Coorg, or Kodagu, names a part of Karnataka. On a honey jar that is a clue about geography, not a promise that the honey tastes of coffee or came from one particular flower.",
    "sections": [
      [
        "Look up from the coffee plants",
        "The Coffee Board of India describes Coorg’s plantations and the honeybees active there. Picture coffee under a canopy of trees: a plantation is a landscape with many plants, not a sealed room containing coffee blossom alone."
      ],
      [
        "A better question than “Does it taste like coffee?”",
        "Ask the seller where the honey was collected, in which season and what was flowering nearby. A packing address answers a different question. A jar can be packed in Tamil Nadu without that being the place its nectar was gathered."
      ],
      [
        "Taste the place without guessing the plant",
        "Put a little on plain toast; leave half the slice bare. Take a bite of each and note one difference. “A warm finish I like on toast” is a more useful shopping note than naming a blossom you have no evidence for."
      ]
    ],
    "figure": "Shade trees · Seasonal bloom · Harvest origin",
    "sources": [
      "coorg"
    ]
  },
  "does-honey-ferment": {
    "title": "Crystals, bubbles and a jar you shouldn’t taste",
    "lead": "Honey can ferment. A grainy texture and a jar building pressure are different observations, and they call for different decisions. Don’t use a taste test to settle a food-safety question.",
    "sections": [
      [
        "Why water matters",
        "Honey usually has little available water. When conditions allow yeasts to grow, fermentation can produce gas and change the smell. This is one reason to keep water and wet utensils out, not a way to diagnose a particular jar remotely."
      ],
      [
        "Two jars on the counter",
        "One well-kept jar has fine grains and spreads like butter. Another has started leaking and has a new sour smell. The first description fits crystallisation; the second is reason to stop using the jar. A single bubble left by stirring tells you much less than either history."
      ],
      [
        "What to do next",
        "Don’t feed questionable honey to someone else or try to rescue it by warming it. Keep the label, note when you opened it and tell the seller what changed. If a container looks pressurised, avoid opening it to investigate."
      ]
    ],
    "figure": "Grains alone · Check condition · Keep lot details",
    "sources": [
      "fao"
    ]
  },
  "dark-honey-vs-light-honey": {
    "title": "Dark or light honey: choose a flavour, not a winner",
    "lead": "The darker jar is not automatically better, stronger tasting or more genuine. Colour is a good thing to notice and a poor thing to use as a score.",
    "sections": [
      [
        "Give the comparison a fair start",
        "A deep jar looks darker than a thin smear. Put equal amounts on two white saucers in the same daylight. Now you are comparing similar depths against the same background. Write down the colours before you taste."
      ],
      [
        "Let the second bite surprise you",
        "Try each honey on a small piece of plain roti. Does the aroma linger after you swallow? Would either disappear in strong filter coffee? The lighter-looking one may be the flavour you notice more. That is a preference, not a failed test."
      ],
      [
        "Use your notes in the shop",
        "“Pale amber, good with curd” helps you choose a breakfast jar. “Dark, therefore pure” does not. If origin matters, ask about the lot rather than trying to read a landscape from a shade of brown."
      ]
    ],
    "figure": "Pale amber · Deep amber · Taste both",
    "sources": [
      "fao"
    ]
  },
  "honey-vs-jaggery-vs-sugar": {
    "title": "Honey, jaggery or sugar? Start with the dish",
    "lead": "These are three ways to sweeten food, but they don’t behave alike. Honey pours, jaggery brings its own flavour, and granulated sugar can do structural work in baking. Choose for the job, then decide how much you need.",
    "sections": [
      [
        "Three spoons, three jobs",
        "For plain curd, a thin ribbon of honey is easy to distribute. For a payasam where you want a rounded cane flavour, jaggery may be the point of the dish. For a biscuit recipe that creams sugar with butter, keep the specified sugar on the first bake."
      ],
      [
        "Why “natural” is not a portion size",
        "WHO includes sugars naturally present in honey in its definition of free sugars. Replacing the name of a sweetener does not make the portion disappear. A practical first step is to measure what goes into your usual cup once, then taste before adding more."
      ],
      [
        "Try a side-by-side chai",
        "Split one unsweetened cup into three small cups and try a little of each sweetener. Which lets you taste the tea? Which adds a flavour you want? This is a kitchen comparison, not a ranking of health benefits."
      ]
    ],
    "figure": "Honey drizzles · Jaggery flavours · Sugar gives structure",
    "sources": [
      "who",
      "bake"
    ]
  },
  "raw-honey-vs-regular-honey": {
    "title": "“Raw” honey: three questions behind one word",
    "lead": "Two sellers can use the same word and still leave you with different pictures of how a jar was handled. If you care about processing, ask about the steps instead of buying the adjective.",
    "sections": [
      [
        "From comb to pourable jar",
        "Separating honey from the comb, straining out bits of wax and warming honey for bottling are different operations. A clear jar doesn’t tell you which combination was used. Nor does a cloudy one tell you that nothing happened to it."
      ],
      [
        "Translate a vague answer",
        "If the answer is “only lightly processed,” try “Was it warmed before filling?” and “What was removed by straining?” If a particular temperature is important to you, ask whether the producer records it. A stated practice and a measurement are different kinds of information."
      ],
      [
        "What the word cannot promise",
        "Raw is not a substitute for traceability, and it does not make honey suitable for babies. Under 12 months, the advice is no honey. For everyone shopping by flavour, a sample will tell you more about breakfast than an undefined processing term."
      ]
    ],
    "figure": "Extract · Strain · Bottle",
    "sources": [
      "fao",
      "cdc"
    ]
  },
  "what-is-kombu-then": {
    "title": "Kombu Then: the question behind the branch on the jar",
    "lead": "Nectra’s Kombu Honey illustration shows a small comb hanging from a branch. It helps explain the name and the image people associate with it. An illustration, though, is not a record of where a particular jar was harvested.",
    "sections": [
      [
        "Read the picture in two parts",
        "The branch and comb suggest a collection setting. The word honey tells you what to look for in the jar. Neither the drawing nor the shade of the liquid identifies a bee species, a particular tree or a harvesting practice on its own."
      ],
      [
        "If you are choosing between Kombu and Coorg",
        "One label invites a question about the comb and collection story; the other starts with a place. Ask the seller to finish each story with a location and harvest details for the lot on offer. Don’t assume the two names describe mutually exclusive scientific categories."
      ],
      [
        "Keep the answer with your tasting note",
        "When you open the jar, note its batch details and what you enjoy it with. The next time you buy, you can ask for a comparable harvest instead of relying on a picture or the word “wild.”"
      ]
    ],
    "figure": "Branch · Comb · Ask about the lot",
    "sources": [
      "collection"
    ]
  },
  "calories-in-a-teaspoon-of-honey": {
    "title": "A teaspoon of honey: the 21-calorie calculation",
    "lead": "A level measuring teaspoon of plain honey is about 21 kcal using the USDA reference. A generous swirl from the jar could be quite different. The estimate describes a measure, not every spoon in the cutlery drawer.",
    "sections": [
      [
        "Start with the published measure",
        "USDA lists a tablespoon of honey at 21 g and 64 kcal. Three measuring teaspoons make a tablespoon: divide both numbers by three. That gives about 7 g and 21 kcal per level teaspoon, rounded."
      ],
      [
        "Work with the label you actually have",
        "Suppose a jar lists 324 kcal per 100 g. For a weighed 7 g serving, multiply 324 by 7 and divide by 100: about 23 kcal. That doesn’t invalidate the USDA estimate; you used a different energy value and a specific weight."
      ],
      [
        "One useful breakfast experiment",
        "Set your bowl on a scale, zero it, then add your usual drizzle. Use the weight and your own label for the calculation. If you prefer not to weigh food each day, this one observation shows what your usual spoon means."
      ]
    ],
    "figure": "1 teaspoon · About 7 g · About 21 kcal",
    "sources": [
      "usda"
    ]
  },
  "types-of-honey-in-india": {
    "title": "Three ways to read an Indian honey shelf",
    "lead": "Multiflora, Coorg and ginger sound like three answers to one question. They can actually answer three different questions: which flowers, which place, or what ingredients? Sorting the names makes a crowded shelf easier to read.",
    "sections": [
      [
        "Flower, place or recipe?",
        "Multiflora describes nectar gathered from multiple flowers. Coorg points to a region. A product that lists honey and ginger describes a combination of ingredients. Don’t assume every plant name means that pieces of the plant were added, or that none were."
      ],
      [
        "Try sorting three labels",
        "Imagine a stall with “multiflora,” “hill honey” and “honey amla.” For the first ask what bloomed; for the second ask which hills; for the third turn the jar over and read what is in it. These questions tell you more than lining the jars up by price."
      ],
      [
        "A real landscape can fit two names",
        "The Coffee Board describes bees among Coorg’s coffee plantations. A regional name and a description of the surrounding flora can both make sense for the same landscape. Neither replaces a clear ingredient declaration for a prepared food."
      ]
    ],
    "figure": "Floral source · Place · Ingredients",
    "sources": [
      "coorg"
    ]
  },
  "how-bees-make-honey": {
    "title": "From a flower to a capped cell",
    "lead": "A flower supplies nectar, not finished honey. Bees collect it, work it within the colony and remove water as it ripens. The comb is both a workspace and a store cupboard.",
    "sections": [
      [
        "Follow one drop",
        "A forager carries nectar back to the hive. Bees pass and deposit it, and enzymes help change its sugars. As moisture leaves, a small volume of ripe honey represents more nectar than you would guess from looking at one full cell."
      ],
      [
        "Why the wax lid matters",
        "Cells of ripe honey can be capped with wax. Imagine looking at a frame with open shiny cells beside a patch of sealed ones: you are seeing stages of work side by side. A sketch of a capped cell explains the process; it cannot tell you the moisture of a particular batch."
      ],
      [
        "What survives the journey to breakfast?",
        "A floral aroma in a spoonful is one reminder that this started with plants. It is not a map of every flower visited. For that next question, look for harvest information and read the guide to multiflora honey."
      ]
    ],
    "figure": "Nectar · Foraging and ripening · Stored honey",
    "sources": [
      "fao"
    ]
  },
  "best-honey-to-buy-in-india": {
    "title": "The best honey to buy is the jar you can choose on purpose",
    "lead": "Start with what you will do with it. A jar that vanishes into strong chai, a honey you taste on plain curd and a gift for someone new to honey are three different purchases.",
    "sections": [
      [
        "Compare equal amounts, not price tags",
        "Imagine a 250 g jar at ₹250 and a 500 g jar at ₹450. Divide price by grams, then multiply by 100: ₹100 versus ₹90 per 100 g. Those are example prices. The bigger jar costs less per gram but more today; it only helps if you want that much."
      ],
      [
        "Check the facts behind your favourite",
        "Read the product name and ingredients, find the packed quantity and identify who can answer a question about the lot. A picture of a mountain can be beautiful without telling you where the honey came from."
      ],
      [
        "Match the size to the occasion",
        "Trying an unfamiliar floral note? A smaller jar limits the cost of a mismatch. Buying a familiar favourite for daily toast? A larger jar may make sense. For a gift, a readable label and a flavour the recipient likes matter more than a grand claim on the lid."
      ]
    ],
    "figure": "Choose a use · Compare per 100 g · Check the label",
    "sources": [
      "collection"
    ]
  },
  "does-every-honey-taste-the-same": {
    "title": "A two-spoon tasting for people who don’t speak “tasting notes”",
    "lead": "You don’t need to recognise a particular flower to tell two honeys apart. Start with three things your senses can actually report: what you smell, what you feel on your tongue and what remains after the sweetness fades.",
    "sections": [
      [
        "Set up the smallest tasting",
        "Put a little of each honey on separate clean spoons at the same temperature. Hide the jars if you can. Smell first, then take a small taste of one. Sip water before trying the second. Seeing an expensive label first can colour your expectations."
      ],
      [
        "Write ordinary words",
        "“Reminds me of orange peel” is a good note. So is “thicker, with an aftertaste I like.” Neither claims the bees visited orange trees. Avoid forcing a word like floral if the only difference you detect is how quickly the sweetness fades."
      ],
      [
        "Give the winner a second job",
        "Try both on a bite of curd. You may prefer one on the spoon and the other with breakfast. Keep both notes: the question is not which jar wins, but where each tastes good."
      ]
    ],
    "figure": "Smell · Taste · Reset with water",
    "sources": [
      "fao"
    ]
  },
  "honey-label-checklist": {
    "title": "Read a honey label in three turns of the jar",
    "lead": "Start on the front, turn to the ingredient and quantity panel, then find the business details. Each turn answers a different question; none requires deciphering a gold seal or trusting a photograph.",
    "sections": [
      [
        "Turn one: what food is this?",
        "“Honey” and “honey with amla pieces” are not the same shopping choice. If you want something to drizzle through a narrow spout, fruit pieces matter. Read the description and ingredients together rather than stopping at the largest word."
      ],
      [
        "Turn two: how much and which pack?",
        "Look for net weight, price, the date wording and the identifier printed on your pack. Compare two sizes per 100 g. Photograph the identifying panel if you are transferring a portion to a serving pot; the information belongs with the original jar."
      ],
      [
        "Turn three: who can answer?",
        "Find the packer or marketer and a way to contact them. A business address need not be the harvest location. Origin is a real policy issue: the EU revised its honey origin-labelling rules in 2024. That is a European example, not an Indian labelling checklist."
      ]
    ],
    "figure": "Name the food · Compare quantity · Find the business",
    "sources": [
      "eu"
    ]
  },
  "build-a-honey-gift-box": {
    "title": "Pack a honey gift that arrives as neatly as it leaves",
    "lead": "Start with one jar the recipient will use. Then build the box around the jar, not the other way round. A snug bottle and a handwritten breakfast idea are worth more than a large box full of loose decorations.",
    "sections": [
      [
        "Choose a pairing with a purpose",
        "For someone who makes filter coffee every morning, a small jar and a card suggesting a side-by-side taste make a coherent gift. For a curd-and-fruit person, a simple breakfast card works better than another mug."
      ],
      [
        "Do the gentle tilt test",
        "With the lid secured, cushion the jar on every side and keep hard extras from touching the glass. Close the box and tilt it gently. If you hear the spoon knock the jar, wrap the spoon separately or remove it. For shipping, also follow the carrier’s glass and liquid rules."
      ],
      [
        "For ten gifts, finish one first",
        "Pack one complete box, check that the label is legible and weigh the finished parcel before ordering materials for ten. Keep batch details accessible. Ask about dietary needs rather than assuming every member of the household can share honey."
      ]
    ],
    "figure": "Secure the jar · Cushion the sides · Add a personal note",
    "sources": [
      "collection"
    ]
  },
  "warm-ginger-honey-drink": {
    "title": "Ginger and honey for one warm cup",
    "lead": "For one mug, start with 200 ml water, two thin slices of fresh ginger and half a teaspoon of honey. Ginger supplies the bite; honey rounds its edge. Adjust them separately so you can tell what your cup needs.",
    "sections": [
      [
        "Build the ginger flavour first",
        "Simmer the slices in the water for about three minutes, then strain into a mug. Let it cool to a comfortable sipping temperature. Taste before adding honey: if it is too fiery, a splash of water is more useful than another spoonful of sweetness."
      ],
      [
        "Finish by the half-spoon",
        "Stir in half a teaspoon of honey, then taste again. For a sharper cup, try a squeeze of lime. If using a prepared ginger honey instead of fresh ginger, start with a little of that in warm water and check its ingredients before adding anything else."
      ],
      [
        "Make the second mug yours",
        "For more ginger next time, bruise the slices lightly or steep a little longer. For less sweetness, reduce the honey. This is a drink for flavour, not a treatment; don’t serve honey drinks to infants under 12 months."
      ]
    ],
    "figure": "Slice ginger · Steep and strain · Sweeten to taste",
    "sources": [
      "cdc"
    ]
  },
  "three-ways-to-use-honey-with-curd-fruit-and-oats": {
    "title": "Three breakfasts, three different ways to use a drizzle",
    "lead": "Honey needn’t disappear into the bottom of every bowl. Stir it into a base, leave it on the surface or use it to bring two ingredients together. Each gives a different bite.",
    "sections": [
      [
        "Curd: make a ribbon",
        "Spoon plain curd into a bowl. Add half a teaspoon of honey and draw the spoon through it just once. You get a little unsweetened tang beside a sweeter streak. For even sweetness instead, stir the honey into one spoonful of curd before folding it back in."
      ],
      [
        "Fruit: taste before you pour",
        "Cut a guava or a few pieces of apple. Taste one piece plain. If it is tart, dress just a couple of pieces with a few drops of honey and a squeeze of lime. Leave ripe, sweet fruit alone if it already tastes right."
      ],
      [
        "Oats: finish at the table",
        "Cook your usual oats, then add banana or toasted nuts. Taste, and add honey last so the fruit gets a say in how much you use. For a shared pot, serve any infant’s portion before adding honey; babies under one should not have it."
      ]
    ],
    "figure": "Ribbon through curd · Dress tart fruit · Finish the oats",
    "sources": [
      "cdc"
    ]
  },
  "why-honey-colour-changes": {
    "title": "Why yesterday’s honey looks different in today’s light",
    "lead": "Before deciding that the honey has changed, check what you are comparing. A thick layer in amber light and a thin one on a white plate can look like different harvests even when they came from the same jar.",
    "sections": [
      [
        "Separate the view from the food",
        "Photograph a spoonful beside a window, then beneath a warm kitchen bulb. Next spread half of it thinly on a white plate. The honey is the same; lighting and depth changed. A product photograph is a particularly poor colour standard."
      ],
      [
        "When the jar itself changes",
        "Different harvests can start at different shades. Storage and heat can also affect colour over time, and crystals can make honey look lighter or opaque. None of these observations identifies a particular flower or proves adulteration."
      ],
      [
        "Keep a useful comparison",
        "If you want to ask a producer about a noticeable change, photograph the jar in daylight and include its lot details and storage history. If leakage, pressure or a strange smell accompanies the colour change, don’t taste it as a test."
      ]
    ],
    "figure": "Deep layer · Thin layer · Set texture",
    "sources": [
      "fao"
    ]
  },
  "can-honey-replace-sugar-in-baking": {
    "title": "Before you put honey in the biscuit dough",
    "lead": "Honey can sweeten a bake, but it is not dry sugar in liquid form. It brings water and flavour as well as sweetness. The first question is what the original sugar was doing besides tasting sweet.",
    "sections": [
      [
        "Look at the method, not just the grams",
        "In a biscuit that begins by beating butter with granulated sugar, the crystals help create the starting texture. A liquid cannot do that job in quite the same way. In a batter stirred together with a spoon, the experiment may be easier, but moisture still matters."
      ],
      [
        "A real test-kitchen comparison",
        "King Arthur Baking tried liquid sweeteners across several recipes. Its honey loaf browned a little more than the original; liquid sweeteners also loosened fruit pie filling in its tests. A change that looks appealing in a loaf can be inconvenient in a slice of pie."
      ],
      [
        "Try one small bake first",
        "For a first honey loaf, use a recipe developed with honey and weigh the ingredients. If adapting a family recipe, keep a control batch and write down the amount changed. Compare spread, colour and crumb after cooling, not just sweetness while warm."
      ]
    ],
    "figure": "Granulated sugar · Liquid honey · Compare the crumb",
    "sources": [
      "bake"
    ]
  },
  "honey-in-coffee": {
    "title": "How to sweeten filter coffee without losing the coffee",
    "lead": "Start with a quarter teaspoon of honey in a small cup. You can always add a little more; you cannot take it back once the coffee tastes mostly of honey.",
    "sections": [
      [
        "Try the split-cup test",
        "Make filter coffee as usual and divide it between two cups. Leave one plain. Stir a little honey into the other. Taste them side by side while both are still warm. Notice whether you can still smell the roast and which finish you prefer."
      ],
      [
        "For iced coffee, change the order",
        "Put the honey in the glass first. Add a spoonful or two of warm coffee and stir until no syrup remains on the bottom. Add the rest of your coffee, milk if you like it, then ice. It is easier than chasing a thick streak around a cold glass."
      ],
      [
        "If the result tastes flat",
        "Before adding more honey, taste a sip of your plain control. If both cups taste weak, adjust the brew next time. If only the sweetened cup feels muted, reduce the honey. Changing one thing makes tomorrow’s cup easier to get right."
      ]
    ],
    "figure": "Measure a little · Dissolve while warm · Add ice last",
    "sources": [
      "collection"
    ]
  }
};

export function revisedArticle(article) {
  const {slug} = article;
  const {title, lead, sections, figure, sources: references} = notes[slug];
  const feature = features[slug];
  const section = ([heading, ...paragraphs]) => '<h2>' + heading + '</h2>' + paragraphs.map(copy => '<p>' + copy + '</p>').join('');
  const drawing = '<figure class="guide-diagram"><img width="660" height="154" loading="lazy" src="/assets/journal-drawings/' + slug + '.svg" alt="' + figure + '"><figcaption>Nectra field drawing · ' + figure + '</figcaption></figure>';
  const referenceLinks = references.map(key => '<a href="' + sources[key][1] + '">' + sources[key][0] + '</a>').join('<br>');
  const chapters = sections.map((part, i) => section(part) + (i === 0 ? drawing : '') + section(feature.chapters[i])).join('');
  const [caseTitle, caseText, decisions] = feature.caseStudy;
  const caseStudy = section([caseTitle, caseText]) + '<ul>' + decisions.map(text => '<li>' + text + '</li>').join('') + '</ul>';
  const body = chapters + caseStudy + '<aside class="article-sources"><strong>Further reading</strong><p>' + referenceLinks + '</p></aside>';
  const words = (lead + ' ' + chapters + caseStudy).replace(/<[^>]+>/g,' ').trim().split(/\s+/).length;
  return {...article, title, subtitle: lead, description: lead, image: '/assets/journal-covers/' + slug + '.svg', imageAlt: feature.alt, body, modifiedISO: '2026-12-04', readTime: Math.ceil(words / 200) + ' minute read'};
}
