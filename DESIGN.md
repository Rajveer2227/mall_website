# Kronic City · Design system

Recorded from the shipped build (2026-11-24). Product truth lives in PRODUCT.md; the direction contract is in `.impeccable/surfaces/home.md`.

## World

Blue hour on Rankala Lake. The mall is a lantern; the site is a descent from sky to fountain.

- **Night fields** (`--ink #0B0F1A`, `--indigo #1E2440`) are used for the sky, luxury, fun, offers and the footer.
- **Travertine fields** (`--porcelain #F6F3EE`, `--stone #EBE5DA`) are used for browsing and outlet pages.
- **Amber `#F2A65A` appears only as light**: open dots, the active floor, the focus ring, the altimeter readout, and offer and hover glints. It is never body text on light surfaces.
- **Bronze `#8A5A2B`** is the accent text colour on light surfaces (5.6:1), used for floor codes, icons and dates.
- **Champagne `#E8DCC4`** is display text on dark surfaces, and is also used for trim.
- **Navbar:** always solid white with a 1px rule, like a shopfront fascia.

## Type

| Role | Face | Use |
|---|---|---|
| Display | Instrument Serif 400 | Headings, outlet names, mega-menu spotlight, giant footer wordmark. Never italic as a costume. |
| UI / body | Geist Sans | Everything readable; nav items use 0.76rem uppercase with 0.09em tracking |
| Measure | Geist Mono | Floor codes (G–L5), unit numbers, times, prices, counters only |

Scale is fluid `--step--2` to `--step-5`. Display tops out at 6rem, except the hero wordmark at 7.5rem and the decorative footer logotype.

## Components

- **Buttons** have a 2px radius. `.btn-solid` is ink, or champagne on dark surfaces; `.btn-line` is a 1px outline that fills on hover.
- **Rules** are 1px `--rule` / `--rule-dark`. Lists are ruled rows, not cards.
- **Photo** (`components/Photo.tsx`) loads from the image manifest. A missing image shows a labelled travertine diagrid placeholder (dark variant on night fields); some slots borrow hero-film stills in the meantime.
- **OutletCard** cycles through the outlet's gallery on hover (900ms), and shows the floor chip, live open dot, offer tag and quick Call/WhatsApp.
- **Mega menu** is a full-width white panel, revealed with a clip-path. Columns stagger in at 60ms each, and hovering a brand swaps the spotlight to that outlet's photo.
- **Outlet page:**
  - gallery (snap strip, counter, thumbnails, fullscreen)
  - sticky contact rail (Call, WhatsApp, booking, email, Instagram, website, map, share) and hours table
  - extras (menu, collection or shows), schematic floor map, related outlets
  - on phones, a fixed Call/WhatsApp/Map dock

## Motion

- **Signature 1:** the scroll-scrubbed drone film (`Hero.tsx`, 233 WebP frames) with neighbour-frame blending. An amber bloom and blur peak at the through-the-glass join, and an altimeter ladder runs Sky → Dome → L5 … G.
- **Signature 2:** the exploded isometric floor stack (`Floors.tsx`). Plates separate as you scroll, and the focused floor lifts out with an amber edge.
- **Everything else is quiet:**
  - line wipes (`data-lines`) and fades (`data-fade`)
  - staggered rises (`data-rise`) and clip reveals (`data-clip`)
  - light parallax
  - a 1.04× image zoom on hover, and underlines that draw in
- **Easing:** `expo.out` / `cubic-bezier(.16,1,.3,1)`. Lenis smooths desktop wheel scrolling; touch stays native.
- **Reduced motion:** reveals are off and the hero is shorter.

## Assets pipeline

- `npm run frames` rebuilds the hero frames from `video/clip1-3.mp4`: watermark delogo, dive zoom, colour match and crossfades. It writes `src/lib/film.json`.
- `npm run images` converts `assets/images/**` to WebP at 1200 and 2400 widths and writes `src/content/images.json`. Pages pick up new photos automatically.
