import { Reveal } from "@/components/ui/Reveal";
import { Marquee } from "@/components/ui/Marquee";
import { LinkButton } from "@/components/ui/Button";

// Copy is a starting point — rewrite in your own words.
const STEPS = [
  { n: "01", title: "Squeeze it", body: "Bad day? Good day? Weird day? There's a squish for that." },
  { n: "02", title: "Name it", body: "Every NEOMOOD character comes with a name and an attitude." },
  { n: "03", title: "Collect the gang", body: "Line them up, swap them, start your own gang." },
];

export function BrandStory() {
  return (
    <section aria-labelledby="story-title" className="relative overflow-hidden bg-electric text-white">
      <div className="-rotate-2 border-y-2 border-midnight bg-midnight py-3 font-display text-lg font-black uppercase text-neon sm:text-2xl">
        <Marquee items={["Squeeze your mood", "Collect the gang", "Squeeze your mood", "Collect the gang"]} />
      </div>
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_1.2fr] lg:px-8 lg:py-28">
        <Reveal className="space-y-6">
          <p className="font-display text-xs font-black uppercase tracking-widest text-neon">The story</p>
          <h2 id="story-title" className="font-display-tight text-5xl font-black uppercase sm:text-6xl">
            Toys with <span className="text-neon">attitude.</span>
          </h2>
          <p className="max-w-md text-lg text-white/90">
            NEOMOOD makes squishies that act like characters, not just cute shapes. Each one has a name, a personality and a
            little bit of mischief. Made for anyone who likes to squeeze, collect and show off.
          </p>
          <LinkButton href="/about" variant="light">More about us</LinkButton>
        </Reveal>
        <ol className="grid gap-4">
          {STEPS.map((s, i) => (
            <Reveal as="li" key={s.n} delay={i * 0.08}>
              <div className="group flex items-start gap-5 rounded-[28px] border-2 border-midnight bg-white p-6 text-midnight shadow-hard transition-transform hover:-translate-y-1 hover:rotate-[-0.5deg]">
                <span className="grid size-14 shrink-0 place-items-center rounded-full border-2 border-midnight bg-neon font-display text-lg font-black transition-transform group-hover:rotate-12">
                  {s.n}
                </span>
                <div>
                  <h3 className="font-display text-xl font-black uppercase">{s.title}</h3>
                  <p className="mt-1 text-midnight/80">{s.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
