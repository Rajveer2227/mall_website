# Kronic City, Kolhapur: Asset Prompt Pack

Palette: **A, Blue Hour**, which is night ink `#0B0F1A`, dusk indigo `#1E2440`, amber glow `#F2A65A`, champagne `#E8DCC4` and porcelain `#F6F3EE`.
Every image and video must feel like it was shot by **one photographer on one evening**: blue-hour sky, warm amber interior light, deep navy shadows.

---

## 0. Rules for every asset (read first)

- **No readable text, logos or brand names** anywhere (AI text comes out garbled). Store signs should be soft glowing light panels or blurred.
- **Photoreal, not CGI-looking.** Avoid plastic surfaces, over-sharpening and HDR halos.
- **People:** few, small, natural, softly motion-blurred. No close-up faces except the lookbook/editorial images.
- **Highest resolution your tool allows.** Upscale to at least 2560px on the long edge if you can.
- **Save as PNG or high-quality JPG** with the exact filename given below.

### The architecture bible (keep the same building in every shot)

Paste this into every exterior/atrium prompt so the mall stays consistent:

> **MALL_DNA:** a contemporary luxury five-storey shopping mall, facade of tall vertical fins in pale travertine stone and brushed bronze, floor-to-ceiling glass between the fins glowing warm amber from inside, a vast elliptical glass atrium roof made of a diamond-pattern steel diagrid, inside a five-level oval atrium with curved white balustrades and frameless glass railings, warm amber cove lighting under every floor slab, crossing escalators clad in bronze, a circular reflecting-pool fountain on the ground floor surrounded by tall olive trees in stone planters, polished pale travertine floors with soft reflections

### Style suffix (add to the end of every image prompt)

> **STYLE:** editorial architectural photography, shot on a full-frame camera, blue hour, deep navy-indigo sky, warm amber interior light, champagne highlights, soft volumetric haze, subtle film grain, natural high dynamic range, photorealistic, refined luxury mood, no text, no logos, no watermark

Midjourney users: add `--style raw --v 7` plus the aspect ratio, e.g. `--ar 16:9`.

---

## 1. Hero drone film (the most important asset)

### How we make it

One AI clip can't hold a 30-second continuous drone move, so we build **3 clips joined by matching frames**:

```
[KF1] ──clip A──> [KF2] ──clip B──> [KF3] ──clip C──> [KF4]
exterior          above the        just under the     ground floor
wide aerial       glass roof       glass, inside      fountain
```

1. Generate the **4 keyframe stills** (KF1–KF4) first with an image model, all 16:9.
2. Generate each clip with **image-to-video using a start frame + end frame** (Kling, Veo, Runway Gen-4, Luma and similar all support this).
3. Clip B ends in a **burst of light on the glass** and clip C starts in the same burst, so the cut from outside to inside is invisible. I also cover it with a refraction shader on the site.

### Technical settings (all clips)

- **16:9, 1080p minimum (4K if possible), 24 or 30 fps**, 8–10 s each.
- **One smooth, constant-speed camera move.** No cuts, no speed ramps, no handheld shake, no zoom pumping. The video is scrubbed by scrolling, so any jitter or morphing becomes very visible.
- **Keep the subject centred.** For mobile I crop a centre square from the 16:9 frame.
- Exposure and colour must stay the same within each clip and across all three.
- If your tool has a negative prompt, use: `cuts, scene change, shaky camera, morphing architecture, warping buildings, flicker, text, logos, watermark, people close-up, distorted faces, fast motion, motion blur streaks, fisheye, daylight, harsh sun`

### Keyframe stills (16:9)

| File | Prompt |
|---|---|
| `kf1_exterior.png` | High aerial drone photograph at blue hour over Kolhapur, India: in the foreground the calm Rankala lake reflects the last band of warm sunset, beyond it a landmark modern shopping mall stands beside a wide boulevard, seen from 120 metres up at a 35-degree angle, its huge elliptical glass atrium roof glowing amber from within like a lantern, streaks of car light trails, palm and gulmohar trees around a plaza at the entrance, low-rise city lights spreading out, the soft silhouettes of the Sahyadri hills on the horizon, deep indigo sky. MALL_DNA. STYLE. |
| `kf2_roof.png` | Drone photograph looking almost straight down from 15 metres above a vast elliptical glass atrium roof at blue hour, the diamond-pattern steel diagrid fills most of the frame, through the glass you can see glowing amber floors spiralling down in an oval, tiny people far below, soft reflections of the indigo sky on the glass panes, perfectly centred symmetrical composition. MALL_DNA. STYLE. |
| `kf3_inside_top.png` | Interior view from directly beneath a diamond-grid glass roof, camera floating at the top of a five-level oval atrium looking down at a 60-degree angle, curved white balustrades with glass railings stacked level after level, warm amber cove lighting under each floor slab, crossing bronze escalators, a circular reflecting-pool fountain glowing far below at the centre, indigo dusk sky visible through the roof at the top edge of frame, centred symmetrical composition. MALL_DNA. STYLE. |
| `kf4_fountain.png` | Interior view at the ground floor of a luxury mall atrium, camera at eye height 4 metres from a circular reflecting-pool fountain with gentle water jets, tall olive trees in stone planters, polished travertine floor reflecting the amber lights, the oval atrium rising five levels above with glowing balustrades, glass roof at the top, a few elegantly dressed shoppers softly blurred in the background, calm, inviting, centred composition. MALL_DNA. STYLE. |

