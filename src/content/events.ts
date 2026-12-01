/** Illustrative programme for the pitch. Dates are relative to the season, not real bookings. */
export type Event = { slug: string; title: string; when: string; where: string; text: string; image: string; tag: string };

export const events: Event[] = [
  { slug: "lanterns", title: "A thousand lanterns", when: "Through December", where: "Atrium, all floors", tag: "Festive", image: "event_festival",
    text: "Two thousand warm lights hang from the glass dome for the festive season. Best seen at dusk from the Level 3 balcony." },
  { slug: "runway", title: "Kronic Fashion Week", when: "Fri 12 – Sun 14 Dec · 7 pm", where: "Ground floor, by the fountain", tag: "Fashion", image: "event_runway",
    text: "Three nights of runway shows from Zara, Fabindia and young Kolhapur designers, with the atrium as the front row." },
  { slug: "unplugged", title: "Lakeside Unplugged", when: "Every Saturday · 8 pm", where: "Sky Terrace", tag: "Music", image: "event_music",
    text: "Acoustic sets on the rooftop with the lake behind the stage. Free entry, food from SOCIAL and Burma Burma." },
  { slug: "light", title: "Kolhapur in Light", when: "Until 31 Jan", where: "Atrium, Level 1", tag: "Art", image: "event_art",
    text: "A suspended light sculpture inspired by the Panchganga river, made with local artists and craftspeople." },
];

export const stories = [
  { title: "Five Kolhapuri chappal makers, one new collection", text: "How Fabindia worked with Kolhapur's own craftspeople for its festive edit.", image: "fashion_05", href: "/shop/fabindia" },
  { title: "Where to eat on the Sky Terrace", text: "A rooftop guide, from bubble tea at sunset to a late table at SOCIAL.", image: "floor_5_terrace", href: "/dine" },
  { title: "The making of the dome", text: "2,400 glass panes, one diagrid, and the lake light that runs through it all day.", image: "manifesto_detail", href: "/about" },
];
