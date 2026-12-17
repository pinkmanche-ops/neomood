/**
 * ─────────────────────────────────────────────────────────────
 *  NEOMOOD SITE CONFIG — the main file to edit.
 * ─────────────────────────────────────────────────────────────
 */

export type StoreMode = "prelaunch" | "live";

export const SITE = {
  name: "NEOMOOD",
  tagline: "Squeeze Your Mood.",
  description:
    "NEOMOOD makes collectible squishy toys. First up: the Dumpling Gang.",

  /**
   * "prelaunch": products show as upcoming, purchases are disabled (also enforced
   *              on the server), visitors can join the early-access list.
   * "live":      cart and Stripe checkout are enabled.
   * The env var NEXT_PUBLIC_STORE_MODE overrides this value without a code change.
   */
  storeMode: "live" as StoreMode,

  /** Upcoming drop — drives the countdown and the announcement bar. */
  drop: {
    name: "Drop 01: The Dumpling Gang",
    /** ISO date with timezone offset. Example: 9pm New York time on 21 Dec 2026 */
    launchDate: "2026-12-21T21:00:00-05:00",
    /** Timezone used when displaying the launch time (IANA name) */
    timeZone: "America/New_York",
  },

  /** Top-bar messages while the store is LIVE. Keep them short. */
  liveAnnouncements: [
    "Drop 01: The Dumpling Gang is live",
    "Free shipping on orders $40+",
    "Squeeze Your Mood.",
  ],

  /** Top-bar messages during PRE-LAUNCH. Keep them short. */
  announcements: [
    "Drop 01: The Dumpling Gang is on the way",
    "Early access list gets first dibs",
    "Squeeze Your Mood.",
  ],

  currency: "usd",
  locale: "en-US",

  /**
   * Shipping & returns — PLACEHOLDER VALUES. Set your real rates and policy
   * before going live. These feed the product page, cart and Stripe Checkout.
   */
  shipping: {
    /** Flat rate in cents */
    flatRate: 499,
    /** Orders at or above this subtotal (after discounts) ship free. null = never */
    freeShippingThreshold: 4000 as number | null,
    /** ISO country codes Stripe Checkout will accept addresses from */
    allowedCountries: ["US", "CA"] as const,
    processingTime: "Orders ship within 2–4 business days.",
    deliveryEstimate: { minDays: 3, maxDays: 7 },
  },
  returns: {
    summary:
      "Unopened items can be returned within 30 days of delivery. Damaged on arrival? Email us with a photo and we'll sort it out.",
  },

  /** Social links. Remove a line to hide that icon. */
  social: {
    instagram: "https://instagram.com/",
    tiktok: "https://tiktok.com/",
    youtube: "https://youtube.com/",
  } as Partial<Record<"instagram" | "tiktok" | "youtube" | "x", string>>,

  contactEmail: "hello@example.com",

  /**
   * Your logo. Put the file in /public/brand/ and set src, e.g. "/brand/logo.svg".
   * width/height = the file's natural size (used for aspect ratio).
   * While src is empty, a typeset NEOMOOD wordmark is shown instead.
   */
  logo: { src: "/brand/logo.webp" as string, width: 900, height: 449, srcOnDark: "" as string },
} as const;

export function getStoreMode(): StoreMode {
  const env = process.env.NEXT_PUBLIC_STORE_MODE;
  if (env === "live" || env === "prelaunch") return env;
  return SITE.storeMode;
}

export const isLive = () => getStoreMode() === "live";