### Clip prompts (image-to-video, start → end frame)

**Clip A — `clipA_approach.mp4`** (start `kf1_exterior`, end `kf2_roof`, 10 s)
> Cinematic drone shot at blue hour over Kolhapur. The drone glides slowly forward across the still Rankala lake, which mirrors the sunset glow, and descends in one continuous smooth motion toward the glowing elliptical glass roof of the shopping mall beyond the lake, the Sahyadri hills silhouetted on the horizon, the camera gradually tilting down until it is looking straight down onto the diamond-grid glass roof. Car light trails flow on the boulevards below, the amber light inside the building pulses softly, the sky deepens to indigo. Steady gimbal-stabilised movement, constant speed, no cuts, photorealistic, architectural film, subtle haze.

**Clip B — `clipB_descent.mp4`** (start `kf2_roof`, end: let the model finish on a white-amber flare, or use a flare still, 8 s)
> Top-down drone shot descending slowly and steadily straight toward the centre of a vast diamond-grid glass atrium roof at blue hour. The glass panes grow larger as the camera approaches, reflections of the indigo sky slide across them, the amber floors of the mall glow through the glass below. In the final second the camera meets the glass and warm light blooms across the whole frame into a soft champagne-amber lens flare. One continuous move, constant speed, no cuts, no shake, photorealistic.

**Clip C — `clipC_atrium.mp4`** (start: the same flare fading into `kf3_inside_top`, end `kf4_fountain`, 10 s)
> Cinematic interior drone shot inside a luxury five-level oval mall atrium. The shot opens as soft warm light from the glass roof fades away, then the drone glides down through the centre of the atrium in one slow continuous spiral descent, passing level after level of glowing amber floors with curved white balustrades, glass railings and crossing bronze escalators, the camera slowly tilting up from looking down to looking forward as it descends, finally settling at eye height in front of a circular reflecting-pool fountain with olive trees on the polished travertine floor. A few shoppers softly blurred in the background. Steady, smooth, constant speed, no cuts, photorealistic, elegant.

> If start+end frames give you a morph instead of a real camera move, generate **clip C as two 5-second halves** (`kf3 → mid-atrium` and `mid-atrium → kf4`). Make a mid-atrium still first: *"camera floating at level 3 of the oval atrium looking slightly down…"*

**Delivery:** send me the 3 MP4s as they are (or one stitched file). ffmpeg is installed here, so I'll stitch, colour-match, cut frames and build the desktop + mobile frame sets. If you'd rather cut frames yourself, export **numbered WebP or JPG at 1920×1080** (`0001.webp`, `0002.webp`…), about 240–360 frames total.

### Optional loop videos (nice to have, 16:9, 5–6 s, seamless loop)

| File | Prompt |
|---|---|
| `loop_fountain.mp4` | Close-up of water jets rising and falling in a circular reflecting pool inside a luxury mall at dusk, amber light glinting on the water, travertine edge, very slow and calm, locked-off tripod shot, seamless loop. STYLE. |
| `loop_escalator.mp4` | Bronze-clad escalators crossing in an X inside a luxury mall atrium, steps moving smoothly, a few shoppers softly blurred, amber cove lighting, locked-off tripod shot, seamless loop. STYLE. |
| `loop_cinema.mp4` | Dark luxury cinema auditorium with plush navy velvet recliner seats, a projector beam with floating dust cutting through the darkness, the screen glowing softly, locked-off shot, seamless loop. STYLE. |

---

## 2. Images by section

Aspect ratio is in brackets. Prompts end with **STYLE** (paste the suffix from section 0).

### 2.1 Manifesto (after the hero): 2 images

