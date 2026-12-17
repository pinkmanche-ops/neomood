# NEOMOOD Store

**Squeeze Your Mood.** The online store for NEOMOOD collectible squishies.
Built with Next.js 16 (App Router), TypeScript, Tailwind CSS 4, Framer Motion, Stripe Checkout and Lucide icons.

---

## What's real and what's a placeholder

| Feature | Status |
|---|---|
| Cart (add, quantity, remove, saved in the browser's local storage, synced across tabs) | ✅ Working |
| Pre-launch mode (no purchases; checkout API refuses orders too) | ✅ Working |
| Countdown, announcement bar, product pages, variants, stock badges | ✅ Working |
| Discount codes (checked on the server; Stripe gets the exact same discount) | ✅ Working |
| Stock checks (sold out / "only N left" / max quantity / re-checked at checkout) | ✅ Working (stock comes from `products.ts`) |
| Stripe Checkout + order confirmation page | ✅ Code complete, **needs your Stripe test key** |
| Stripe webhook | ✅ Verifies payments and logs paid orders. Automatic stock decrement is a **placeholder** (needs a database) |
| Email signup | ✅ Klaviyo or Mailchimp once keys are added. With no keys: **demo mode** (dev: not saved; production: shows "not open yet") |
| Product photos & hero | ✅ Your photos (Side-Eye Dumpling) |
| Logo file | ⚠️ Not set yet: a typeset NEOMOOD wordmark is shown (see section 4) |
| Product name & copy for the dumpling | ⚠️ "Side-Eye Dumpling" and its description are suggestions; rename freely |
| Prices, stock, shipping rates, return policy, policy pages, About copy | ⚠️ **Placeholders.** Set your real values |

While you run `npm run dev`, a **Setup** button sits in the bottom-left corner. It shows exactly which parts are connected. Visitors never see it.

---

## 1. Run it locally

**No install at all — the preview:** `npm run preview:build` creates a `preview/` folder.
Open `preview/index.html` (or `Open NEOMOOD.html`) by double-clicking it: no Node, no server.
Every page, the gallery, cart and countdown work. Checkout, saving email signups and discount codes
need a server, so in the preview they show a notice instead. Rebuild it after changing products or config.


**Easiest:** install Node.js (LTS) from https://nodejs.org, then double-click
`Start NEOMOOD (Mac).command` or `Start NEOMOOD (Windows).bat` (Linux: `./start-linux.sh`).
The first run installs everything (a minute or two), then the site opens at http://localhost:3000.
Close the window to stop it.
On a Mac, if it says the file "can't be opened", right-click it → **Open** → **Open**.

**Or from a terminal:**

You need Node.js 20 or newer.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

Other commands: `npm run build` (production build), `npm start` (serve the build), `npm run typecheck`.

---

## 2. The main settings: `src/config/site.ts`

- **`storeMode`**: `"prelaunch"` or `"live"` (details below)
- **`drop.launchDate`** / **`drop.timeZone`**: drives the countdown
- **`announcements`**: messages in the scrolling top bar
- **`shipping`** / **`returns`**: rates, free-shipping threshold, countries, policy text
- **`social`**: Instagram, TikTok, YouTube and X links (delete a line to hide that icon)
- **`contactEmail`**, **`logo`**

### Switching from pre-launch to live sales

Option A (no code change): in Vercel → Project → Settings → Environment Variables, set
`NEXT_PUBLIC_STORE_MODE=live`, then **redeploy**.
Option B: change `storeMode: "live"` in `site.ts` and push.

Pre-launch mode shows "Coming soon" and a "Notify me" form instead of "Add to cart", disables checkout, and makes `/api/checkout` reject every order.

---

## 3. Products: `src/data/products.ts`

Each product looks like this (prices in **cents**: `1400` = $14.00):

```ts
{
  slug: "bao-bandit",              // URL: /products/bao-bandit
  name: "Bao Bandit",
  collection: "dumpling-gang",     // id from src/data/collections.ts
  tagline: "Steals snacks. Steals hearts.",
  description: ["Paragraph one", "Paragraph two"],
  price: 1400,
  compareAtPrice: 1800,            // optional strike-through price
  status: "active",                // "active" | "upcoming" (never buyable) | "draft" (hidden)
  featured: true,                  // show on the homepage
  badge: "DROP 01",                // sticker on the card
  tone: "purple",                  // card colour: purple | lime | black | white
  details: [{ label: "Size", value: "10 cm" }],  // optional; only add facts you've confirmed
  variants: [
    { id: "classic", name: "Classic Bun", swatch: "#FFF1D6", stock: 40,
      images: ["/products/bao-bandit/classic-1.jpg", "/products/bao-bandit/classic-2.jpg"] },
  ],
}
```

- **Live product right now:** `side-eye-dumpling` (your photos).
- **Hidden templates:** four illustrated characters (Bao Bandit, Gyoza Goblin, Xiao Long Boo, Shumai Shorty) with `status: "draft"`. They're placeholders with invented names and art; use them as copy-paste templates or delete them.
- **Add a product:** copy a block, then give it a new `slug` and its own variant `id`s.
- **`imageStyle`:** `"photo"` (default) shows images full-bleed, for photos with their own background. `"cutout"` floats transparent PNG/SVG images on the coloured tile with the squish effect.
- While the shop has fewer than four products, a dashed "More of the gang on the way" card fills the grid. With one featured product, the homepage shows a large spotlight instead of a grid.
- **Product without colours:** use one variant, e.g. `{ id: "default", name: "Default", ... }`. The colour picker hides itself.
- **Change a price:** edit `price`, or give one variant its own price with `price` on that variant.
- **New collection:** add it to `src/data/collections.ts`. Filter buttons appear on /shop once there are two or more.
- Don't change a variant `id` after launch. Carts and orders refer to it.

### Inventory
`stock` is the number of units you can sell. At 5 or fewer the site shows "Only N left" (change this with `LOW_STOCK_THRESHOLD`). At 0 it shows "Sold out". Checkout re-checks stock on the server.
To restock, edit the numbers and redeploy.
**Automatic decrement after each sale is not built yet.** Vercel has no writable disk, so it needs a database (Vercel Postgres, Supabase or Upstash). The hook point is `recordOrder()` in `src/lib/orders.ts`. Until then, check paid orders in Stripe → Payments and update stock by hand.

### Discount codes: `src/config/discounts.ts`
This file only runs on the server, so codes never reach the browser. `SQUEEZE10` and `EARLYGANG` are examples; **delete them before launch.**

---

## 4. Replace the images

**Product photos.** Put them in `public/products/<slug>/`, e.g. `public/products/bao-bandit/classic-1.webp`, then update the `images` paths for that variant in `products.ts`. The first image is the main one. The second one appears when someone hovers over the product card.
Tips: use square images (about 1600×1600). WebP or JPG works. Transparent PNG or WebP cut-outs look best on the coloured tiles. Next.js resizes and compresses images automatically.
The SVGs in the other product folders belong to the hidden templates; delete them whenever you like (`npm run placeholders` regenerates them).

**Hero image.** `public/brand/hero-wide.webp` (desktop) and `public/brand/hero-tall.webp` (phones) are your purple lifestyle shot, with the backdrop extended (left for desktop, top for phones) so the headline has room. To use a different shot, replace those two files: the product should sit on the right of the wide one and at the bottom of the tall one. Paths are in `HERO` at the top of `src/components/home/Hero.tsx`.
After swapping an image under the same file name, run `rm -rf .next/cache` (locally) so the old optimised copy isn't served.
**About page / 404 images.** In `src/app/about/page.tsx` and `src/app/not-found.tsx`.

**Logo.** Your photos show a "NEOMOOD CO" sticker logo. Export it as a transparent SVG or PNG, put it at e.g. `public/brand/logo.svg`, then in `site.ts` set `logo.src: "/brand/logo.svg"` and its `width`/`height`. If you have a light version for dark backgrounds (menu and footer), set `logo.srcOnDark` too.
**Favicon.** Replace `src/app/icon.svg`.

---

## 5. Stripe (test mode)

1. In https://dashboard.stripe.com, switch on **Test mode** → Developers → API keys. Copy the **secret key** (`sk_test_…`) into `.env.local` as `STRIPE_SECRET_KEY`.
2. For local webhooks, install the Stripe CLI and run:
   ```bash
   stripe listen --forward-to localhost:3000/api/webhooks/stripe
   ```
   Copy the `whsec_…` secret it prints into `STRIPE_WEBHOOK_SECRET`.
3. Set the store to live (`NEXT_PUBLIC_STORE_MODE=live`) and restart `npm run dev`.
4. Add something to the cart → Checkout → pay with card `4242 4242 4242 4242` (any future expiry date, any CVC).
   You land on `/order/success`, which shows the order and clears the cart.

Safety: **live keys (`sk_live_…`) are refused** unless you also set `ALLOW_LIVE_STRIPE=true`.
For real payments later: use live keys, set that flag, and create a production webhook in Stripe → Webhooks pointing to `https://yourdomain.com/api/webhooks/stripe` with the events `checkout.session.completed` and `checkout.session.async_payment_succeeded`.

Prices always come from `products.ts` on the server; the browser only sends product ids and quantities.

---

## 6. Email signups

Set **one** of these in `.env.local` (and in Vercel):

- **Klaviyo:** `KLAVIYO_PRIVATE_API_KEY` (needs list and profile write access) + `KLAVIYO_LIST_ID`
- **Mailchimp:** `MAILCHIMP_API_KEY` + `MAILCHIMP_AUDIENCE_ID`. `MAILCHIMP_STATUS=pending` (the default) sends a confirmation email first, which is recommended. Contacts get the tag `early-access`.

The form asks people to confirm they're 13 or older, or a parent or guardian. Your audience includes kids, so check the child-privacy rules that apply to you (COPPA in the US) before launch.

---

## 7. Deploy to Vercel

1. Push this folder to a GitHub repository.
2. On https://vercel.com: **Add New → Project**, import the repository. The defaults are correct; it detects Next.js.
3. Add your environment variables (Settings → Environment Variables): at least `NEXT_PUBLIC_SITE_URL=https://your-domain.com`, plus your Stripe and email keys, and `NEXT_PUBLIC_STORE_MODE` if you use it.
4. Deploy. After any environment variable change, **redeploy** so it takes effect.
5. Add the production Stripe webhook (section 5) and your domain (Settings → Domains).

---

## 8. Tests

End-to-end tests (Playwright) check every page for errors, accessibility (axe, WCAG 2.1 AA) and horizontal overflow, on both desktop and mobile. They also cover the cart, discounts, stock limits, the pre-launch lock, signup and the mobile menu.

```bash
npm run build && npm start          # in one terminal
BASE_URL=http://localhost:3000 npm run test:e2e
```

To include the purchase tests, build with `NEXT_PUBLIC_STORE_MODE=live npm run build`. If Playwright has no browser installed yet, run `npx playwright install chromium` first.

---

## Project structure

```
src/
  config/      site.ts (main settings) · discounts.ts · faq.ts · policies.ts
  data/        products.ts · collections.ts
  lib/         catalog, pricing (shared by cart and checkout), stripe, email, orders, integrations
  components/  layout/ home/ product/ cart/ forms/ brand/ ui/
  app/         pages + api/{checkout,discount,subscribe,webhooks/stripe}
public/        products/ (images) · brand/ (logo)
scripts/       generate-placeholders.mjs
tests/         Playwright tests
```

Before launch, also review the template text in `src/config/policies.ts`, `faq.ts`, the About page, and `BrandStory.tsx`. Keep every claim true.

## Public website (GitHub Pages)

The `docs/` folder is a ready-to-view copy of the site (no server needed). GitHub Pages
serves it at **https://pinkmanche-ops.github.io/neomood/**.

To update it after changing the code: run `npm run preview:build`, copy everything in
`preview/` into `docs/` (except `Open NEOMOOD.html`), then commit and push.
