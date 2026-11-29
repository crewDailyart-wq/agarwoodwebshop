/**
 * The product catalog — the single source of truth for what is sold.
 *
 * At launch there are exactly TWO products plus ONE bundle, and Pure Camphor
 * (added Nov 2026 on the owner's say-so, with its own page at /camphor), and the three
 * High Oil Agarwood Chips from Southern China (large chips, middle size chips, granules;
 * added Nov 2026 on the owner's say-so).
 * Thin Vietnamese agarwood chips (added Nov 2026 on the owner's say-so).
 * Do not add others without the owner's say-so.
 *
 * Facts that need verification (origin, species, certificates, dimensions,
 * weight) are `null` until the owner supplies them. The UI only shows a fact
 * when it is set — nothing is ever invented.
 *
 * PRICES ARE PLACEHOLDERS. `pricesConfirmed` is false until the owner sets the
 * real prices; while false, every price on the site is labelled "preview price".
 */

export type ProductId =
  | "agarwood-chips"
  | "agarwood-chips-thin"
  | "china-chips-large"
  | "china-chips-medium"
  | "china-granules"
  | "the-complete-ritual"
  | "pure-camphor";

export type Photo = {
  /** Path under /public, e.g. "/photos/chips-hero.jpg". `null` = placeholder shown. */
  src: string | null;
  alt: string;
  /** Art direction note shown on the placeholder, so the photographer knows the brief. */
  brief: string;
  width: number;
  height: number;
  /** Shape (width / height) of the main picture on the product page, when this is the first photo.
   *  The whole photo still opens in the enlarged view. */
  heroRatio?: number;
  /** CSS object-position for cropped views of this photo, e.g. "50% 52%". */
  focus?: string;
};

export type Product = {
  id: ProductId;
  slug: ProductId;
  name: string;
  /** Optional small line above the name on the product page and under it in the cart. */
  subtitle?: string;
  /** Show a small satellite map of the country of origin on the main product photo. */
  originMap?: "vietnam" | "china";
  /** A product with a page of its own (e.g. "/camphor") instead of /shop/<slug>. */
  href?: string;
  /** Short gold small-caps label on product cards. Must stay factual. */
  cardLabel: string;
  summary: string;
  /** Paragraphs; `{ narration }` drops a narration (by id, see narrations.ts) in between them. */
  description: (string | { narration: string })[];
  /** Open the product text with the Basmala. */
  bismillah?: boolean;
  /** Price in cents. For a product with weight options this is the lowest option ("from" price). */
  priceCents: number;
  /** The price is final, not a placeholder (the site-wide `pricesConfirmed` still covers the rest). */
  priceConfirmed?: boolean;
  /** Units in stock. `null` = not tracked (always available). `0` = sold out. */
  stock: number | null;
  /** Weight/quantity options. Empty = single option. Only add real, supplied options.
   *  `grams` lets the page show a price per gram. */
  variants: { id: string; label: string; priceCents: number; grams?: number }[];
  photos: Photo[];
  /** For bundles: the ids and quantities included. */
  includes?: { id: ProductId; quantity: number }[];
  setContents?: { heading: string; items: { label: string; amount: string }[] }[];
  /** Verified facts. `null` = unknown, not shown. */
  facts: {
    label: string;
    value: string | null;
  }[];
  sections: { title: string; body: string[] }[];
  related: ProductId[];
  seo: { title: string; description: string };
};

export const pricesConfirmed = false;