| File | AR | Prompt |
|---|---|---|
| `manifesto_detail.png` | 4:5 | Close detail of a curved white balustrade with a frameless glass railing inside a luxury mall atrium, amber cove light washing along the curve, levels of the oval atrium blurred beyond, shallow depth of field. MALL_DNA. STYLE. |
| `manifesto_wide.png` | 16:9 | Wide interior view across a five-level oval mall atrium from the second floor, elegant shoppers on the walkways, crossing bronze escalators, glass diagrid roof with the dusk sky above, balanced composition with calm negative space on the left. MALL_DNA. STYLE. |

### 2.2 The Floors (exploded-floor section): 6 images, all **3:2**

Floor plan: **G** Luxury & Beauty · **L1** Fashion · **L2** Lifestyle, Home & Tech · **L3** Dine · **L4** Play · **L5** Sky Terrace

| File | Prompt |
|---|---|
| `floor_g_luxury.png` | Ground-floor luxury boulevard inside a high-end mall, tall double-height boutique storefronts with bronze frames and softly glowing blank sign panels, a jewellery display window sparkling, polished travertine floor reflecting amber light, one elegant shopper with shopping bags. STYLE. |
| `floor_1_fashion.png` | Fashion floor of a luxury mall, a minimal clothing boutique seen from the walkway, garments on sculptural bronze rails, mannequins in tailored neutral outfits, warm spotlights, glass shopfront reflections. STYLE. |
| `floor_2_lifestyle.png` | Lifestyle floor of a luxury mall, a beautifully lit home-design store with sculptural furniture and ceramics, next to a minimal tech store with devices on pale wooden tables, warm amber lighting, calm premium mood. STYLE. |
| `floor_3_dine.png` | Upscale food hall on the third floor of a luxury mall, long marble counters, open kitchens with soft steam, pendant lights in brass, diners at wooden tables, warm amber glow, lively but refined. STYLE. |
| `floor_4_play.png` | Entertainment level of a luxury mall, the entrance to a premium cinema with a glowing light-portal doorway, a bowling and arcade lounge with neon accents in amber and indigo, people walking in, cinematic mood. STYLE. |
| `floor_5_terrace.png` | Rooftop sky terrace of a luxury mall at blue hour, lounge seating, warm string lights and fire pits, olive trees in planters, city skyline glittering beyond the glass balustrade, indigo sky. STYLE. |

### 2.3 Fashion editorial (horizontal lookbook): 7 images, all **4:5 portrait**

All seven cards are the same size, so every image is 4:5 (for example 1600x2000). Each prompt is self-contained and brand-free (no brand names, logos, real people or "in the style of" a label) so ChatGPT and other generators accept it. Keep the subject in the middle 80% because the card crops slightly.

| File | AR | Prompt |
|---|---|---|
| `fashion_01.png` | 4:5 | Vertical 4:5 editorial fashion photograph of an adult Indian woman model in a sculptural camel-colour wool coat with wide lapels, standing confidently on a polished pale travertine floor inside a modern luxury shopping mall atrium at dusk, warm amber rim light outlining the coat, soft haze, blurred curved white balconies behind her. Full-frame camera, 85mm lens, shallow depth of field, photorealistic, subtle film grain, refined luxury mood, no text, no logos, no brand names, no watermark. |
| `fashion_02.png` | 4:5 | Vertical 4:5 editorial fashion photograph of an adult Indian man model in a tailored deep indigo suit with an open-collar shirt, leaning casually on a curved white balustrade with a glass railing, the glowing amber levels of a mall atrium softly blurred behind him, cool blue-hour light from a glass roof mixing with warm interior light. Full-frame camera, 85mm lens, photorealistic, subtle film grain, no text, no logos, no brand names, no watermark. |
| `fashion_03.png` | 4:5 | Vertical 4:5 editorial fashion photograph of two adult friends in their twenties, one in an ivory knit set and one in a champagne trench coat, walking side by side along a bright mall walkway past softly glowing, unbranded glass shopfronts, natural candid motion, warm amber light, slight motion blur in the background. Full-frame camera, 50mm lens, photorealistic, subtle film grain, no text, no signage, no logos, no brand names, no watermark. |
| `fashion_04.png` | 4:5 | Vertical 4:5 luxury still-life photograph of a structured tan leather handbag with gold hardware and a folded silk scarf in amber and navy, displayed on a brushed bronze plinth inside a dim, elegant boutique, a single dramatic spotlight from above, deep soft shadows, champagne highlights. Product photography, photorealistic, plain unbranded design, no monograms, no text, no logos, no brand names, no watermark. |
| `fashion_05.png` | 4:5 | Vertical 4:5 editorial fashion photograph of an adult Indian woman model in a flowing amber silk evening dress, standing on a bronze-clad escalator inside a luxury mall, the long fabric catching warm light, dreamy shallow depth of field, glowing atrium levels blurred behind. Full-frame camera, 85mm lens, photorealistic, subtle film grain, no text, no logos, no brand names, no watermark. |
| `fashion_06.png` | 4:5 | Vertical 4:5 minimal product photograph of a pair of clean white and cream sneakers appearing to float just above a pale travertine stone block, soft warm amber light from the side, deep navy-indigo seamless background, gentle shadow under the shoes. Studio product photography, photorealistic, plain unbranded sneakers with no logos, no swoosh or stripes, no text, no brand names, no watermark. |
| `fashion_07.png` | 4:5 | Vertical 4:5 editorial menswear photograph of an adult Indian man model in a charcoal double-breasted overcoat and dark trousers, standing in front of a tall glass shopfront that reflects a deep indigo evening sky and warm amber lights, moody and sharp, confident calm expression. Full-frame camera, 85mm lens, photorealistic, subtle film grain, no text, no signage, no logos, no brand names, no watermark. |

