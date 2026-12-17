import { EmailSignupForm } from "@/components/forms/EmailSignupForm";
import { SocialLinks } from "@/components/brand/SocialLinks";
import { Reveal } from "@/components/ui/Reveal";
import { isLive } from "@/config/site";

export function EarlyAccess() {
  const live = isLive();
  return (
    <section id="early-access" aria-labelledby="early-title" className="on-dark scroll-mt-24 bg-midnight text-white">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-28">
        <Reveal className="space-y-4">
          <p className="font-display text-xs font-black uppercase tracking-widest text-neon">{live ? "Newsletter" : "Early access"}</p>
          <h2 id="early-title" className="font-display-tight text-5xl font-black uppercase sm:text-6xl">
            {live ? "Never miss" : "Get first"} <span className="text-electric">{live ? "a drop." : "dibs."}</span>
          </h2>
          <p className="max-w-md text-lg text-white/80">
            {live
              ? "Drop alerts, new characters and the occasional secret code. No spam."
              : "Join the list and we'll email you before the Dumpling Gang goes on sale."}
          </p>
        </Reveal>
        <Reveal delay={0.1} className="space-y-8">
          <EmailSignupForm source="home" />
          <div className="flex items-center gap-4">
            <p className="font-display text-xs font-black uppercase tracking-widest text-white/80">Follow the gang</p>
            <SocialLinks />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
