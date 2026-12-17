import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "@/components/ui/PageHeader";
import { LinkButton } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SocialLinks } from "@/components/brand/SocialLinks";

export const metadata: Metadata = { title: "About" };

// Placeholder copy — replace with your own story. Keep it true.
const VALUES = [
  { title: "Characters first", body: "Every squishy gets a name, a face and a personality before it gets a price tag." },
  { title: "Made to collect", body: "Collections, drops and colourways designed to sit together on a shelf." },
  { title: "A little mischievous", body: "Cute is fine. Cute with attitude is better." },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader kicker="About" title={<>Squeeze <span className="text-electric">your mood.</span></>} />
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8">
        <Reveal className="space-y-5 text-lg leading-relaxed text-midnight/85">
          <p className="font-display text-2xl font-black leading-tight text-midnight">
            NEOMOOD is a squishy toy brand for kids, teens and collectors who like their toys with a bit of personality.
          </p>
          <p>
            We design characters first: what they look like, what they&apos;d say, what trouble they&apos;d get into. Then we turn them
            into squishies you can squeeze, collect and trade.
          </p>
          <p>First up is the Dumpling Gang. More collections are on the way.</p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <LinkButton href="/shop" variant="electric">Meet the gang</LinkButton>
            <SocialLinks tone="light" />
          </div>
        </Reveal>
        <Reveal delay={0.1} className="relative aspect-square overflow-hidden rounded-[32px] border-2 border-midnight shadow-hard-lg">
          <Image src="/products/side-eye-dumpling/classic-1.webp" alt="NEOMOOD dumpling squishy on a purple stand next to its NEOMOOD pouch" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
        </Reveal>
      </section>
      <section className="on-dark bg-midnight text-white">
        <ul className="mx-auto grid max-w-7xl gap-6 px-4 py-16 sm:px-6 md:grid-cols-3 lg:px-8">
          {VALUES.map((v, i) => (
            <Reveal as="li" key={v.title} delay={i * 0.08} className="rounded-[28px] border-2 border-white/20 p-6">
              <p className="font-display text-4xl font-black text-neon">0{i + 1}</p>
              <h2 className="mt-3 font-display text-xl font-black uppercase">{v.title}</h2>
              <p className="mt-2 text-white/80">{v.body}</p>
            </Reveal>
          ))}
        </ul>
      </section>
    </>
  );
}