### 2.4 Luxury wing: 3 images

| File | AR | Prompt |
|---|---|---|
| `luxury_hero.png` | 21:9 | Ultra-wide shot of a hushed luxury wing inside a mall, a long gallery of double-height boutiques with bronze portals, dark marble and travertine, a single shopper walking away, dramatic pools of amber light in deep navy shadow. STYLE. |
| `luxury_watch.png` | 4:5 | Vertical 4:5 macro product photograph of an elegant mechanical wristwatch with a champagne-gold round case, a plain cream dial with simple baton hour markers and slim gold hands, and a dark brown leather strap, resting at a slight angle on deep navy velvet, a single beam of warm amber light from the upper left catching the polished case edge, the rest falling into soft dark shadow, shallow depth of field. Luxury jewellery campaign photography, photorealistic, completely plain unbranded watch, no logo, no brand name or lettering on the dial, no text, no watermark. |
| `luxury_jewel.png` | 4:5 | Vertical 4:5 macro still-life photograph of a delicate diamond necklace with a single teardrop pendant, draped around the neck of a smooth sculpted pale travertine bust with no facial features, sparkling highlights on the stones, a deep indigo-navy background, one soft warm spotlight from above, champagne-gold reflections, shallow depth of field. High-end jewellery campaign photography, photorealistic, original unbranded design, no logo, no text, no watermark. |

### 2.5 Dine (home page section): 9 images

The banner is **21:9**, e.g. 2520x1080. The eight restaurant cards use each outlet's **shot 4, 4:5 portrait**, e.g. 1600x2000, saved in `assets/images/outlets/`. Every prompt is brand-free: no logos, signage or lettering.

| File | AR | Prompt |
|---|---|---|
| `dine_hero.png` | 21:9 | Ultra-wide 21:9 photograph of an intimate fine-dining restaurant inside a luxury mall at night, curved deep indigo velvet banquettes, round tables with white linen and small candle lamps, brass pendant lights glowing warm amber, a softly lit bar along the back wall, a few elegantly dressed diners softly blurred, tall glass windows showing a deep blue evening sky. Wide-angle interior photography, photorealistic, warm and inviting, subtle film grain, no text, no signage, no logos, no watermark. |
| `outlets/burmaburma_4.png` | 4:5 | Vertical 4:5 food photograph of a bowl of Burmese khow suey, coconut noodle curry with crispy toppings, lime and chilli on the side, beside a small glass of golden tea, on a teak wood table, woven bamboo lamp glowing softly behind, warm side light, steam rising. Editorial food photography, photorealistic, no text, no logos. |
| `outlets/mainlandchina_4.png` | 4:5 | Vertical 4:5 food photograph of an open bamboo steamer basket of translucent dim sum dumplings with steam rising, chopsticks resting on the rim, a small dish of chilli oil, dark lacquered table, soft red lantern glow blurred in the background. Editorial food photography, photorealistic, no text, no logos. |
| `outlets/bbqnation_4.png` | 4:5 | Vertical 4:5 food photograph of sizzling skewers of paneer tikka and grilled vegetables on a live charcoal grill set into a dining table, glowing embers and light smoke, a hand turning one skewer, warm dramatic light. Editorial food photography, photorealistic, no text, no logos. |
| `outlets/social_4.png` | 4:5 | Vertical 4:5 photograph of a loaded gourmet burger with fries and a tall iced cocktail on a wooden bar counter, exposed brick wall and warm Edison bulbs blurred behind, a soft amber neon glow in the background with no readable words. Editorial food photography, photorealistic, no text, no signage, no logos. |
| `outlets/pizzaexpress_4.png` | 4:5 | Vertical 4:5 food photograph of a thin-crust margherita pizza with fresh basil and bubbling mozzarella on a dark wooden board, a glowing wood-fired oven blurred in the background, a glass of sparkling water beside it, warm light. Editorial food photography, photorealistic, no text, no logos. |
| `outlets/starbucks_4.png` | 4:5 | Vertical 4:5 photograph of a ceramic cup of cappuccino with rosetta latte art on a saucer, a butter croissant beside it on a marble café table, warm pendant lights and dark wood shelves softly blurred behind. Café lifestyle photography, photorealistic, plain unbranded cup, no text, no logos. |
| `outlets/theobroma_4.png` | 4:5 | Vertical 4:5 photograph of a glossy chocolate brownie and a slice of layered chocolate cake on a small cream porcelain plate with a silver fork, a patisserie glass display with pastries softly blurred behind, chocolate brown and cream tones, warm spotlight. Editorial dessert photography, photorealistic, no text, no logos. |
| `outlets/haagendazs_4.png` | 4:5 | Vertical 4:5 photograph of a luxurious ice cream sundae in a tall glass, scoops of vanilla, chocolate and berry ice cream with chocolate sauce dripping, a crisp wafer and a few fresh berries, burgundy and gold parlour interior softly blurred behind. Editorial dessert photography, photorealistic, plain unbranded glass, no text, no logos. |