export const products: Record<ProductId, Product> = {
  "agarwood-chips": {
    id: "agarwood-chips",
    slug: "agarwood-chips",
    name: "High Grade Vietnamese Agarwood Chips",
    originMap: "vietnam",
    cardLabel: "Resin-rich heartwood",
    summary:
      "Resin-rich agarwood chips, selected to be warmed slowly and enjoyed as the fragrance unfolds.",
    bismillah: true,
    description: [
      "We hereby offer our high grade Vietnamese agarwood chips. You can use them as incense to perfume yourself and your surroundings.",
      "The smoke of agarwood/aloeswood incense is said to have many benefits, including physical health benefits. The difference between quality of agarwood chips can be likened to the difference in fruits when they ripen, no doubt that when a fruit ripens more, it becomes more pleasing to us and is generally better for us. Prophet Muhammad \uFDFA used it to perfume himself as mentioned in the narration we put on our homepage. We know from the following narration that our deeds are by their intention:",
      { narration: "bukhari-6689" },
      "So whomsoever uses the agarwood to follow the tradition of Prophet Muhammad \uFDFA then he will be rewarded for it beyond the benefit he already gets by using it in the first place, but whomsoever uses it only for his own satisfaction then that will be his reward. As such we must try to set our intention straight with everything we do in our lives. Cleanliness and personal hygiene are highly encouraged in Islam.",
    ],
    priceCents: 3000, // from the 10 g option (owner, Nov 2026)
    priceConfirmed: true,
    stock: null,
    variants: [
      { id: "g10", label: "10 g", grams: 10, priceCents: 3000 },
      { id: "g30", label: "30 g", grams: 30, priceCents: 7500 },
      { id: "g50", label: "50 g", grams: 50, priceCents: 11000 },
    ],
    photos: [
      {
        src: "/photos/vietnam-chips-1.jpg",
        alt: "Vietnamese agarwood chips laid around the ALUWWAH wooden box with the engraved gold tree logo",
        brief: "The ALUWWAH box surrounded by the chips, seen from above.",
        width: 1200,
        height: 1600,
      },
      {
        src: "/photos/vietnam-chips-2.jpg",
        alt: "A resin-rich Vietnamese agarwood chip held in an open hand, beside the ALUWWAH box and cotton pouch",
        brief: "A chip held in the hand for scale, with the box and pouch.",
        width: 1600,
        height: 1200,
      },
      {
        src: "/photos/vietnam-chips-3.jpg",
        alt: "A long Vietnamese agarwood chip with dense resin grain held in the hand, ALUWWAH box above",
        brief: "A long chip with dense grain, held in the hand.",
        width: 1200,
        height: 1600,
      },
      {
        src: "/photos/vietnam-chips-4.jpg",
        alt: "Vietnamese agarwood chips next to the ALUWWAH wooden box and cream cotton pouch",
        brief: "The chips with the ALUWWAH box and cotton pouch.",
        width: 1600,
        height: 1200,
      },
    ],
    facts: [
      { label: "Country of origin", value: "Vietnam" }, // owner, Oct 2026
      { label: "Botanical species", value: null },
      { label: "Net weight", value: null },
      { label: "Grade", value: null },
      { label: "Growth", value: null }, // e.g. plantation / wild — never assume
    ],
    sections: [], // the Fragrance / How to burn / Storage / Shipping panel was removed (owner, Oct 2026)
    related: [],
    seo: {
      title: "High Grade Vietnamese Agarwood Chips",
      description:
        "Genuine Vietnamese agarwood chips for burning as incense — resin-rich, warmed slowly, never lit.",
    },
  },

  "agarwood-chips-thin": {
    id: "agarwood-chips-thin",
    slug: "agarwood-chips-thin",
    name: "High Grade Vietnamese Agarwood Chips - Thin",
    originMap: "vietnam",
    cardLabel: "Thin chips",
    summary:
      "Thin, resin-rich agarwood chips, selected to be warmed slowly and enjoyed as the fragrance unfolds.",
    bismillah: true,
    description: [
      "We hereby offer our high grade, thin Vietnamese agarwood chips. You can use them as incense to perfume yourself and your surroundings.",
      "The smoke of agarwood/aloeswood incense is said to have many benefits, including physical health benefits. The difference between quality of agarwood chips can be likened to the difference in fruits when they ripen, no doubt that when a fruit ripens more, it becomes more pleasing to us and is generally better for us. Prophet Muhammad \uFDFA used it to perfume himself as mentioned in the narration we put on our homepage. We know from the following narration that our deeds are by their intention:",
      { narration: "bukhari-6689" },
      "So whomsoever uses the agarwood to follow the tradition of Prophet Muhammad \uFDFA then he will be rewarded for it beyond the benefit he already gets by using it in the first place, but whomsoever uses it only for his own satisfaction then that will be his reward. As such we must try to set our intention straight with everything we do in our lives. Cleanliness and personal hygiene are highly encouraged in Islam.",
    ],
    priceCents: 3000, // from the 10 g option (owner, Nov 2026)
    priceConfirmed: true,
    stock: null,
    variants: [
      { id: "g10", label: "10 g", grams: 10, priceCents: 3000 },
      { id: "g30", label: "30 g", grams: 30, priceCents: 7500 },
      { id: "g50", label: "50 g", grams: 50, priceCents: 11000 },
    ],
    photos: [
      {
        src: "/photos/vietnam-thin-1.jpg",
        alt: "Thin Vietnamese agarwood chips piled around the ALUWWAH wooden box with the engraved gold tree logo",
        brief: "The ALUWWAH box resting on a bed of thin chips, seen from above.",
        width: 1600,
        height: 1200,
      },
      {
        src: "/photos/vietnam-thin-2.jpg",
        alt: "A hand held in front of the ALUWWAH box with a long thin agarwood chip in the foreground",
        brief: "A long thin chip held in the hand for scale, with the ALUWWAH box behind.",
        width: 1600,
        height: 1200,
      },
      {
        src: "/photos/vietnam-thin-3.jpg",
        alt: "A long thin agarwood chip lying across the ALUWWAH box, with more thin chips around",
        brief: "A long thin chip across the box, more chips around it.",
        width: 1600,
        height: 1200,
      },
      {
        src: "/photos/vietnam-thin-4.jpg",
        alt: "A long thin agarwood chip with fine, even grain lying over the ALUWWAH box",
        brief: "A long thin chip with fine, even grain.",
        width: 1600,
        height: 1200,
      },
    ],
    facts: [
      { label: "Country of origin", value: "Vietnam" }, // owner, Oct 2026
      { label: "Botanical species", value: null },
      { label: "Net weight", value: null },
      { label: "Grade", value: null },
      { label: "Growth", value: null }, // e.g. plantation / wild — never assume
    ],
    sections: [], // the Fragrance / How to burn / Storage / Shipping panel was removed (owner, Oct 2026)
    related: [],
    seo: {
      title: "High Grade Vietnamese Agarwood Chips - Thin",
      description:
        "Genuine thin Vietnamese agarwood chips for burning as incense — resin-rich, warmed slowly, never lit.",
    },
  },

  "china-chips-large": {
    id: "china-chips-large",
    slug: "china-chips-large",
    name: "High Oil Agarwood Chips from Southern China",
    subtitle: "Large chips",
    originMap: "china",
    cardLabel: "Large chips",
    summary:
      "High oil agarwood chips, in large pieces from Southern China, selected to be warmed slowly and enjoyed as the fragrance unfolds.",
    bismillah: true,
    description: [
      "We hereby offer our high oil agarwood chips, in large pieces from Southern China. You can use them as incense to perfume yourself and your surroundings.",
      "The smoke of agarwood/aloeswood incense is said to have many benefits, including physical health benefits. The difference between quality of agarwood can be likened to the difference in fruits when they ripen, no doubt that when a fruit ripens more, it becomes more pleasing to us and is generally better for us. Prophet Muhammad \uFDFA used it to perfume himself as mentioned in the narration we put on our homepage. We know from the following narration that our deeds are by their intention:",
      { narration: "bukhari-6689" },
      "So whomsoever uses the agarwood to follow the tradition of Prophet Muhammad \uFDFA then he will be rewarded for it beyond the benefit he already gets by using it in the first place, but whomsoever uses it only for his own satisfaction then that will be his reward. As such we must try to set our intention straight with everything we do in our lives. Cleanliness and personal hygiene are highly encouraged in Islam.",
    ],
    priceCents: 2000, // from the 10 g option (owner, Nov 2026)
    priceConfirmed: true,
    stock: null,
    variants: [
      { id: "g10", label: "10 g", grams: 10, priceCents: 2000 },
      { id: "g30", label: "30 g", grams: 30, priceCents: 5000 },
      { id: "g60", label: "60 g", grams: 60, priceCents: 8500 },
      { id: "g100", label: "100 g", grams: 100, priceCents: 12000 },
    ],
    photos: [
      {
        src: "/photos/china-chips-large-1.jpg",
        alt: "Large high oil agarwood chips from Southern China, laid out beside the ALUWWAH wooden box and cotton pouch",
        brief: "Overview of the large chips with the ALUWWAH box and pouch.",
        width: 1280,
        height: 960,
      },
      {
        src: "/photos/china-chips-large-2.jpg",
        alt: "ALUWWAH wooden box with the engraved gold tree logo, surrounded by large agarwood chips",
        brief: "The engraved ALUWWAH box among the large chips.",
        width: 1600,
        height: 1200,
      },
      {
        src: "/photos/china-chips-large-3.jpg",
        alt: "A long, slender piece of agarwood held in an open hand",
        brief: "A long slender chip held in the hand for scale.",
        width: 1600,
        height: 1200,
      },
      {
        src: "/photos/china-chips-large-4.jpg",
        alt: "A large piece of dark, oil-rich agarwood with dense grain held in the hand",
        brief: "A large dark chip with dense grain, held in the hand.",
        width: 1200,
        height: 1600,
      },
      {
        src: "/photos/china-chips-large-5.jpg",
        alt: "A broad agarwood chip with resin-rich grain held in the hand",
        brief: "A broad chip with resin-rich grain, held in the hand.",
        width: 1200,
        height: 1600,
      },
    ],
    facts: [
      { label: "Country of origin", value: "Southern China" }, // owner, Nov 2026
      { label: "Botanical species", value: null },
      { label: "Net weight", value: null },
      { label: "Grade", value: null },
      { label: "Growth", value: null },
    ],
    sections: [],
    related: [],
    seo: {
      title: "High Oil Agarwood Chips from Southern China, Large chips",
      description:
        "High oil agarwood from Southern China, large chips, for burning as incense: warmed slowly, never lit.",
    },
  },

  "china-chips-medium": {
    id: "china-chips-medium",
    slug: "china-chips-medium",
    name: "High Oil Agarwood Chips from Southern China",
    subtitle: "Middle size chips",
    originMap: "china",
    cardLabel: "Middle size chips",
    summary:
      "High oil agarwood chips, in middle size pieces from Southern China, selected to be warmed slowly and enjoyed as the fragrance unfolds.",
    bismillah: true,
    description: [
      "We hereby offer our high oil agarwood chips, in middle size pieces from Southern China. You can use them as incense to perfume yourself and your surroundings.",
      "The smoke of agarwood/aloeswood incense is said to have many benefits, including physical health benefits. The difference between quality of agarwood can be likened to the difference in fruits when they ripen, no doubt that when a fruit ripens more, it becomes more pleasing to us and is generally better for us. Prophet Muhammad \uFDFA used it to perfume himself as mentioned in the narration we put on our homepage. We know from the following narration that our deeds are by their intention:",
      { narration: "bukhari-6689" },
      "So whomsoever uses the agarwood to follow the tradition of Prophet Muhammad \uFDFA then he will be rewarded for it beyond the benefit he already gets by using it in the first place, but whomsoever uses it only for his own satisfaction then that will be his reward. As such we must try to set our intention straight with everything we do in our lives. Cleanliness and personal hygiene are highly encouraged in Islam.",
    ],
    priceCents: 2000, // from the 10 g option (owner, Nov 2026)
    priceConfirmed: true,
    stock: null,
    variants: [
      { id: "g10", label: "10 g", grams: 10, priceCents: 2000 },
      { id: "g30", label: "30 g", grams: 30, priceCents: 5000 },
      { id: "g60", label: "60 g", grams: 60, priceCents: 8500 },
      { id: "g100", label: "100 g", grams: 100, priceCents: 12000 },
    ],
    photos: [
      {
        src: "/photos/china-chips-medium-pile.jpg",
        alt: "A pile of middle size high oil agarwood chips from Southern China, with the ALUWWAH wooden box in the top left corner and a cotton pouch top right",
        brief: "Overview pile of the middle size chips with the ALUWWAH box and pouch.",
        width: 1600,
        height: 1200,
      },
      {
        src: "/photos/china-chips-medium-2.jpg",
        alt: "A long middle size agarwood chip held in an open hand, with the ALUWWAH box and chips behind it",
        brief: "A long middle size chip held in the hand for scale.",
        width: 1200,
        height: 1600,
      },
      {
        src: "/photos/china-chips-medium-3.jpg",
        alt: "A flat middle size agarwood chip held in an open hand beside the ALUWWAH box with its engraved gold tree logo",
        brief: "A flat chip in the hand beside the engraved ALUWWAH box.",
        width: 1200,
        height: 1600,
      },
      {
        src: "/photos/china-chips-medium-4.jpg",
        alt: "A thin flat agarwood chip resting in an open hand, with the ALUWWAH box and pouch behind it",
        brief: "A thin flat chip in the hand with the box and pouch.",
        width: 1200,
        height: 1600,
      },
    ],
    facts: [
      { label: "Country of origin", value: "Southern China" }, // owner, Nov 2026
      { label: "Botanical species", value: null },
      { label: "Net weight", value: null },
      { label: "Grade", value: null },
      { label: "Growth", value: null },
    ],
    sections: [],
    related: [],
    seo: {
      title: "High Oil Agarwood Chips from Southern China, Middle size chips",
      description:
        "High oil agarwood from Southern China, middle size chips, for burning as incense: warmed slowly, never lit.",
    },
  },

  "china-granules": {
    id: "china-granules",
    slug: "china-granules",
    name: "High Oil Agarwood Chips from Southern China",
    subtitle: "Agarwood granules",
    originMap: "china",
    cardLabel: "Agarwood granules",
    summary:
      "High oil agarwood granules from Southern China, selected to be warmed slowly and enjoyed as the fragrance unfolds.",
    bismillah: true,
    description: [
      "We hereby offer our high oil agarwood granules from Southern China. You can use them as incense to perfume yourself and your surroundings.",
      "The smoke of agarwood/aloeswood incense is said to have many benefits, including physical health benefits. The difference between quality of agarwood can be likened to the difference in fruits when they ripen, no doubt that when a fruit ripens more, it becomes more pleasing to us and is generally better for us. Prophet Muhammad \uFDFA used it to perfume himself as mentioned in the narration we put on our homepage. We know from the following narration that our deeds are by their intention:",
      { narration: "bukhari-6689" },
      "So whomsoever uses the agarwood to follow the tradition of Prophet Muhammad \uFDFA then he will be rewarded for it beyond the benefit he already gets by using it in the first place, but whomsoever uses it only for his own satisfaction then that will be his reward. As such we must try to set our intention straight with everything we do in our lives. Cleanliness and personal hygiene are highly encouraged in Islam.",
    ],
    priceCents: 2000, // from the 10 g option (owner, Nov 2026)
    priceConfirmed: true,
    stock: null,
    variants: [
      { id: "g10", label: "10 g", grams: 10, priceCents: 2000 },
      { id: "g30", label: "30 g", grams: 30, priceCents: 5000 },
      { id: "g60", label: "60 g", grams: 60, priceCents: 8500 },
      { id: "g100", label: "100 g", grams: 100, priceCents: 12000 },
    ],
    photos: [
      {
        src: "/photos/china-granules-hd-1.jpg",
        alt: "High oil agarwood granules from Southern China scattered around the ALUWWAH wooden box with its engraved gold tree logo",
        brief: "Granules around the engraved ALUWWAH box.",
        width: 1200,
        height: 1600,
        heroRatio: 4 / 3,
        focus: "50% 52%",
      },
      {
        src: "/photos/china-granules-hd-2.jpg",
        alt: "A thin agarwood granule held between the fingers, with the ALUWWAH box, cotton pouch and granules behind it",
        brief: "A single thin granule held in the hand for scale.",
        width: 1200,
        height: 1600,
      },
      {
        src: "/photos/china-granules-hd-3.jpg",
        alt: "A heap of high oil agarwood granules beside the ALUWWAH wooden box and cotton pouch",
        brief: "Overview heap of granules with the ALUWWAH box and pouch.",
        width: 1200,
        height: 1600,
      },
    ],
    facts: [
      { label: "Country of origin", value: "Southern China" }, // owner, Nov 2026
      { label: "Botanical species", value: null },
      { label: "Net weight", value: null },
      { label: "Grade", value: null },
      { label: "Growth", value: null },
    ],
    sections: [],
    related: [],
    seo: {
      title: "High Oil Agarwood Chips from Southern China, Agarwood granules",
      description:
        "High oil agarwood from Southern China, agarwood granules, for burning as incense: warmed slowly, never lit.",
    },
  },

  "the-complete-ritual": {
    id: "the-complete-ritual",
    slug: "the-complete-ritual",
    name: "Complete Agarwood Set",
    subtitle: "Mixed true agarwood with all you need to use it",
    cardLabel: "Mixed true agarwood with all you need to use it",
    summary: "Mixed true agarwood, with all you need to use it — presented together.",
    bismillah: true,
    description: [
      "We hereby present our agarwood set, consisting of all varieties of agarwood in our current assortment: high oil agarwood from Southern China in 3 forms: large chips, middle size chips, granules and high oil Vietnamese agarwood chips in 2 forms: regular chips and thin chips. Of each variety from Southern China we include 10 grams, and of each Vietnamese variety we include 10 grams, totalling to 50 grams of true agarwood, which should last a long time, as you need very little agarwood each session to perfume yourself or your surroundings. Along with the agarwood you will get a standard and simple incense burner, incense tongs, 3x10 tablets of incense coal, 3x heat resistant pads, 30 grams of our pure Camphor.",
    ],
    priceCents: 13000, // owner, Nov 2026
    priceConfirmed: true,
    stock: null,
    variants: [],
    setContents: [
      {
        heading: "True agarwood \u00B7 50 g in total",
        items: [
          { label: "Southern China \u00B7 large chips", amount: "10 g" },
          { label: "Southern China \u00B7 middle size chips", amount: "10 g" },
          { label: "Southern China \u00B7 granules", amount: "10 g" },
          { label: "Vietnam \u00B7 regular chips", amount: "10 g" },
          { label: "Vietnam \u00B7 thin chips", amount: "10 g" },
        ],
      },
      {
        heading: "Along with the agarwood",
        items: [
          { label: "Standard, simple incense burner", amount: "1\u00D7" },
          { label: "Incense tongs", amount: "1\u00D7" },
          { label: "Incense coal tablets", amount: "3 \u00D7 10" },
          { label: "Heat resistant pads", amount: "3\u00D7" },
          { label: "Pure Camphor", amount: "30 g" },
        ],
      },
    ],
    photos: [
      { src: "/photos/set-1.jpg", alt: "Everything in the set laid out: incense burner, tongs, charcoal, canvas pouch, engraved box and agarwood pieces", brief: "Everything laid out together.", width: 1600, height: 1200 },
      { src: "/photos/set-2.jpg", alt: "The incense burner with tongs, charcoal, canvas pouch, engraved box and agarwood pieces laid out on white", brief: "The set, laid out.", width: 1600, height: 1200 },
      { src: "/photos/set-3.jpg", alt: "Close-up of agarwood pieces on a white surface with the incense burner and charcoal at the edge", brief: "The agarwood up close.", width: 1600, height: 1200 },
      { src: "/photos/set-4.jpg", alt: "Close-up of agarwood chips beside the canvas pouch", brief: "Agarwood chips and pouch.", width: 1600, height: 1200 },
      { src: "/photos/set-5.jpg", alt: "The ALUWWAH gift box opened from above: incense burner, charcoal and the engraved wooden box on green paper, with the canvas pouch above", brief: "The complete set in its gift box.", width: 1200, height: 1600 },
      { src: "/photos/set-6.jpg", alt: "The opened ALUWWAH gift box with the incense burner, charcoal, a piece of camphor on the engraved box and the canvas pouch beside it", brief: "Burner, charcoal, camphor and box.", width: 1600, height: 1200 },
      { src: "/photos/set-7.jpg", alt: "The ALUWWAH gift box with incense burner, charcoal and engraved box, with the pouch and a piece of agarwood beside it", brief: "The set with its pouch.", width: 1600, height: 1200 },
    ],
    facts: [],
    sections: [],
    related: [],
    seo: {
      title: "Complete Agarwood Set",
      description: "Mixed true agarwood (50 g) with incense burner, tongs, coal, heat resistant pads and pure camphor.",
    },
  },

  "pure-camphor": {
    id: "pure-camphor",
    slug: "pure-camphor",
    href: "/camphor",
    name: "Pure Camphor",
    cardLabel: "For mixing with agarwood",
    summary: "Pure camphor, to be mixed with agarwood in the tradition of Prophet Muhammad \uFDFA.",
    bismillah: true,
    description: [
      "We hereby offer our pure camphor, made by distilling the bark and wood of the Camphor tree (Cinnamomum Camphora). It offers a strong and cooling fragrance.",
      "When burning our camphor as incense you can use it by itself, or you can mix it with agarwood, as is found in the tradition of Prophet Muhammad \uFDFA. Either way you would need but a little, as it is very strong.",
      "Leaving the camphor exposed in any place causes it to perfume its surroundings, but it also evaporates quickly, because it undergoes sublimation, which means that it transfers immediately from a solid state to a gas state. This is caused by the outward vapor pressure of the camphor, which is stronger than the air resistance it undergoes, causing it to \u2018escape\u2019 into the air.",
      "Knowing and understanding these scientific processes should not in any way decrease us in our faith; rather it should make us contemplate more about our existence and increase us in our love for the One who created our complex reality.",
    ],
    priceCents: 700, // from the 30 g option (owner, Nov 2026)
    priceConfirmed: true,
    stock: null,
    variants: [
      { id: "g30", label: "30 g", grams: 30, priceCents: 700 },
      { id: "g50", label: "50 g", grams: 50, priceCents: 1000 },
      { id: "g100", label: "100 g", grams: 100, priceCents: 1750 },
    ],
    photos: [
      {
        src: "/photos/camphor-1.jpg",
        alt: "Large white pieces of pure camphor lying on the ALUWWAH wooden box with its engraved gold tree logo",
        brief: "Pieces of pure camphor on the engraved ALUWWAH box.",
        width: 1200,
        height: 1600,
        focus: "50% 42%",
      },
      {
        src: "/photos/camphor-2.jpg",
        alt: "A large piece of pure camphor held in an open hand, with the ALUWWAH box and more camphor behind it",
        brief: "A piece of camphor held in the hand for scale.",
        width: 1200,
        height: 1600,
        focus: "50% 48%",
      },
    ],
    facts: [
      { label: "Net weight", value: null },
      { label: "Origin", value: null },
    ],
    sections: [],
    related: [],
    seo: {
      title: "Pure Camphor",
      description:
        "Pure camphor to mix with agarwood, with the narrations of Prophet Muhammad \uFDFA and the verse of the Qur\u2019an that mention it.",
    },
  },
};

