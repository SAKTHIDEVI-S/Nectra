// Preserve the original publication dates, URLs and Nectra hero artwork.
import { revisedArticle } from './journal-edition.js';

const catalog = {
  "honey-testing-news-what-a-label-can-tell-you": {
    "category": "Buying with confidence",
    "date": "December 3, 2026",
    "dateISO": "2026-12-03",
    "image": "/assets/journal-label-checklist.svg",
    "imageAlt": "An illustrated checklist for reading a honey label",
    "product": {
      "href": "/shop-honey",
      "name": "Explore Nectra honey"
    }
  },
  "honey-for-babies-why-wait-until-one": {
    "category": "Good to know",
    "date": "December 3, 2026",
    "dateISO": "2026-12-03",
    "image": "/assets/journal-breakfast-trio.png",
    "imageAlt": "Breakfast foods with honey served separately",
    "product": {
      "href": "/shop-honey",
      "name": "Explore Nectra honey"
    }
  },
  "what-is-multiflora-honey": {
    "category": "Start here",
    "date": "November 13, 2026",
    "dateISO": "2026-09-17",
    "image": "/assets/journal-multiflora-botanical.png",
    "imageAlt": "Botanical illustration of flowers, a bee and honeycomb",
    "product": {
      "href": "/shop-honey/multiflora-honey",
      "name": "Meet Nectra Multiflora Honey"
    }
  },
  "how-to-check-pure-honey": {
    "category": "Buying with confidence",
    "date": "November 13, 2026",
    "dateISO": "2026-11-13",
    "image": "/assets/journal-label-checklist.svg",
    "imageAlt": "Illustrated honey label checklist",
    "product": {
      "href": "/shop-honey/multiflora-honey",
      "name": "Meet Nectra Multiflora Honey"
    }
  },
  "why-honey-crystallises": {
    "category": "Jar care",
    "date": "November 13, 2026",
    "dateISO": "2026-11-02",
    "image": "/assets/honey-texture-guide.svg",
    "imageAlt": "An illustrated liquid honey jar beside a jar containing honey crystals",
    "product": {
      "href": "/shop-honey/multiflora-honey",
      "name": "Meet Nectra Multiflora Honey"
    }
  },
  "how-to-store-honey": {
    "category": "Jar care",
    "date": "November 13, 2026",
    "dateISO": "2026-11-02",
    "image": "/assets/journal-kitchen-ritual.png",
    "imageAlt": "Honey in a warm kitchen setting",
    "product": {
      "href": "/shop-honey/multiflora-honey",
      "name": "Meet Nectra Multiflora Honey"
    }
  },
  "tulasi-honey-vs-ginger-honey": {
    "category": "Flavour & uses",
    "date": "December 2, 2026",
    "dateISO": "2026-12-02",
    "image": "/assets/journal-ginger-rain.png",
    "imageAlt": "ginger rain illustration",
    "product": {
      "href": "/shop-honey",
      "name": "Explore the honey collection"
    }
  },
  "what-makes-coorg-honey-different": {
    "category": "Honey origins",
    "date": "December 2, 2026",
    "dateISO": "2026-12-02",
    "image": "/assets/journal-honey-tasting.png",
    "imageAlt": "honey tasting illustration",
    "product": {
      "href": "/shop-honey",
      "name": "Explore the honey collection"
    }
  },
  "does-honey-ferment": {
    "category": "Jar care",
    "date": "December 2, 2026",
    "dateISO": "2026-12-02",
    "image": "/assets/journal-kitchen-ritual.png",
    "imageAlt": "kitchen ritual illustration",
    "product": {
      "href": "/shop-honey",
      "name": "Explore the honey collection"
    }
  },
  "dark-honey-vs-light-honey": {
    "category": "Flavour & uses",
    "date": "December 2, 2026",
    "dateISO": "2026-12-02",
    "image": "/assets/journal-honey-colour-study.png",
    "imageAlt": "honey colour study illustration",
    "product": {
      "href": "/shop-honey",
      "name": "Explore the honey collection"
    }
  },
  "honey-vs-jaggery-vs-sugar": {
    "category": "Kitchen notes",
    "date": "December 2, 2026",
    "dateISO": "2026-12-02",
    "image": "/assets/journal-honey-baking.png",
    "imageAlt": "honey baking illustration",
    "product": {
      "href": "/shop-honey",
      "name": "Explore the honey collection"
    }
  },
  "raw-honey-vs-regular-honey": {
    "category": "Buying with confidence",
    "date": "December 2, 2026",
    "dateISO": "2026-12-02",
    "image": "/assets/journal-label-checklist.svg",
    "imageAlt": "label checklist illustration",
    "product": {
      "href": "/shop-honey",
      "name": "Explore the honey collection"
    }
  },
  "what-is-kombu-then": {
    "category": "Honey origins",
    "date": "December 2, 2026",
    "dateISO": "2026-12-02",
    "image": "/assets/journal-multiflora-botanical.png",
    "imageAlt": "multiflora botanical illustration",
    "product": {
      "href": "/shop-honey",
      "name": "Explore the honey collection"
    }
  },
  "calories-in-a-teaspoon-of-honey": {
    "category": "Kitchen notes",
    "date": "December 2, 2026",
    "dateISO": "2026-12-02",
    "image": "/assets/journal-breakfast-trio.png",
    "imageAlt": "breakfast trio illustration",
    "product": {
      "href": "/shop-honey",
      "name": "Explore the honey collection"
    }
  },
  "types-of-honey-in-india": {
    "category": "Good to know",
    "date": "December 2, 2026",
    "dateISO": "2026-12-02",
    "image": "/assets/journal-flavour-map.png",
    "imageAlt": "Types of Honey in India: What Do the Names Mean",
    "product": {
      "href": "/shop-honey",
      "name": "Explore the honey collection"
    }
  },
  "how-bees-make-honey": {
    "category": "Good to know",
    "date": "December 2, 2026",
    "dateISO": "2026-12-02",
    "image": "/assets/journal-multiflora-botanical.png",
    "imageAlt": "How Do Bees Make Honey From Nectar",
    "product": {
      "href": "/shop-honey",
      "name": "Explore the honey collection"
    }
  },
  "best-honey-to-buy-in-india": {
    "category": "Good to know",
    "date": "December 2, 2026",
    "dateISO": "2026-12-02",
    "image": "/assets/journal-honey-tasting.png",
    "imageAlt": "Which Honey Should You Buy in India",
    "product": {
      "href": "/shop-honey",
      "name": "Explore the honey collection"
    }
  },
  "does-every-honey-taste-the-same": {
    "category": "Taste notes",
    "date": "September 2026",
    "dateISO": "2026-09-17",
    "image": "/assets/journal-flavour-map.png",
    "imageAlt": "Five honey tasting bowls showing different colours and floral notes",
    "product": {
      "href": "/shop-honey/multiflora-honey",
      "name": "Explore Multiflora Honey"
    }
  },
  "honey-label-checklist": {
    "category": "Good to know",
    "date": "September 2026",
    "dateISO": "2026-09-17",
    "image": "/assets/journal-label-checklist.svg",
    "imageAlt": "Illustrated honey label checklist showing ingredients, net weight, batch details and FSSAI details",
    "product": {
      "href": "/shop-honey/multiflora-honey",
      "name": "See the Nectra collection"
    }
  },
  "build-a-honey-gift-box": {
    "category": "Gifting",
    "date": "September 2026",
    "dateISO": "2026-09-17",
    "image": "/assets/journal-gift-box.png",
    "imageAlt": "Open honey gift box with flowers, ribbon and a note card",
    "product": {
      "href": "/#bulk-orders",
      "name": "Build a Nectra gift box"
    }
  },
  "warm-ginger-honey-drink": {
    "category": "At the table",
    "date": "September 2026",
    "dateISO": "2026-09-17",
    "image": "/assets/journal-ginger-rain.png",
    "imageAlt": "Steaming ginger lemon honey drink by a rainy window",
    "product": {
      "href": "/shop-honey/energy-honey",
      "name": "Explore Energy Honey"
    }
  },
  "three-ways-to-use-honey-with-curd-fruit-and-oats": {
    "category": "At the table",
    "date": "September 2026",
    "dateISO": "2026-09-17",
    "image": "/assets/journal-breakfast-trio.png",
    "imageAlt": "Three breakfast bowls with curd, fruit, oats and honey",
    "product": {
      "href": "/shop-honey/skincare-and-beauty-honey",
      "name": "Explore the floral Nectra jar"
    }
  },
  "why-honey-colour-changes": {
    "category": "Good to know",
    "date": "September 2026",
    "dateISO": "2026-09-17",
    "image": "/assets/journal-honey-colour-study.png",
    "imageAlt": "Five honey samples showing a range from pale gold to deep amber",
    "product": {
      "href": "/shop-honey/multiflora-honey",
      "name": "See Nectra Multiflora Honey"
    }
  },
  "can-honey-replace-sugar-in-baking": {
    "category": "Kitchen notes",
    "date": "September 2026",
    "dateISO": "2026-09-17",
    "image": "/assets/journal-honey-baking.png",
    "imageAlt": "Golden honey being poured into banana oat batter for baking",
    "product": {
      "href": "/shop-honey/multiflora-honey",
      "name": "Bake with Multiflora Honey"
    }
  },
  "honey-in-coffee": {
    "category": "Kitchen notes",
    "date": "September 2026",
    "dateISO": "2026-09-17",
    "image": "/assets/journal-coffee-closeup.png",
    "imageAlt": "Honey being stirred into a dark ceramic cup of coffee",
    "product": {
      "href": "/shop-honey/energy-honey",
      "name": "Explore Nectra Energy Honey"
    }
  }
};

export const journalArticles = Object.entries(catalog).map(([slug, metadata]) => revisedArticle({...metadata, slug}));
export const journalArticleBySlug = slug => journalArticles.find(article => article.slug === slug);
