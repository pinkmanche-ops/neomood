import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getFeaturedProducts } from "@/lib/catalog";
import { formatMoney } from "@/lib/money";
import { isLive } from "@/config/site";
import { ProductCard } from "@/components/product/ProductCard";
import { ComingSoonCard } from "@/components/product/ComingSoonCard";
import { AvailabilityBadge } from "@/components/product/AvailabilityBadge";
import { LinkButton } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export function FeaturedProducts() {
  const products = getFeaturedProducts();
  if (!products.length) return null;
  const single = products.length === 1;

  return (
    <section aria-labelledby="featured-title" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-display text-xs font-black uppercase tracking-widest text-electric">Drop 01</p>
          <h2 id="featured-title" className="font-display-tight mt-2 text-5xl font-black uppercase sm:text-6xl">
            {single ? (
              <>Meet the <span className="text-electric">first one</span></>
            ) : (
              <>Meet the <span className="whitespace-nowrap">gang</span></>
            )}
          </h2>
        </div>
        <Link href="/shop" className="group inline-flex items-center gap-2 font-display text-sm font-black uppercase underline-offset-4 hover:underline">
          View all <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" strokeWidth={3} />
        </Link>
      </div>

      {single ? (
        <Spotlight product={products[0]} />
      ) : (
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p, i) => (
            <Reveal as="li" key={p.slug} delay={i * 0.06}>
              <ProductCard product={p} index={i} />
            </Reveal>
          ))}
          {products.length < 4 && (
            <Reveal as="li" delay={products.length * 0.06}>
              <ComingSoonCard />
            </Reveal>
          )}
        </ul>
      )}
    </section>
  );
}

function Spotlight({ product }: { product: ReturnType<typeof getFeaturedProducts>[number] }) {
  const live = isLive();
  return (
    <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
      <Reveal className="mx-auto w-full max-w-md lg:max-w-none">
        <ProductCard product={product} />
      </Reveal>
      <Reveal delay={0.1} className="space-y-6">
        <AvailabilityBadge product={product} />
        <h3 className="font-display-tight text-5xl font-black uppercase sm:text-7xl">{product.name}</h3>
        <p className="font-display text-xl font-bold text-electric">{product.tagline}</p>
        <p className="max-w-lg text-lg text-midnight/85">{product.description[0]}</p>
        <p className="font-display text-3xl font-black">{formatMoney(product.price)}</p>
        <div className="flex flex-wrap gap-3">
          <LinkButton href={`/products/${product.slug}`} variant="electric" size="lg">
            {live ? "Shop now" : "See the details"} <ArrowRight className="size-5" strokeWidth={3} />
          </LinkButton>
          {!live && (
            <LinkButton href="#early-access" variant="light" size="lg">Get early access</LinkButton>
          )}
        </div>
        <p className="border-t-2 border-dashed border-midnight/30 pt-5 font-display text-xs font-black uppercase tracking-widest text-midnight/70">
          More of the gang on the way ✦
        </p>
      </Reveal>
    </div>
  );
}
