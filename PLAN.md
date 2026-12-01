# Kronic City: Final Plan (locked 2026-11-23)

**Mall:** Kronic City, Kolhapur, Maharashtra. Named after Rankala Lake; its sunset blue hour is the brand mood.
**Brands:** real brand names, shown as typeset wordmarks (no logo files). Photos are AI-generated with no logos.
**Content:** typed TS content files for now (`src/content/*`). The schema is kept CMS-ready (Sanity later, if the client asks).
**Owner contact:** display only: Call, WhatsApp, Email, Instagram/Website links. No forms, no email API.
**Build starts** when the user delivers the hero video/frames into `assets/`.

## Stack
Next.js 16 (App Router, SSG) + React 19 + TypeScript, GSAP (ScrollTrigger/SplitText/Flip), Lenis, CSS Modules + tokens, OGL (lazy) for the glass refraction, ffmpeg + sharp asset pipeline, Vercel Analytics + Speed Insights.
Reuse from `D:\Cafe_Website`: the frame-scrub engine (`src/components/Hero.tsx`, `src/lib/frames.ts`, `scripts/build-frames.mjs`), `SmoothScroll`, `Reveals`, `motion.ts`, the bottom-to-top/back-to-top button (`BackToTop.tsx`), the WhatsApp chat button (`WhatsAppChat.tsx`), `OpenStatus`, and the security headers in `next.config.ts`.
Use the impeccable skill for design taste and polish.

## Design
- Palette A, Blue Hour: ink `#0B0F1A`, indigo `#1E2440`, amber `#F2A65A` (the single accent), champagne `#E8DCC4`, porcelain `#F6F3EE`, white navbar.
- Type: Instrument Serif (display), Geist Sans (UI/body), Geist Mono (floors, stats, HUD).
- Motion: smooth and sober. The only two "wow" moments are the drone hero and the exploded floors; everything else uses soft reveals, a 1.04× image zoom and drawn underlines.
- Mobile-first responsive, reduced-motion fallback, LCP under 2.5s.

## Navbar (white, two tiers)
- **Top strip:** live open status · Get Directions · Gift Card · WhatsApp · EN.
- **Main bar:** logo · What's New · Shop · Dine · Fun · Luxury · Hospitality · Offers · Plan Your Visit · Search (⌘K) · "Find a Store" button.
- **Mega menus:**
  - Shop: Categories | Featured Brands | Occasions | Spotlight, with the image swapping on brand hover.
  - Dine: Cuisine | Experience | Top Picks | Featured.
  - Fun: Venues | Now Showing | Events.
  - Luxury: Brands | Services.
  - Hospitality: Hotel | Spa/Banquets/Events | Concierge.
  - What's New, Offers and Plan Your Visit get simple lists.
- **Scroll behaviour:** the bar hides on scroll down and shows on scroll up.
- **Mobile:** a full-screen accordion menu with a fixed Call/WhatsApp/Directions bar.

## Routes
`/` · `/shop` (landing + directory) · `/shop/[category]` · `/shop/[outlet]` · `/dine` · `/dine/[outlet]` · `/fun` · `/fun/[outlet]` · `/luxury` · `/hospitality` · `/whats-new` · `/events/[slug]` · `/offers` · `/gift-card` · `/visit` · `/map` · `/about` · `/leasing` · `/careers` · `/contact` · `/faq` · `/terms` · `/privacy`

## Home sections
1. Preloader (blueprint draw)
2. Drone hero with altimeter
3. Welcome + stats
4. Explore by floor (exploded 3D floors)
5. Fashion lookbook (horizontal)
6. Luxury
7. Dine
8. Fun
9. Hospitality
10. What's New & Events
11. Offers strip
12. Mall Services
13. Plan Your Visit (hours + travel times)
14. Newsletter + footer

Floating on every page: the WhatsApp button and the back-to-top button.

## Floors
- G: Luxury & Beauty
- L1: Fashion
- L2: Lifestyle, Home & Tech
- L3: Dine
- L4: Fun
- L5: Sky Terrace + hotel access

## Outlet page
1. Gallery slider (5–8 photos, swipe, thumbnails, lightbox)
2. Header: wordmark, category, floor/unit, live open status
3. Contact bar: Call / WhatsApp / Email / Instagram / Website / Show on map / Share
4. About + highlight chips
5. Info card: hours per day, unit, nearest entrance and parking, price range
6. Extras by type: dine gets menu + signature dishes, shop gets collection, fun gets showtimes/prices
7. Offers
8. Mini floor map
9. Related outlets

**Directory cards:** a hover-cycling photo, wordmark, category, floor, open dot, offer badge, quick Call/WhatsApp.
**Directory filters:** category, floor, open now, offers, A–Z, search. Views: grid, list, map.

## Outlets (27)
- **Shop (10):** Zara (L1), H&M (L1), Uniqlo (L1), Levi's (L1), Fabindia (L1), Nike (L2), Adidas (L2), Apple (L2), Sephora (G), Tanishq (G)
- **Luxury (4, G):** Louis Vuitton, Gucci, Rolex, Tiffany & Co.
- **Dine (8, L3/L5):** Starbucks, Theobroma, Mainland China, Barbeque Nation, SOCIAL, Burma Burma, PizzaExpress, Häagen-Dazs
- **Fun (5, L4):** PVR INOX, Timezone, Smaaash, Funcity, Blu O
- **Hospitality:** Kronic City Hotel (house brand): rooms, spa, banquets, sky pool
