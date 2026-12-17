import { Sticker } from "@/components/ui/Sticker";

export function PageHeader({ kicker, title, intro }: { kicker?: string; title: React.ReactNode; intro?: string }) {
  return (
    <div className="border-b-2 border-midnight bg-cream">
      <div className="mx-auto max-w-7xl space-y-4 px-4 pb-12 pt-10 sm:px-6 lg:px-8 lg:pt-16">
        {kicker && <Sticker tone="electric" rotate={-3}>{kicker}</Sticker>}
        <h1 className="font-display-tight text-5xl font-black uppercase sm:text-7xl">{title}</h1>
        {intro && <p className="max-w-xl text-lg text-midnight/80">{intro}</p>}
      </div>
    </div>
  );
}
