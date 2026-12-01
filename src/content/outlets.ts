import type { Floor } from "./site";

/**
 * Outlets. Brand names are real; photos are AI-generated without logos, and phone, WhatsApp
 * and email details are illustrative pitch content routed through the mall's own domain.
 * Shaped so it can move to a CMS (e.g. Sanity) later without touching the pages.
 */
export type Kind = "shop" | "dine" | "fun";
export type Hours = { days: string; open: string; close: string }[];
export type Extra =
  | { type: "menu"; title: string; items: { name: string; note: string; price: string }[] }
  | { type: "collection"; title: string; items: { name: string; note: string; price: string }[] }
  | { type: "shows"; title: string; items: { name: string; note: string; price: string }[] };

export type Outlet = {
  slug: string;
  name: string;
  kind: Kind;
  /** filter key, see categories below */
  category: string;
  label: string;
  luxury?: boolean;
  floor: Floor;
  unit: string;
  blurb: string;
  about: string[];
  highlights: string[];
  hours?: Hours;
  phone: string;
  whatsapp?: string;
  instagram?: string;
  website?: string;
  price?: "₹" | "₹₹" | "₹₹₹" | "₹₹₹₹";
  exp?: string[];
  occasions?: string[];
  entrance: string;
  parking: string;
  offer?: { title: string; detail: string };
  extra?: Extra;
};

export const categories: Record<Kind, { key: string; label: string }[]> = {
  shop: [
    { key: "fashion", label: "Fashion" },
    { key: "ethnic", label: "Ethnic & Handloom" },
    { key: "sports", label: "Sports" },
    { key: "beauty", label: "Beauty" },
    { key: "jewellery", label: "Watches & Jewellery" },
    { key: "tech", label: "Electronics" },
    { key: "luxury", label: "Luxury" },
  ],
  dine: [
    { key: "indian", label: "Indian" },
    { key: "asian", label: "Pan-Asian" },
    { key: "italian", label: "Italian" },
    { key: "grill", label: "Grills & BBQ" },
    { key: "cafe", label: "Cafés & Bakeries" },
    { key: "dessert", label: "Desserts" },
  ],
  fun: [
    { key: "cinema", label: "Cinema" },
    { key: "gaming", label: "Gaming & VR" },
    { key: "bowling", label: "Bowling" },
    { key: "kids", label: "Kids" },
  ],
};

const MALL: Hours = [{ days: "Mon – Thu", open: "10:30", close: "22:00" }, { days: "Fri – Sun", open: "10:30", close: "23:00" }];
const LATE: Hours = [{ days: "Mon – Thu", open: "11:00", close: "23:30" }, { days: "Fri – Sun", open: "11:00", close: "00:00" }];
const CAFE: Hours = [{ days: "Every day", open: "09:00", close: "23:00" }];

let n = 0;
/** illustrative numbers on the mall's own exchange */
const tel = () => `+91 231 266 ${String(1100 + n++ * 7).padStart(4, "0")}`;

