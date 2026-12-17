import type { Metadata } from "next";
import Link from "next/link";
import { getCollections, getVisibleProducts } from "@/lib/catalog";
import { ProductCard } from "@/components/product/ProductCard";
import { ComingSoonCard } from "@/components/product/ComingSoonCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { isLive } from "@/config/site";
import { cn } from "@/lib/cn";

export const metadata: Metadata = { title: "Shop", description: "Shop NEOMOOD collectible squishies." };

export default async function ShopPage({ searchParams }: { searchParams: Promise<{ collection?: string }> }) {
  const { collection } = await searchParams;
  const collections = getCollections();
  const all = getVisibleProducts();
  const active = collections.find((c) => c.id === collection);
  const products = active ? all.filter((p) => p.collection === active.id) : all;

  return (
    <>
      <PageHeader
        kicker={isLive() ? "Now available" : "Preview · purchases open at launch"}
        title={active ? active.name : <>Shop all <span className="text-electric">squishies</span></>}
        intro={active?.description}
      />
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        {collections.length > 1 && (
          <nav aria-label="Collections" className="mb-8">
            <ul className="flex flex-wrap gap-2">
              {[{ id: "", name: "All" }, ...collections].map((c) => {
                const on = (c.id || undefined) === active?.id;
                return (
                  <li key={c.id}>
                    <Link
                      href={c.id ? `/shop?collection=${c.id}` : "/shop"}
                      aria-current={on ? "page" : undefined}
                      className={cn("block rounded-full border-2 border-midnight px-4 py-2 font-display text-xs font-bold uppercase", on ? "bg-midnight text-neon" : "bg-white hover:bg-neon")}
                    >
                      {c.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        )}
        <p className="mb-6 text-sm font-semibold text-midnight/70">{products.length} {products.length === 1 ? "product" : "products"}</p>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((p, i) => (
            <li key={p.slug}>
              <ProductCard product={p} index={i} priority={i < 4} />
            </li>
          ))}
          {products.length < 4 && (
            <li><ComingSoonCard /></li>
          )}
        </ul>
      </div>
    </>
  );
}
