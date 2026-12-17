import type { MetadataRoute } from "next";
import { getVisibleProducts } from "@/lib/catalog";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");
  const pages = ["", "/shop", "/about", "/faq", "/policies/shipping", "/policies/returns", "/policies/privacy", "/policies/terms"];
  return [
    ...pages.map((p) => ({ url: `${base}${p}` })),
    ...getVisibleProducts().map((p) => ({ url: `${base}/products/${p.slug}` })),
  ];
}
