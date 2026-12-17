import type { Metadata, Viewport } from "next";
import { Nunito, Unbounded } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { SetupBadge } from "@/components/ui/SetupBadge";
import { SITE, getStoreMode } from "@/config/site";
import { integrationStatus } from "@/lib/integrations";

const unbounded = Unbounded({ subsets: ["latin"], weight: ["500", "700", "900"], variable: "--font-unbounded", display: "swap" });
const nunito = Nunito({ subsets: ["latin"], weight: ["400", "600", "700", "800"], variable: "--font-nunito", display: "swap" });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${SITE.name} — ${SITE.tagline}`, template: `%s · ${SITE.name}` },
  description: SITE.description,
  openGraph: { siteName: SITE.name, type: "website", title: `${SITE.name} — ${SITE.tagline}`, description: SITE.description },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#151515" };

const showBadge = process.env.NODE_ENV !== "production" || process.env.NEXT_PUBLIC_SHOW_SETUP_BADGE === "true";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-store-mode={getStoreMode()} className={`${unbounded.variable} ${nunito.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only z-[100] rounded-full bg-neon px-4 py-2 font-bold focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <Providers integrations={integrationStatus()}>
          <AnnouncementBar />
          <Header />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer />
          <CartDrawer />
          {showBadge && <SetupBadge />}
        </Providers>
      </body>
    </html>
  );
}