### 2.6 Entertainment (home page slider): 4 images, all **21:9**

Each is a slide, e.g. 2520x1080. The heading and text sit on the **left third**, so keep the main subject in the **right half** and leave the left side calm and darker. On phones the slide is cropped to 4:5 around the centre, so keep the subject near the middle-right, not at the far edge.

| File | AR | Prompt |
|---|---|---|
| `play_cinema.png` | 21:9 | Ultra-wide 21:9 photograph of a premium luxury cinema auditorium seen from the back rows, rows of deep navy velvet reclining seats with warm amber step lights, a giant glowing blank screen on the right half of the frame, a soft projector beam with floating dust cutting through the darkness, the left side of the frame in deep shadow. Cinematic interior photography, photorealistic, subtle film grain, no text on the screen, no logos, no signage, no watermark. |
| `play_bowling.png` | 21:9 | Ultra-wide 21:9 photograph of a stylish boutique bowling lounge at night, glossy wooden lanes glowing with soft amber and indigo light running towards the pins on the right half of the frame, a polished bowling ball mid-roll on the nearest lane, low velvet lounge seating and warm pendant lights, the left side darker and calm. Interior lifestyle photography, photorealistic, subtle film grain, no text, no scoreboards with numbers, no logos, no watermark. |
| `play_gaming.png` | 21:9 | Ultra-wide 21:9 photograph of a sleek VR and gaming lounge, an adult young man in his twenties wearing a VR headset reaching out with one hand, standing on the right half of the frame, lit by warm amber and deep indigo light, softly glowing unbranded arcade cabinets blurred behind him, the left side of the frame dark and moody. Cinematic lifestyle photography, photorealistic, subtle film grain, no text, no logos, no screens with readable content, no watermark. |
| `play_kids.png` | 21:9 | Ultra-wide 21:9 photograph of a joyful premium indoor kids' play zone, soft sculptural climbing shapes and a gentle slide in cream, sand and pastel indigo, warm natural light, two young children playing happily seen from a distance with their backs or sides to the camera, softly blurred in motion, placed on the right half of the frame, the left side calm and open. Family lifestyle photography, photorealistic, wholesome and safe, no faces in close-up, no text, no logos, no watermark. |

### 2.7 Events: 4 images, all **3:2**

| File | Prompt |
|---|---|
| `event_runway.png` | Fashion show runway set up in the ground-floor mall atrium, models walking, audience on both sides, dramatic spotlights, the oval atrium levels filled with watching people. STYLE. |
| `event_music.png` | Live acoustic music performance on a small stage beside the atrium fountain, warm string lights, a crowd enjoying the evening. STYLE. |
| `event_festival.png` | Mall atrium decorated for a festival with thousands of hanging warm lanterns and lights suspended from the glass roof, magical and festive, shoppers looking up. STYLE. |
| `event_art.png` | Large immersive light-art installation in the mall atrium, glowing suspended sculpture of amber and indigo light, visitors photographing it, gallery mood. STYLE. |

### 2.8 Brand wall (hover images): 12 images, all **4:5**

> **Optional:** you can skip these 12 if you deliver the outlet sets in section 4, because the brand wall can reuse the outlet photos.

