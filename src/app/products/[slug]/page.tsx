import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { getCollection, getProduct, getVisibleProducts, availability } from "@/lib/catalog";
import { ProductView } from "@/components/product/ProductView";
import { ProductCard } from "@/components/product/ProductCard";
import { SITE } from "@/config/site";

export function generateStaticParams() {
  return getVisibleProducts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return {
    title: product.name,
    description: `${product.tagline} ${product.description[0]}`,
    openGraph: { images: [product.variants[0].images[0]] },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  const collection = getCollection(product.collection);
  const more = getVisibleProducts().filter((p) => p.slug !== product.slug).slice(0, 4);

  const a = availability(product);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description.join(" "),
    image: product.variants.map((v) => v.images[0]),
    brand: { "@type": "Brand", name: SITE.name },
    offers: product.variants.map((v) => ({
      "@type": "Offer",
      name: v.name,
      price: ((v.price ?? product.price) / 100).toFixed(2),
      priceCurrency: SITE.currency.toUpperCase(),
      availability:
        a === "prelaunch" || a === "upcoming"
          ? "https://schema.org/PreOrder"
          : v.stock > 0
            ? "https://schema.org/InStock"
            : "https://schema.org/SoldOut",
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <nav aria-label="Breadcrumb" className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
        <Link href="/shop" className="inline-flex items-center gap-1 font-display text-xs font-bold uppercase hover:text-electric">
          <ChevronLeft className="size-4" strokeWidth={3} /> Back to shop
        </Link>
      </nav>
      <ProductView product={product} collectionName={collection?.name} />
      {more.length > 0 && (
        <section aria-labelledby="more-title" className="border-t-2 border-midnight bg-white">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <h2 id="more-title" className="font-display-tight mb-8 text-4xl font-black uppercase">More of the gang</h2>
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {more.map((p, i) => (
                <li key={p.slug}><ProductCard product={p} index={i} /></li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
