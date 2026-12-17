import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { SocialLinks } from "@/components/brand/SocialLinks";
import { SITE } from "@/config/site";

const columns = [
  { title: "Shop", links: [{ href: "/shop", label: "All squishies" }, { href: "/shop?collection=dumpling-gang", label: "Dumpling Gang" }, { href: "/cart", label: "Cart" }] },
  { title: "NEOMOOD", links: [{ href: "/about", label: "About" }, { href: "/faq", label: "FAQ" }, { href: `mailto:${SITE.contactEmail}`, label: "Contact" }] },
  { title: "Help", links: [{ href: "/policies/shipping", label: "Shipping" }, { href: "/policies/returns", label: "Returns" }, { href: "/policies/privacy", label: "Privacy" }, { href: "/policies/terms", label: "Terms" }] },
];

export function Footer() {
  return (
    <footer className="on-dark overflow-hidden bg-midnight text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 pb-10 pt-16 sm:px-6 md:grid-cols-[1.4fr_2fr] lg:px-8">
        <div className="space-y-5">
          <Logo onDark className="h-20 sm:h-24" />
          <p className="max-w-xs text-white/80">{SITE.tagline} Collectible squishies with questionable manners.</p>
          <SocialLinks />
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {columns.map((col) => (
            <div key={col.title}>
              <h2 className="mb-4 font-display text-xs font-black uppercase tracking-wider text-neon">{col.title}</h2>
              <ul className="space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-white/80 transition-colors hover:text-neon">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <svg aria-hidden viewBox="0 0 1000 150" className="block w-full select-none px-2" preserveAspectRatio="xMidYMax meet">
        <text x="500" y="140" textAnchor="middle" textLength="990" lengthAdjust="spacingAndGlyphs" fontFamily="var(--font-unbounded)" fontWeight="900" fontSize="170" fill="#ffffff" fillOpacity="0.06">
          NEOMOOD
        </text>
      </svg>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-xs text-white/60 sm:flex-row sm:justify-between sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
          <p>Payments securely processed by Stripe.</p>
        </div>
      </div>
    </footer>
  );
}
