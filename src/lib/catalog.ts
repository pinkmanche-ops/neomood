import { PRODUCTS, LOW_STOCK_THRESHOLD } from "@/data/products";
import { COLLECTIONS } from "@/data/collections";
import { isLive } from "@/config/site";
import type { Product, ProductVariant } from "@/lib/types";

export { LOW_STOCK_THRESHOLD };

export const getVisibleProducts = () => PRODUCTS.filter((p) => p.status !== "draft");
export const getFeaturedProducts = () => getVisibleProducts().filter((p) => p.featured);
export const getProduct = (slug: string) => getVisibleProducts().find((p) => p.slug === slug);
export const getCollection = (id: string) => COLLECTIONS.find((c) => c.id === id);
export const getCollections = () =>
  COLLECTIONS.filter((c) => getVisibleProducts().some((p) => p.collection === c.id));

export const getVariant = (product: Product, variantId: string) =>
  product.variants.find((v) => v.id === variantId);

export const variantPrice = (product: Product, variant?: ProductVariant) =>
  variant?.price ?? product.price;

export const totalStock = (product: Product) =>
  product.variants.reduce((sum, v) => sum + Math.max(0, v.stock), 0);

export type Availability = "prelaunch" | "upcoming" | "sold-out" | "low" | "in-stock";

export function availability(product: Product, variant?: ProductVariant): Availability {
  if (product.status === "upcoming") return "upcoming";
  if (!isLive()) return "prelaunch";
  const stock = variant ? variant.stock : totalStock(product);
  if (stock <= 0) return "sold-out";
  if (stock <= LOW_STOCK_THRESHOLD) return "low";
  return "in-stock";
}

export const canPurchase = (product: Product, variant?: ProductVariant) => {
  const a = availability(product, variant);
  return a === "in-stock" || a === "low";
};

/** Resolve a cart line against the catalog. Returns null if it no longer exists. */
export function resolveLine(productSlug: string, variantId: string) {
  const product = getProduct(productSlug);
  if (!product) return null;
  const variant = getVariant(product, variantId);
  if (!variant) return null;
  return { product, variant, unitPrice: variantPrice(product, variant) };
}