Storefronts and products only, **no logos**:

| File | Prompt |
|---|---|
| `store_sneakers.png` | Minimal sneaker store interior, rows of trainers on backlit floating shelves, concrete and bronze. STYLE. |
| `store_watches.png` | Luxury watch boutique interior, glass vitrines, dark wood, warm spotlights. STYLE. |
| `store_perfume.png` | Perfume boutique, rows of glass fragrance bottles glowing on travertine shelves. STYLE. |
| `store_books.png` | Beautiful bookstore with floor-to-ceiling wooden shelves and a reading nook, warm lamps. STYLE. |
| `store_eyewear.png` | Eyewear boutique, sunglasses displayed on a sculptural wall, clean and bright with amber accents. STYLE. |
| `store_jewellery.png` | Gold jewellery store, necklaces and bangles in glowing velvet cases. STYLE. |
| `store_denim.png` | Denim store, stacks of folded indigo jeans on raw wooden tables, industrial lights. STYLE. |
| `store_tech.png` | Premium electronics store, laptops and phones on pale wood tables, bright and minimal. STYLE. |
| `store_home.png` | Home décor store, ceramics, linen and sculptural lamps arranged artfully. STYLE. |
| `store_beauty.png` | Cosmetics boutique with mirrored counters and lipsticks in neat rows, soft glamorous light. STYLE. |
| `store_coffee.png` | Specialty coffee bar inside a mall, espresso machine, barista pouring latte art, warm wood. STYLE. |
| `store_florist.png` | Florist kiosk overflowing with fresh flowers in buckets, warm light, mall walkway behind. STYLE. |

### 2.9 Plan your visit: 2 images

| File | AR | Prompt |
|---|---|---|
| `visit_entrance.png` | 16:9 | Grand main entrance of the mall at blue hour seen from the plaza, tall travertine and bronze fins, glass doors glowing amber, a palm-lined drop-off with a car arriving, inviting. MALL_DNA. STYLE. |
| `visit_parking.png` | 16:9 | Clean modern underground parking with warm amber wayfinding light strips, polished concrete, a luxury car parked, calm and premium. STYLE. |

### 2.10 Footer: 1 image

| File | AR | Prompt |
|---|---|---|
| `footer_night.png` | 21:9 | Ultra-wide night photograph of the mall from across a reflecting plaza pool, the whole building glowing amber like a lantern, its glass atrium roof shining, mirror-perfect reflection in the water, deep indigo night sky, calm, majestic, plenty of empty sky at the top for a giant wordmark. MALL_DNA. STYLE. |

---

### 2.11 Hospitality (Kronic City Hotel): 6 images

| File | AR | Prompt |
|---|---|---|
| `hotel_hero.png` | 16:9 | Wide 16:9 architectural photograph at blue hour of a slender, elegant twelve-storey five-star hotel tower rising beside a low luxury shopping mall, the tower clad in vertical pale travertine fins and brushed bronze louvres with floor-to-ceiling glass glowing warm amber from inside, a glass-edged rooftop infinity pool glowing soft turquoise at the top with a few lounge lights, a calm lake in the foreground reflecting the lit tower, palm trees and a softly lit arrival drive at its base, gentle city lights and low hills on the horizon under a deep navy-indigo sky. The tower stands in the centre-right of the frame and fills the upper two thirds; the bottom third is calm dark water and shoreline with no important detail. Shot from across the lake at eye level with a 35mm lens, photorealistic, refined luxury mood, subtle film grain, natural high dynamic range, no text, no signage, no hotel name, no logos, no watermark. |
| `hotel_room.png` | 3:2 | Horizontal 3:2 interior photograph of a calm luxury hotel suite at blue hour, a king bed with crisp ivory linen and a folded champagne throw, a walnut headboard wall and pale travertine bedside tables with warm brass lamps, a full floor-to-ceiling window wall showing a calm lake reflecting city lights and low hills under a deep indigo sky, soft warm interior glow, nobody in the room. Interior photography, 24mm lens, photorealistic, refined and serene, subtle film grain, no text, no logos, no artwork with writing, no watermark. |
| `hotel_spa.png` | 3:2 | Horizontal 3:2 photograph of a rooftop infinity pool at a luxury hotel at blue hour, still turquoise water lit softly from below, its glass edge meeting the view of a calm lake and glittering city lights far below, a few cream sun loungers with folded towels and lit candle lanterns along a travertine deck, a warm candle-lit spa pavilion with wooden screens glowing on one side, deep indigo sky. Architectural lifestyle photography, photorealistic, serene, subtle film grain, nobody in the water, no text, no logos, no watermark. |
| `hotel_banquet.png` | 3:2 | Horizontal 3:2 photograph of a grand hotel ballroom set for an Indian wedding reception before guests arrive, round tables with ivory linen, gold chargers and tall white floral centrepieces, cascades of marigold and white flowers framing a softly lit stage, crystal chandeliers glowing warm amber, polished floor reflecting the light. Event interior photography, wide angle, photorealistic, elegant and festive, subtle film grain, nobody in frame, no text, no names on signs or screens, no logos, no watermark. |
| `hotel_pool.png` | 4:5 | Rooftop infinity pool at blue hour, loungers, the edge of the pool merging with a view of a lake and hills, warm lanterns. STYLE. |
| `hotel_lobby.png` | 3:2 | Double-height hotel lobby with travertine walls, a bronze sculptural chandelier, a reception desk in onyx glowing from within, a guest checking in, soft blur. STYLE. |