export const productList = Object.values(products);

/** Where a product's page lives. */
export function productHref(product: Pick<Product, "slug" | "href">): string {
  return product.href ?? `/shop/${product.slug}`;
}

export function getProduct(id: string): Product | undefined {
  return (products as Record<string, Product>)[id];
}

export const brandFacts = {
  /** Fill in only with documentation in hand. `null` = nothing is claimed. */
  provenance: {
    citesDocumentation: null as string | null,
    certifications: null as string[] | null,
    sourcingStatement: null as string | null,
  },
};

export type Variant = Product["variants"][number];

/** The chosen weight option of a product, if it has options and the id is one of them. */
export function getVariant(product: Product, variantId?: string | null): Variant | undefined {
  return variantId ? product.variants.find((v) => v.id === variantId) : undefined;
}

/** What one unit costs: the chosen option's price, or the product's own price. */
export function unitPriceCents(product: Product, variantId?: string | null): number {
  return getVariant(product, variantId)?.priceCents ?? product.priceCents;
}

/** True when the shown price is final (not the "preview price" placeholder). */
export const priceIsFinal = (product: Product) => pricesConfirmed || product.priceConfirmed === true;

/** Name as written on order lines and e-mails, e.g. "High Oil Agarwood Chips from Southern China — Large chips — 30 g". */
export function lineName(product: Product, variantId?: string | null): string {
  // A short subtitle ("Large chips") is part of the name; a long tagline is not.
  const sub = product.subtitle && product.subtitle.length <= 24 ? product.subtitle : undefined;
  return [product.name, sub, getVariant(product, variantId)?.label].filter(Boolean).join(" — ");
}
