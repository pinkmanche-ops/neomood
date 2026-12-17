import type { Product } from "@/lib/types";

/**
 * ─────────────────────────────────────────────────────────────
 *  PRODUCT CATALOG
 * ─────────────────────────────────────────────────────────────
 *  • Prices are in cents: 1400 = $14.00
 *  • stock = units you can sell. The site shows "Only N left" at ≤ LOW_STOCK_THRESHOLD
 *    and "Sold out" at 0. Checkout re-checks stock on the server.
 *  • Images live in /public/products/<slug>/. First image = main image,
 *    second image = shown when hovering the product card.
 *  • status "draft" hides a product. The four illustrated characters below are
 *    PLACEHOLDER products (invented names + art) kept as templates — switch one to
 *    "active" or "upcoming" only once it's a real product with real photos.
 *  • Add `details` only with facts you've confirmed (size, material, age grade…).
 *
 *  To add a product: copy one block below, give it a new slug + variant ids.
 *  IMPORTANT: all prices, stock numbers and copy below are placeholders.
 */

export const LOW_STOCK_THRESHOLD = 5;

const img = (slug: string, variant: string, count = 3) =>
  Array.from({ length: count }, (_, i) => `/products/${slug}/${variant}-${i + 1}.svg`);

export const PRODUCTS: Product[] = [
  {
    slug: "side-eye-dumpling",
    name: "Side-Eye Dumpling",
    collection: "dumpling-gang",
    tagline: "Soft. Squishy. Judging you.",
    description: [
      "The first member of the Dumpling Gang. Pleated on top, rosy-cheeked, and always giving someone the side-eye.",
      "Squeeze it when your mood needs a reset. It won't say anything. It'll just look at you like that.",
    ],
    price: 599,
    status: "active",
    featured: true,
    badge: "DROP 01",
    tone: "white",
    imageStyle: "photo",
    // details: [{ label: "Size", value: "…" }, { label: "Age", value: "…" }],
    variants: [
      {
        id: "classic",
        name: "Classic",
        swatch: "#F6E9D6",
        stock: 50,
        images: [
          "/products/side-eye-dumpling/classic-1.webp",
          "/products/side-eye-dumpling/classic-2.webp",
        ],
      },
    ],
  },

  // ─── THE BAO CREW (from the steamer-basket photo; names/copy/stock are editable) ───
  {
    slug: "petty-pink",
    name: "Petty Pink",
    collection: "dumpling-gang",
    tagline: "Remembers everything. Forgives nothing.",
    description: [
      "Pink, pleated and permanently unimpressed. Petty Pink has a side-eye for every situation and a smirk for every comeback.",
      "Squeeze it when someone leaves you on read. It gets it.",
    ],
    price: 599,
    status: "active",
    featured: true,
    badge: "DROP 01",
    tone: "white",
    imageStyle: "photo",
    variants: [
      {
        id: "classic",
        name: "Classic",
        swatch: "#F7B9D7",
        stock: 30, // ← set to 0 to show SOLD OUT everywhere
        images: ["/products/petty-pink/main-1.webp", "/products/bao-gang/group.webp"],
      },
    ],
  },
  {
    slug: "cheeky-peach",
    name: "Cheeky Peach",
    collection: "dumpling-gang",
    tagline: "Wink. Tongue out. Zero regrets.",
    description: [
      "The class clown of the Dumpling Gang. Cheeky Peach winks at everyone and sticks its tongue out at the rest.",
      "Squeeze it when you need a little chaos in your day.",
    ],
    price: 599,
    status: "active",
    featured: true,
    badge: "DROP 01",
    tone: "white",
    imageStyle: "photo",
    variants: [
      {
        id: "classic",
        name: "Classic",
        swatch: "#F8C9C4",
        stock: 30, // ← set to 0 to show SOLD OUT everywhere
        images: ["/products/cheeky-peach/main-1.webp", "/products/bao-gang/group.webp"],
      },
    ],
  },
  {
    slug: "spicy-red",
    name: "Spicy Red",
    collection: "dumpling-gang",
    tagline: "Small bun. Big temper.",
    description: [
      "Spicy Red runs hot. Brows down, teeth clenched, ready to argue about absolutely anything.",
      "Squeeze it when you're fuming. It's fuming with you.",
    ],
    price: 599,
    status: "active",
    featured: true,
    badge: "DROP 01",
    tone: "white",
    imageStyle: "photo",
    variants: [
      {
        id: "classic",
        name: "Classic",
        swatch: "#E0412C",
        stock: 30, // ← set to 0 to show SOLD OUT everywhere
        images: ["/products/spicy-red/main-1.webp", "/products/bao-gang/group.webp"],
      },
    ],
  },
  {
    slug: "blue-mood",
    name: "Blue Mood",
    collection: "dumpling-gang",
    tagline: "Do not disturb. Ever.",
    description: [
      "Blue Mood is asleep. Blue Mood was asleep yesterday. Blue Mood will be asleep tomorrow. Unbothered is a lifestyle.",
      "Squeeze it slowly. Don't wake it up.",
    ],
    price: 599,
    status: "active",
    featured: true,
    badge: "DROP 01",
    tone: "white",
    imageStyle: "photo",
    variants: [
      {
        id: "classic",
        name: "Classic",
        swatch: "#2F6FE0",
        stock: 30, // ← set to 0 to show SOLD OUT everywhere
        images: ["/products/blue-mood/main-1.webp", "/products/bao-gang/group.webp"],
      },
    ],
  },
  {
    slug: "shook-bun",
    name: "Shook Bun",
    collection: "dumpling-gang",
    tagline: "Did you see that?!",
    description: [
      "Wide eyes, tiny mouth, one nervous sweat drop. Shook Bun is shocked by everything and has no idea how to act normal.",
      "Squeeze it when the group chat gets wild.",
    ],
    price: 599,
    status: "active",
    featured: true,
    badge: "DROP 01",
    tone: "white",
    imageStyle: "photo",
    variants: [
      {
        id: "classic",
        name: "Classic",
        swatch: "#F4F1EE",
        stock: 30, // ← set to 0 to show SOLD OUT everywhere
        images: ["/products/shook-bun/main-1.webp", "/products/bao-gang/group.webp"],
      },
    ],
  },
  {
    slug: "golden-flex",
    name: "Golden Flex",
    collection: "dumpling-gang",
    tagline: "Born shiny. Stays shiny.",
    description: [
      "Covered head to toe in gold glitter and very aware of it. Golden Flex has stars in its eyes and a grin that says it knows it's the best.",
      "Squeeze it when you need a confidence boost. It has plenty to share.",
    ],
    price: 599,
    status: "active",
    featured: true,
    badge: "DROP 01",
    tone: "white",
    imageStyle: "photo",
    variants: [
      {
        id: "classic",
        name: "Classic",
        swatch: "#D9B23A",
        stock: 30, // ← set to 0 to show SOLD OUT everywhere
        images: ["/products/golden-flex/main-1.webp", "/products/bao-gang/group.webp"],
      },
    ],
  },

  // ─── PLACEHOLDER TEMPLATES (hidden) ─────────────────────────────
  {
    slug: "bao-bandit",
    name: "Bao Bandit",
    collection: "dumpling-gang",
    tagline: "Steals snacks. Steals hearts.",
    description: [
      "The ringleader of the Dumpling Gang. Bao Bandit wears the mask, plans the heists, and has never once given back a stolen fortune cookie.",
      "Squeeze it when your mood needs a reset. It doesn't mind. It's probably plotting something anyway.",
    ],
    price: 1400,
    status: "draft",
    imageStyle: "cutout",
    badge: "DROP 01",
    tone: "purple",
    // details: [{ label: "Size", value: "approx. 10 cm" }, { label: "Age", value: "3+" }],
    variants: [
      { id: "classic", name: "Classic Bun", swatch: "#FFF1D6", stock: 40, images: img("bao-bandit", "classic") },
      { id: "electric", name: "Electric Purple", swatch: "#7B2CFF", stock: 25, images: img("bao-bandit", "electric") },
      { id: "neon", name: "Neon Lime", swatch: "#C1FF00", stock: 3, images: img("bao-bandit", "neon") },
    ],
  },
  {
    slug: "gyoza-goblin",
    name: "Gyoza Goblin",
    collection: "dumpling-gang",
    tagline: "Crispy edges. Crispier attitude.",
    description: [
      "Gyoza Goblin sleeps in the pan and wakes up grumpy. Twelve pleats, one smirk, and absolutely no plans to apologise.",
      "Collect it, squish it, set it on your desk to judge your homework.",
    ],
    price: 1200,
    status: "draft",
    imageStyle: "cutout",
    badge: "DROP 01",
    tone: "lime",
    variants: [
      { id: "classic", name: "Golden Fried", swatch: "#F7D58B", stock: 30, images: img("gyoza-goblin", "classic") },
      { id: "electric", name: "Electric Purple", swatch: "#7B2CFF", stock: 0, images: img("gyoza-goblin", "electric") },
    ],
  },
  {
    slug: "xiao-long-boo",
    name: "Xiao Long Boo",
    collection: "dumpling-gang",
    tagline: "Full of soup. Full of drama.",
    description: [
      "Xiao Long Boo jumps out of the steamer to scare everybody, then cries if you don't laugh. Classic.",
      "Topknot twist on the top, chaos on the inside.",
    ],
    price: 1600,
    status: "draft",
    imageStyle: "cutout",
    badge: "DROP 01",
    tone: "black",
    variants: [
      { id: "classic", name: "Steamed White", swatch: "#FFFFFF", stock: 20, images: img("xiao-long-boo", "classic") },
      { id: "neon", name: "Neon Lime", swatch: "#C1FF00", stock: 12, images: img("xiao-long-boo", "neon") },
    ],
  },
  {
    slug: "shumai-shorty",
    name: "Shumai Shorty",
    collection: "dumpling-gang",
    tagline: "Small. Open-top. Unbothered.",
    description: [
      "The smallest of the gang and the loudest. Shumai Shorty wears its filling like a crown and expects you to bow.",
      "Pocket-sized trouble for your collection shelf.",
    ],
    price: 1000,
    status: "draft",
    imageStyle: "cutout",
    badge: "DROP 01",
    tone: "white",
    variants: [
      { id: "electric", name: "Electric Purple", swatch: "#7B2CFF", stock: 18, images: img("shumai-shorty", "electric") },
      { id: "neon", name: "Neon Lime", swatch: "#C1FF00", stock: 18, images: img("shumai-shorty", "neon") },
    ],
  },
];