---

## 4. Outlet photo sets (5 photos each, 27 outlets = 135 images)

Every outlet page has a gallery slider, so each outlet needs **5 photos**. To keep this fast, use **one shot list per outlet type** and add that outlet's **look line**.

### How to build each prompt

```
[SHOT prompt from the list below], [LOOK line of the outlet]. STYLE.
```

Example (Zara, shot 2):
> *Wide interior of the store seen from the entrance, the full depth of the space visible, minimal white-and-concrete fashion store with tall racks of monochrome clothing, black and stone tones, gallery-like spacing, cool white light. STYLE.*

**Never ask for logos or brand names in the image.** The site sets each brand name in type, which looks cleaner and avoids AI garbling the text. AI photos of real brands are fine for a concept or pitch; for a public launch, use the brands' official photos with their permission.

**Filenames:** `<outlet>_1.png` … `<outlet>_5.png`, e.g. `zara_1.png`. Put them in `assets/images/outlets/`.

### Shot lists

**SHOP and LUXURY outlets** (1 = 16:9, 2 = 3:2, 3 = 4:5, 4 = 4:5, 5 = 3:2)
1. Storefront seen from the mall walkway at dusk, glass shopfront glowing warm, a blank softly glowing sign panel above, a shopper passing by, softly blurred
2. Wide interior of the store seen from the entrance, the full depth of the space visible
3. Close-up product still life on a display table or shelf
4. A styled mannequin, display wall or vitrine, editorial composition
5. A shopper browsing inside, seen from behind or side, natural and candid, face not prominent

**DINE outlets** (1 = 16:9, 2 = 3:2, 3 = 1:1, 4 = 4:5, 5 = 3:2). Shot 4 is also the cover on the outlet's directory card.
1. The restaurant's entrance and frontage from the mall walkway, warm and inviting
2. Wide interior with tables and ambience, diners softly blurred
3. Overhead or 45-degree shot of a signature dish
4. Close-up of a second dish or drink being served or poured
5. Chef, barista or open-kitchen moment, action, steam or flame

**FUN outlets** (1 = 16:9, 2 = 3:2, 3 = 4:5, 4 = 4:5, 5 = 3:2)
1. The venue's entrance from the mall walkway, glowing and exciting
2. Wide interior of the venue in action
3. Close-up detail of the activity (equipment, screen, game, ball, ticket)
4. People enjoying themselves, candid, mid-action, softly blurred
5. Lounge, waiting area or snack counter of the venue

### LOOK lines

**Shop**

| Outlet (file prefix) | LOOK line |
|---|---|
| Zara (`zara`) | minimal white-and-concrete fashion store with tall racks of monochrome clothing, black and stone tones, gallery-like spacing, cool white light |
| H&M (`hm`) | bright, airy high-street fashion store, colourful seasonal collection on long rails, light wood and white, friendly energy |
| Uniqlo (`uniqlo`) | clean Japanese casualwear store, perfectly folded stacks of knitwear and tees in a rainbow of colours on white shelving, precise grid |
| Levi's (`levis`) | denim store with stacks of folded indigo jeans on reclaimed wooden tables, exposed brick, industrial pendant lights, warm and rugged |
| Fabindia (`fabindia`) | Indian handloom store, block-printed cotton kurtas and textiles in indigo, madder red and ochre, carved wooden shelves, brass lamps, artisanal warmth |
| Nike (`nike`) | dynamic sportswear store, sneaker wall with backlit floating shelves, performance apparel, concrete and orange-amber accents, energetic |
| Adidas (`adidas`) | modern sports and lifestyle store, three-stripe-free track jackets and trainers on display, black, white and bold graphic wall, clean |
| Apple (`apple`) | serene electronics store, long pale wooden tables with laptops, phones and tablets, glass facade, soft even daylight, white minimalism |
| Sephora (`sephora`) | glamorous beauty store, black-and-white striped interior accents, glowing mirrored counters, rows of makeup and perfume bottles |
| Tanishq (`tanishq`) | luxurious Indian jewellery showroom, gold necklaces, bangles and bridal sets in glowing maroon-velvet cases, warm gold light, rich and festive |

