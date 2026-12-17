/** Prices are always stored in the smallest currency unit (cents). 1400 = $14.00 */
export type Cents = number;

export type ProductStatus =
  /** Purchasable when the store is live */
  | "active"
  /** Visible with a "coming soon" label, never purchasable */
  | "upcoming"
  /** Hidden from the site */
  | "draft";

export interface ProductVariant {
  /** Stable id, used in carts and Stripe metadata. Never change after launch. */
  id: string;
  /** Shown to customers, e.g. "Electric Purple" */
  name: string;
  /** Colour for the swatch button */
  swatch: string;
  /** Units available to sell. 0 = sold out. */
  stock: number;
  /** Optional: overrides the product price for this variant */
  price?: Cents;
  /** Images for this variant (first one is the main image). Paths under /public. */
  images: string[];
}

export interface ProductDetail {
  label: string;
  value: string;
}

export interface Product {
  /** URL segment: /products/<slug> */
  slug: string;
  name: string;
  /** Collection id from src/data/collections.ts */
  collection: string;
  /** One short line shown on cards */
  tagline: string;
  /** Paragraphs shown on the product page */
  description: string[];
  price: Cents;
  /** Optional strike-through price */
  compareAtPrice?: Cents;
  status: ProductStatus;
  /** Show on the homepage "Featured" row */
  featured?: boolean;
  /** Small sticker text on cards, e.g. "DROP 01" */
  badge?: string;
  /** Card background: one of the brand tones (visible around cut-out images) */
  tone: "purple" | "lime" | "black" | "white";
  /**
   * "photo"  (default): full-bleed photography with its own background.
   * "cutout": transparent PNG/SVG shown floating on the tone colour, with a squish effect.
   */
  imageStyle?: "photo" | "cutout";
  /** Only rendered when provided — add real specs (size, material, age grade) here */
  details?: ProductDetail[];
  /** At least one variant is required. Products without colours use a single "Default" variant. */
  variants: ProductVariant[];
}

export interface Collection {
  id: string;
  name: string;
  description: string;
}

export interface CartLine {
  productSlug: string;
  variantId: string;
  quantity: number;
}

export interface AppliedDiscount {
  code: string;
  kind: "percent" | "fixed";
  /** percent: 1–100. fixed: cents */
  value: number;
  /** Minimum subtotal (cents) before the code applies */
  minSubtotal?: Cents;
  label: string;
}