export const outlets: Outlet[] = [
  // ───────── Shop · Level 1 Fashion
  {
    slug: "zara", name: "Zara", kind: "shop", category: "fashion", label: "Women · Men · Kids",
    floor: "L1", unit: "L1-04", occasions: ["her", "him", "college", "travel"],
    blurb: "The new season in stone, black and sharp tailoring, across a double-height flagship.",
    about: [
      "Zara's Kolhapur flagship spreads over two levels of the fashion floor, with womenswear, menswear and kids under one glass front facing the atrium.",
      "New pieces land twice a week. The fitting rooms are large, the self-checkout is quick, and online orders can be collected and returned here.",
    ],
    highlights: ["Click & collect", "Self-checkout", "Accepts Kronic City Gift Card", "Wheelchair access"],
    phone: tel(), instagram: "https://instagram.com/zara", website: "https://www.zara.com/in/",
    entrance: "North entrance, escalator to L1", parking: "P1, Fashion parking",
    offer: { title: "Members' preview", detail: "Early access to the new collection for Kronic Club members, every first Thursday." },
    extra: { type: "collection", title: "In store now", items: [
      { name: "Double-breasted wool blazer", note: "Stone", price: "₹6,990" },
      { name: "Wide-leg pleated trousers", note: "Black", price: "₹3,590" },
      { name: "Satin slip dress", note: "Champagne", price: "₹4,290" },
      { name: "Leather loafers", note: "Men", price: "₹5,990" },
    ] },
  },
  {
    slug: "hm", name: "H&M", kind: "shop", category: "fashion", label: "Women · Men · Kids · Home",
    floor: "L1", unit: "L1-11", occasions: ["her", "him", "college", "birthday"],
    blurb: "Bright, easy, everyday fashion and a small H&M Home corner by the escalators.",
    about: [
      "H&M fills the corner of Level 1 with seasonal collections, wardrobe basics and denim for the whole family.",
      "Bring old clothes to the garment-collecting box at the till and get a voucher for your next visit.",
    ],
    highlights: ["Garment recycling", "Kids' section", "Accepts Kronic City Gift Card"],
    phone: tel(), instagram: "https://instagram.com/hm", website: "https://www2.hm.com/en_in/",
    entrance: "North entrance, escalator to L1", parking: "P1, Fashion parking",
    offer: { title: "Recycle & save", detail: "Drop a bag of old clothes and get ₹250 off a purchase of ₹1,500 or more." },
    extra: { type: "collection", title: "In store now", items: [
      { name: "Linen-blend shirt", note: "Sand", price: "₹1,999" },
      { name: "Relaxed jeans", note: "Light wash", price: "₹2,299" },
      { name: "Ribbed knit top", note: "Cream", price: "₹999" },
    ] },
  },
  {
    slug: "uniqlo", name: "Uniqlo", kind: "shop", category: "fashion", label: "LifeWear · Women · Men",
    floor: "L1", unit: "L1-18", occasions: ["him", "her", "travel"],
    blurb: "Japanese LifeWear: AIRism, HEATTECH and perfectly folded walls of colour.",
    about: [
      "Uniqlo's simple, well-made basics are arranged in a calm grid of colour on Level 1.",
      "Free alterations on trousers are ready in about an hour, enough time for lunch upstairs.",
    ],
    highlights: ["Free trouser hemming", "Self-checkout", "Accepts Kronic City Gift Card"],
    phone: tel(), instagram: "https://instagram.com/uniqlo", website: "https://www.uniqlo.com/in/",
    entrance: "North entrance, escalator to L1", parking: "P1, Fashion parking",
    extra: { type: "collection", title: "In store now", items: [
      { name: "AIRism cotton oversized tee", note: "12 colours", price: "₹990" },
      { name: "Smart ankle pants", note: "Navy", price: "₹2,490" },
      { name: "Ultra light down jacket", note: "Packable", price: "₹4,990" },
    ] },
  },
  {
    slug: "levis", name: "Levi's", kind: "shop", category: "fashion", label: "Denim · Women · Men",
    floor: "L1", unit: "L1-23", occasions: ["him", "her", "college"],
    blurb: "The 501 and everything after, with a tailor shop to make it yours.",
    about: [
      "Levi's brings its full denim range to Level 1, from the original 501 to new relaxed fits.",
      "The in-store Tailor Shop does hemming, patches and custom embroidery while you wait.",
    ],
    highlights: ["Tailor Shop", "Embroidery", "Accepts Kronic City Gift Card"],
    phone: tel(), instagram: "https://instagram.com/levis_in", website: "https://levi.in/",
    entrance: "North entrance, escalator to L1", parking: "P1, Fashion parking",
    offer: { title: "Free hemming", detail: "Complimentary hemming on any full-price jeans this month." },
  },
  {
    slug: "fabindia", name: "Fabindia", kind: "shop", category: "ethnic", label: "Handloom · Kurtas · Home",
    floor: "L1", unit: "L1-30", occasions: ["festive", "wedding", "her", "him"],
    blurb: "Hand-block prints, handloom cottons and festive kurtas made with Indian crafts.",
    about: [
      "Fabindia's handloom clothing and home textiles fill a warm, wood-lined store at the end of Level 1.",
      "Its festive edit arrives each Diwali and wedding season, along with Kolhapuri-inspired accessories.",
    ],
    highlights: ["Festive edit", "Home textiles", "Gift wrapping"],
    phone: tel(), instagram: "https://instagram.com/fabindiaofficial", website: "https://www.fabindia.com/",
    entrance: "North entrance, escalator to L1", parking: "P1, Fashion parking",
    offer: { title: "Festive edit", detail: "15% off festive kurtas and sarees for Kronic Club members." },
  },
  // ───────── Shop · Level 2 Lifestyle & Tech
  {
    slug: "nike", name: "Nike", kind: "shop", category: "sports", label: "Running · Training · Sneakers",
    floor: "L2", unit: "L2-02", occasions: ["him", "her", "birthday", "college"],
    blurb: "A sneaker wall, running gait analysis and the newest drops, on Level 2.",
    about: [
      "Nike's Kronic City store carries running, training and sportswear for women, men and kids.",
      "Book a free gait analysis on the treadmill and the team will match you to the right shoe.",
    ],
    highlights: ["Gait analysis", "Members' drops", "Accepts Kronic City Gift Card"],
    phone: tel(), instagram: "https://instagram.com/nike", website: "https://www.nike.com/in/",
    entrance: "East entrance, lifts to L2", parking: "P2, Lifestyle parking",
    extra: { type: "collection", title: "On the wall", items: [
      { name: "Pegasus 41", note: "Road running", price: "₹11,895" },
      { name: "Air Force 1 '07", note: "White", price: "₹7,495" },
      { name: "Dri-FIT training tee", note: "Black", price: "₹2,295" },
    ] },
  },
  {
    slug: "adidas", name: "Adidas", kind: "shop", category: "sports", label: "Originals · Performance",
    floor: "L2", unit: "L2-07", occasions: ["him", "her", "college"],
    blurb: "Originals classics and performance gear, from Sambas to cricket spikes.",
    about: [
      "Adidas pairs Originals streetwear with performance kit for running, football and cricket.",
      "Personalise jerseys with names and numbers at the counter.",
    ],
    highlights: ["Jersey printing", "Accepts Kronic City Gift Card"],
    phone: tel(), instagram: "https://instagram.com/adidasindia", website: "https://www.adidas.co.in/",
    entrance: "East entrance, lifts to L2", parking: "P2, Lifestyle parking",
  },
  {
    slug: "apple", name: "Apple", kind: "shop", category: "tech", label: "iPhone · Mac · iPad · Watch",
    floor: "L2", unit: "L2-12", occasions: ["birthday", "college", "him", "her"],
    blurb: "Try every iPhone, Mac and iPad, with setup help and free sessions.",
    about: [
      "A bright, open store on Level 2 with the full range of Apple devices on long wooden tables.",
      "Specialists help with setup, trade-ins and data transfer; weekend sessions cover photography and creativity.",
    ],
    highlights: ["Trade-in", "Setup help", "EMI options", "Weekend sessions"],
    phone: tel(), instagram: "https://instagram.com/apple", website: "https://www.apple.com/in/",
    entrance: "East entrance, lifts to L2", parking: "P2, Lifestyle parking",
    offer: { title: "Student pricing", detail: "Education pricing on Mac and iPad with a valid college ID." },
  },
  // ───────── Shop · Ground Beauty & Jewellery
  {
    slug: "sephora", name: "Sephora", kind: "shop", category: "beauty", label: "Makeup · Skincare · Fragrance",
    floor: "G", unit: "G-14", occasions: ["her", "birthday", "wedding"],
    blurb: "Makeup, skincare and fragrance, with free consultations and bridal trials.",
    about: [
      "Sephora's ground-floor store stocks more than a hundred brands of makeup, skincare and fragrance.",
      "Book a free mini-makeover or a bridal trial with the in-store artists.",
    ],
    highlights: ["Free mini-makeover", "Bridal trials", "Beauty Pass points"],
    phone: tel(), instagram: "https://instagram.com/sephoraindia", website: "https://www.sephora.in/",
    entrance: "Main entrance, ground floor", parking: "P1, Fountain parking",
    offer: { title: "Gift with purchase", detail: "A deluxe sample set with any purchase over ₹4,000." },
  },
  {
    slug: "tanishq", name: "Tanishq", kind: "shop", category: "jewellery", label: "Gold · Diamond · Bridal",
    floor: "G", unit: "G-20", occasions: ["wedding", "festive", "her"],
    blurb: "Gold, diamond and bridal jewellery, with a private lounge for wedding shopping.",
    about: [
      "Tanishq's showroom on the ground floor brings bridal collections, everyday gold and diamonds together.",
      "Families shopping for a wedding can book the private bridal lounge for an unhurried visit.",
    ],
    highlights: ["Bridal lounge", "Gold exchange", "Free gold-purity check"],
    phone: tel(), instagram: "https://instagram.com/tanishqjewellery", website: "https://www.tanishq.co.in/",
    entrance: "Main entrance, ground floor", parking: "P1, Fountain parking",
    offer: { title: "Making charges", detail: "Up to 20% off making charges on gold jewellery this festive season." },
  },
  // ───────── Luxury · Ground
  {
    slug: "lv", name: "Louis Vuitton", kind: "shop", category: "luxury", label: "Leather goods · Ready-to-wear", luxury: true,
    floor: "G", unit: "G-01", occasions: ["her", "him", "wedding"],
    blurb: "Leather goods, travel and ready-to-wear in a hushed double-height maison.",
    about: [
      "Louis Vuitton's maison faces the fountain with leather goods, trunks, shoes and ready-to-wear.",
      "Appointments come with a private salon and a dedicated client advisor.",
    ],
    highlights: ["By appointment", "Private salon", "Personalisation"],
    phone: tel(), instagram: "https://instagram.com/louisvuitton", website: "https://in.louisvuitton.com/",
    entrance: "Main entrance, luxury wing", parking: "P1, Valet",
  },
  {
    slug: "gucci", name: "Gucci", kind: "shop", category: "luxury", label: "Bags · Shoes · Ready-to-wear", luxury: true,
    floor: "G", unit: "G-03", occasions: ["her", "him"],
    blurb: "Velvet, brass and statement pieces, from loafers to the Jackie bag.",
    about: [
      "Gucci's boutique in the luxury wing carries handbags, shoes, ready-to-wear and eyewear.",
      "Client advisors can source pieces from other boutiques on request.",
    ],
    highlights: ["By appointment", "Sourcing on request"],
    phone: tel(), instagram: "https://instagram.com/gucci", website: "https://www.gucci.com/",
    entrance: "Main entrance, luxury wing", parking: "P1, Valet",
  },
  {
    slug: "rolex", name: "Rolex", kind: "shop", category: "luxury", label: "Official Rolex Retailer", luxury: true,
    floor: "G", unit: "G-05", occasions: ["him", "her", "wedding"],
    blurb: "An official retailer, with watches shown in a quiet green-and-gold salon.",
    about: [
      "The Rolex boutique presents Oyster Perpetual, Submariner, Datejust and more.",
      "Watch servicing is handled by certified watchmakers, and visits are by appointment.",
    ],
    highlights: ["Official retailer", "Servicing", "By appointment"],
    phone: tel(), website: "https://www.rolex.com/",
    entrance: "Main entrance, luxury wing", parking: "P1, Valet",
  },
  {
    slug: "tiffany", name: "Tiffany & Co.", kind: "shop", category: "luxury", label: "Diamonds · Engagement · Gifts", luxury: true,
    floor: "G", unit: "G-07", occasions: ["wedding", "her", "birthday"],
    blurb: "Engagement rings and the Blue Box, in a light-filled boutique.",
    about: [
      "Tiffany & Co. brings engagement rings, high jewellery and gifts to the luxury wing.",
      "Every purchase leaves in the Blue Box; engraving is available in store.",
    ],
    highlights: ["Engagement salon", "Engraving", "By appointment"],
    phone: tel(), instagram: "https://instagram.com/tiffanyandco", website: "https://www.tiffany.com/",
    entrance: "Main entrance, luxury wing", parking: "P1, Valet",
  },
  // ───────── Dine · Level 3 + Sky Terrace
  {
    slug: "burmaburma", name: "Burma Burma", kind: "dine", category: "asian", label: "Burmese · Vegetarian · Tea house",
    floor: "L3", unit: "L3-02", price: "₹₹₹", exp: ["date", "family"], hours: LATE,
    blurb: "A teak tea-house serving khow suey, tea-leaf salad and bubble teas.",
    about: [
      "Burma Burma serves an all-vegetarian Burmese menu in a calm room of teak, woven lamps and tea jars.",
      "Come for the khow suey and the samosa soup; stay for the tea menu and the coconut desserts.",
    ],
    highlights: ["All vegetarian", "Jain options", "Table reservations"],
    phone: tel(), instagram: "https://instagram.com/burmaburmaindia", website: "https://www.burmaburma.in/",
    entrance: "Lifts to L3, food hall side", parking: "P2, Dining parking",
    extra: { type: "menu", title: "Signatures", items: [
      { name: "Khow suey", note: "Coconut curry, egg noodles, fourteen toppings", price: "₹545" },
      { name: "Lahpet thoke", note: "Fermented tea-leaf salad", price: "₹395" },
      { name: "Samosa soup", note: "Burmese street classic", price: "₹325" },
      { name: "Avocado bubble tea", note: "With tapioca pearls", price: "₹295" },
    ] },
  },
  {
    slug: "mainlandchina", name: "Mainland China", kind: "dine", category: "asian", label: "Chinese · Dim sum",
    floor: "L3", unit: "L3-06", price: "₹₹₹", exp: ["family", "date"], hours: LATE,
    blurb: "Dim sum, wok-fired classics and Peking duck under red lanterns.",
    about: [
      "Mainland China's Kronic City restaurant serves Cantonese, Sichuan and Hunan dishes in a dark-lacquer dining room.",
      "The weekend dim sum lunch is the one to book.",
    ],
    highlights: ["Weekend dim sum", "Private dining room", "Table reservations"],
    phone: tel(), instagram: "https://instagram.com/mainlandchinaindia", website: "https://www.mainlandchinaindia.com/",
    entrance: "Lifts to L3, food hall side", parking: "P2, Dining parking",
    offer: { title: "Dim sum lunch", detail: "Unlimited dim sum, Saturday and Sunday 12–4 pm, ₹1,195 per person." },
    extra: { type: "menu", title: "Signatures", items: [
      { name: "Crystal vegetable dumplings", note: "Steamed, four pieces", price: "₹425" },
      { name: "Peking duck", note: "Pancakes, cucumber, hoisin", price: "₹1,450" },
      { name: "Kung pao chicken", note: "Sichuan peppers, cashews", price: "₹595" },
    ] },
  },
  {
    slug: "bbqnation", name: "Barbeque Nation", kind: "dine", category: "grill", label: "Live grill · Buffet",
    floor: "L3", unit: "L3-10", price: "₹₹", exp: ["family"], hours: LATE,
    blurb: "Grills built into every table, and a buffet that never stops.",
    about: [
      "Barbeque Nation's live-grill tables let you cook skewers right in front of you, followed by a full buffet.",
      "It is a favourite for birthdays: tell the team when you book.",
    ],
    highlights: ["Live grills", "Birthday celebrations", "Veg and non-veg"],
    phone: tel(), instagram: "https://instagram.com/barbequenation", website: "https://www.barbequenation.com/",
    entrance: "Lifts to L3, food hall side", parking: "P2, Dining parking",
    offer: { title: "Weekday lunch", detail: "Weekday lunch buffet from ₹699, Monday to Thursday." },
  },
  {
    slug: "social", name: "SOCIAL", kind: "dine", category: "grill", label: "Café · Bar · Workspace",
    floor: "L5", unit: "Sky Terrace", price: "₹₹", exp: ["bar", "rooftop", "date"], hours: LATE,
    blurb: "A buzzing café-bar on the Sky Terrace: work by day, the city's living room by night.",
    about: [
      "SOCIAL takes the corner of the Sky Terrace with an industrial room that opens onto the lake view.",
      "Laptops and coffee by day; cocktails, loaded burgers and DJ nights after dark.",
    ],
    highlights: ["Rooftop seating", "Wi-Fi workspace", "DJ nights", "21+ after 9 pm"],
    phone: tel(), instagram: "https://instagram.com/socialoffline", website: "https://socialoffline.in/",
    entrance: "Lifts to L5, Sky Terrace", parking: "P2, Dining parking",
    extra: { type: "menu", title: "Signatures", items: [
      { name: "Butter chicken bao", note: "Two pieces", price: "₹395" },
      { name: "Loaded nachos", note: "To share", price: "₹445" },
      { name: "Long Island iced tea", note: "In a bucket", price: "₹795" },
    ] },
  },
  {
    slug: "pizzaexpress", name: "PizzaExpress", kind: "dine", category: "italian", label: "Pizza · Italian",
    floor: "L3", unit: "L3-14", price: "₹₹", exp: ["family", "date", "quick"], hours: LATE,
    blurb: "Thin-crust pizza from a glowing oven, under a checkerboard floor.",
    about: [
      "PizzaExpress brings its Romana thin crust and dough balls to a stylish room overlooking the atrium.",
      "Kids eat from their own menu and can make their own pizza on weekends.",
    ],
    highlights: ["Kids' pizza-making", "Vegan options", "Atrium view"],
    phone: tel(), instagram: "https://instagram.com/pizzaexpressindia", website: "https://www.pizzaexpress.in/",
    entrance: "Lifts to L3, atrium side", parking: "P2, Dining parking",
  },
  {
    slug: "starbucks", name: "Starbucks", kind: "dine", category: "cafe", label: "Coffee · Café",
    floor: "G", unit: "G-30", price: "₹₹", exp: ["quick", "date"], hours: CAFE,
    blurb: "Coffee by the fountain, open before the mall and long after.",
    about: [
      "The ground-floor Starbucks opens onto the fountain, with a terrace of tables under the olive trees.",
      "Order ahead on the app and collect at the counter.",
    ],
    highlights: ["Opens 9 am", "Order ahead", "Fountain seating"],
    phone: tel(), instagram: "https://instagram.com/starbucksindia", website: "https://www.starbucks.in/",
    entrance: "Main entrance, ground floor", parking: "P1, Fountain parking",
  },
  {
    slug: "theobroma", name: "Theobroma", kind: "dine", category: "cafe", label: "Patisserie · Café",
    floor: "L3", unit: "L3-20", price: "₹₹", exp: ["quick", "family"], hours: CAFE,
    blurb: "The famous brownies, celebration cakes and buttery croissants.",
    about: [
      "Theobroma's patisserie on Level 3 bakes brownies, cakes, breads and savoury bakes through the day.",
      "Celebration cakes can be ordered a day ahead and collected at the counter.",
    ],
    highlights: ["Cake pre-orders", "Eggless options"],
    phone: tel(), instagram: "https://instagram.com/theobromapatisserie", website: "https://theobroma.in/",
    entrance: "Lifts to L3, food hall side", parking: "P2, Dining parking",
    extra: { type: "menu", title: "Signatures", items: [
      { name: "Overload brownie", note: "The classic", price: "₹145" },
      { name: "Truffle cake", note: "Half kg, order a day ahead", price: "₹995" },
      { name: "Almond croissant", note: "Baked every morning", price: "₹215" },
    ] },
  },
  {
    slug: "haagendazs", name: "Häagen-Dazs", kind: "dine", category: "dessert", label: "Ice cream · Desserts",
    floor: "L3", unit: "L3-24", price: "₹₹", exp: ["date", "quick"], hours: LATE,
    blurb: "Glossy scoops, waffle cones and sundaes in burgundy and gold.",
    about: [
      "Häagen-Dazs serves its ice creams by the scoop, in sundaes and as ice cream cakes.",
      "Belgian chocolate and salted caramel are the ones to try.",
    ],
    highlights: ["Ice cream cakes", "Takeaway pints"],
    phone: tel(), instagram: "https://instagram.com/haagendazs_in", website: "https://www.haagen-dazs.co.in/",
    entrance: "Lifts to L3, atrium side", parking: "P2, Dining parking",
    offer: { title: "Two scoops", detail: "A second scoop at half price, weekdays after 6 pm." },
  },
  // ───────── Fun · Level 4
  {
    slug: "pvrinox", name: "PVR INOX", kind: "fun", category: "cinema", label: "7 screens · LUXE · IMAX",
    floor: "L4", unit: "L4-01", price: "₹₹", hours: [{ days: "Every day", open: "09:30", close: "02:00" }],
    blurb: "Seven screens, a recliner-only LUXE hall and IMAX sound.",
    about: [
      "PVR INOX's multiplex takes most of Level 4, with seven screens including a LUXE hall of plush recliners and an IMAX auditorium.",
      "Order gourmet food to your seat, or book the whole hall for a private screening.",
    ],
    highlights: ["IMAX", "LUXE recliners", "Food to your seat", "Private screenings"],
    phone: tel(), instagram: "https://instagram.com/pvrcinemas_official", website: "https://www.pvrcinemas.com/",
    entrance: "Lifts to L4, cinema lobby", parking: "P3, Cinema parking",
    extra: { type: "shows", title: "Ways to watch", items: [
      { name: "IMAX", note: "Laser projection, 12-channel sound", price: "from ₹450" },
      { name: "LUXE", note: "Recliners, butler service", price: "from ₹900" },
      { name: "Classic", note: "Five screens", price: "from ₹220" },
    ] },
  },
  {
    slug: "timezone", name: "Timezone", kind: "fun", category: "gaming", label: "Arcade · Bowling · Prizes",
    floor: "L4", unit: "L4-09", price: "₹₹",
    blurb: "Racing simulators, air hockey, a prize shop and over a hundred machines.",
    about: [
      "Timezone fills a corner of Level 4 with arcade games, simulators and a prize shop.",
      "Load a Powercard, play anything, and swap the tickets for prizes on the way out.",
    ],
    highlights: ["Birthday parties", "Powercard", "All ages"],
    phone: tel(), instagram: "https://instagram.com/timezoneindia", website: "https://www.timezonegames.com/en-in",
    entrance: "Lifts to L4", parking: "P3, Cinema parking",
    offer: { title: "Double credits", detail: "Double credits on Powercard top-ups of ₹1,000, Monday to Wednesday." },
  },
  {
    slug: "smaaash", name: "Smaaash", kind: "fun", category: "gaming", label: "VR · Cricket simulators",
    floor: "L4", unit: "L4-14", price: "₹₹",
    blurb: "Face a 140 km/h bowler, go-kart in VR and play with your friends.",
    about: [
      "Smaaash mixes virtual reality and sports simulation: cricket nets with a bowling machine, VR rides and bowling.",
      "Group packages make it the easy pick for birthdays and team outings.",
    ],
    highlights: ["Cricket simulator", "VR rides", "Group packages"],
    phone: tel(), instagram: "https://instagram.com/smaaashofficial", website: "https://smaaash.com/",
    entrance: "Lifts to L4", parking: "P3, Cinema parking",
  },
  {
    slug: "bluo", name: "Blu O", kind: "fun", category: "bowling", label: "Bowling · Lounge",
    floor: "L4", unit: "L4-18", price: "₹₹",
    blurb: "Eight glowing lanes, a lounge and a bar for the evening.",
    about: [
      "Blu O's boutique bowling alley has eight lanes, a lounge and a menu of snacks to share.",
      "Book a lane for an hour, or take over the alley for a party.",
    ],
    highlights: ["8 lanes", "Lane booking", "Party packages"],
    phone: tel(), website: "https://bluo.in/",
    entrance: "Lifts to L4", parking: "P3, Cinema parking",
  },
  {
    slug: "funcity", name: "Funcity", kind: "fun", category: "kids", label: "Kids' play · 2–12 years",
    floor: "L4", unit: "L4-22", price: "₹",
    blurb: "Soft play, slides and a ball pool for little ones, with trained staff.",
    about: [
      "Funcity is a safe indoor play zone for children from two to twelve, with soft play, slides and a toddler area.",
      "Parents can relax in the café corner, and birthday rooms can be booked for groups.",
    ],
    highlights: ["Ages 2–12", "Trained staff", "Birthday rooms", "Socks required"],
    phone: tel(), instagram: "https://instagram.com/funcityindia", website: "https://www.funcity.co.in/",
    entrance: "Lifts to L4", parking: "P3, Cinema parking",
  },
];

/** default hours when an outlet has none of its own */
export const hoursOf = (o: Outlet): Hours => o.hours ?? MALL;

export const outletHref = (o: Outlet) => `/${o.kind}/${o.slug}`;
export const bySlug = (kind: Kind, slug: string) => outlets.find((o) => o.kind === kind && o.slug === slug);
export const ofKind = (kind: Kind) => outlets.filter((o) => o.kind === kind);

/** contact helpers: one WhatsApp concierge line per outlet, routed via the mall */
export const waOf = (o: Outlet) => o.whatsapp ?? o.phone;
export const emailOf = (o: Outlet) => `${o.slug}@outlets.kroniccity.in`;