**Luxury**

| Outlet | LOOK line |
|---|---|
| Louis Vuitton (`lv`) | ultra-luxury maison boutique, monogram-free cognac leather trunks and handbags on travertine plinths, warm gallery spotlights, hushed elegance |
| Gucci (`gucci`) | eclectic luxury boutique, deep green velvet, brass and patterned marble floors, statement handbags and loafers, maximalist glamour |
| Rolex (`rolex`) | exclusive watch boutique, dark green and gold interior, watches in glass vitrines lit like jewels, polished wood, quiet prestige |
| Tiffany & Co. (`tiffany`) | luminous jewellery boutique in soft robin-egg-blue and white, diamond rings and necklaces sparkling in vitrines, airy and romantic |

**Dine**

| Outlet | LOOK line |
|---|---|
| Starbucks (`starbucks`) | warm coffeehouse with dark wood, green accents and pendant lights, latte art, pastries in a glass case, cosy chatter |
| Theobroma (`theobroma`) | elegant patisserie café, glossy brownies, cakes and croissants in a glass display, chocolate brown and cream interior |
| Mainland China (`mainlandchina`) | refined Chinese restaurant, dark lacquer and red lantern accents, dim sum baskets steaming, Peking duck, wok fire |
| Barbeque Nation (`bbqnation`) | lively grill restaurant with live barbecue grills built into the tables, skewers sizzling, families celebrating, warm glow |
| SOCIAL (`social`) | buzzing industrial café-bar, exposed brick and pipes, neon accents, cocktails and loaded burgers, young crowd |
| Burma Burma (`burmaburma`) | serene Burmese tea-house restaurant, teak wood, woven lamps and tea jars, khow suey bowls and tea leaf salad |
| PizzaExpress (`pizzaexpress`) | stylish pizzeria with black-and-white checker floor, a glowing wood-fired oven, thin-crust pizzas, Italian warmth |
| Häagen-Dazs (`haagendazs`) | luxurious ice cream parlour, burgundy and gold, glossy scoops in waffle cones, chocolate-dipped sundaes |

**Fun**

| Outlet | LOOK line |
|---|---|
| PVR INOX (`pvrinox`) | premium luxury multiplex, plush navy recliners, a giant glowing screen, projector beam, popcorn counter in gold light |
| Timezone (`timezone`) | vibrant arcade, rows of glowing game machines, air hockey, racing simulators, neon purple and amber |
| Smaaash (`smaaash`) | futuristic VR and sports-simulation arena, VR headsets, cricket simulator nets, glowing screens, high energy |
| Funcity (`funcity`) | colourful, safe indoor kids' play zone, soft play structures, slides and ball pool, happy children, bright cheerful light |
| Blu O (`bluo`) | boutique bowling alley with glowing blue-and-amber lanes, a bowling ball mid-roll, lounge seating, retro-modern |

---

## 5. Checklist and delivery

| Group | Count |
|---|---|
| Hero keyframes | 4 |
| Hero clips | 3 (+3 optional loops) |
| Manifesto | 2 |
| Floors | 6 |
| Fashion | 7 |
| Luxury | 3 |
| Dine | 6 |
| Entertainment | 4 |
| Events | 4 |
| Brand wall | 12 (optional, can reuse outlet photos) |
| Visit | 2 |
| Footer | 1 |
| Hospitality | 6 |
| Outlet sets | 27 × 5 = 135 |
| **Total images** | **about 180** (168 if you skip the brand wall) |

**Put them here:**

```
D:\mall_website\assets\video\            ← clipA/B/C (+ loops)
D:\mall_website\assets\frames\           ← only if you cut frames yourself
D:\mall_website\assets\images\           ← section images (filenames above)
D:\mall_website\assets\images\outlets\   ← zara_1.png … bluo_5.png
```

**Priority order** (I can start building as soon as the hero is in; missing images show as tasteful placeholders until you drop them in):
1. Hero clips
2. Floors (6) + Footer + Visit
3. Outlet sets: start with 1 per category (e.g. Zara, Starbucks, PVR INOX) so the outlet page can be finished
4. Fashion, Dine, Fun, Hospitality
5. Remaining outlets
