/**
 * Mall-wide facts. Phone numbers, emails and the address are illustrative pitch content:
 * replace them with the client's real details before any public launch.
 */
export const site = {
  name: "Kronic City",
  short: "Kronic",
  tagline: "Kolhapur's landmark for fashion, food and fun",
  description:
    "Kronic City is Kolhapur's landmark mall on the edge of Rankala Lake: 200+ brands across six floors, rooftop dining, a luxury wing, PVR INOX and Kronic City Hotel.",
  // set NEXT_PUBLIC_SITE_URL in the host's environment when a real domain is connected
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://artful-forestgreen-porcupine-83.hostingersite.com").replace(/\/$/, ""),
  locale: "en_IN",
  timeZone: "Asia/Kolkata",
  phone: "+91 231 266 0000",
  whatsapp: "+91 90000 00000",
  email: "hello@kroniccity.in",
  address: {
    street: "Rankala Lake Road, near Shalini Palace",
    area: "Rankala",
    city: "Kolhapur",
    state: "Maharashtra",
    postcode: "416012",
    country: "IN",
  },
  geo: { lat: 16.6936, lng: 74.2117 },
  /** Mall hours; restaurants and the cinema run later (see outlet hours). */
  hours: [0, 1, 2, 3, 4, 5, 6].map((day) => ({
    day,
    open: "10:30",
    close: day === 5 || day === 6 ? "23:00" : "22:00",
  })),
  diningHoursNote: "Restaurants until midnight · PVR INOX until the last show",
  socials: [
    { label: "Instagram", href: "https://instagram.com/" },
    { label: "Facebook", href: "https://facebook.com/" },
    { label: "YouTube", href: "https://youtube.com/" },
    { label: "X", href: "https://x.com/" },
  ],
  stats: { brands: 200, floors: 6, restaurants: 40, parking: 1800 },
  travel: [
    { from: "Kolhapur Airport", how: "Ujalaiwadi", time: "25 min" },
    { from: "CSMT Kolhapur Station", how: "Railway station", time: "12 min" },
    { from: "Central Bus Stand", how: "CBS", time: "10 min" },
    { from: "Mahalaxmi Temple", how: "Old city", time: "8 min" },
    { from: "Pune", how: "via NH 48", time: "4 h 30 min" },
  ],
} as const;

export type Floor = "G" | "L1" | "L2" | "L3" | "L4" | "L5";

export const floors: { code: Floor; name: string; line: string; image: string; href: string }[] = [
  { code: "L5", name: "Sky Terrace", line: "Rooftop dining over the lake, and the way up to Kronic City Hotel.", image: "floor_5_terrace", href: "/hospitality" },
  { code: "L4", name: "Fun", line: "PVR INOX, Timezone, Smaaash, Blu O bowling and Funcity for the kids.", image: "floor_4_play", href: "/fun" },
  { code: "L3", name: "Dine", line: "The food hall and forty restaurants, from Burma Burma to Barbeque Nation.", image: "floor_3_dine", href: "/dine" },
  { code: "L2", name: "Lifestyle, Home & Tech", line: "Nike, Adidas, Apple and the best of home and living.", image: "floor_2_lifestyle", href: "/shop?floor=L2" },
  { code: "L1", name: "Fashion", line: "Zara, H&M, Uniqlo, Levi's, Fabindia and a hundred more labels.", image: "floor_1_fashion", href: "/shop?floor=L1" },
  { code: "G", name: "Luxury & Beauty", line: "Louis Vuitton, Gucci, Rolex, Tiffany & Co., Tanishq and Sephora around the fountain.", image: "floor_g_luxury", href: "/luxury" },
];

export type NavLink = { label: string; href: string };
export type MegaColumn = { title: string; links: NavLink[] };
export type NavItem = {
  label: string;
  href: string;
  columns?: MegaColumn[];
  /** slugs of outlets whose photos can drive the spotlight */
  spotlight?: { title: string; text: string; href: string; image: string };
  all?: NavLink;
  /** one line under the section name in the menu's intro column */
  intro?: string;
};

export const nav: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "What's New",
    href: "/whats-new",
    intro: "Festivals, new openings and stories from under the dome.",
    all: { label: "See everything that's new", href: "/whats-new" },
    columns: [
      { title: "Happening", links: [
        { label: "New openings", href: "/whats-new#openings" },
        { label: "Events this month", href: "/whats-new#events" },
        { label: "Kronic Stories", href: "/whats-new#stories" },
        { label: "Art in the atrium", href: "/whats-new#art" },
      ] },
    ],
    spotlight: { title: "Always something on", text: "Festivals under the dome, runway nights and live music on the Sky Terrace.", href: "/whats-new", image: "event_festival" },
  },
  {
    label: "Shop",
    href: "/shop",
    intro: "Two hundred brands across four floors.",
    columns: [
      { title: "Categories", links: [
        { label: "Women's Fashion", href: "/shop?cat=fashion" },
        { label: "Men's Fashion", href: "/shop?cat=fashion" },
        { label: "Ethnic & Handloom", href: "/shop?cat=ethnic" },
        { label: "Sports & Sneakers", href: "/shop?cat=sports" },
        { label: "Beauty & Fragrance", href: "/shop?cat=beauty" },
        { label: "Watches & Jewellery", href: "/shop?cat=jewellery" },
        { label: "Electronics", href: "/shop?cat=tech" },
        { label: "Luxury", href: "/luxury" },
      ] },
      { title: "Brands", links: [
        { label: "Zara", href: "/shop/zara" },
        { label: "H&M", href: "/shop/hm" },
        { label: "Uniqlo", href: "/shop/uniqlo" },
        { label: "Levi's", href: "/shop/levis" },
        { label: "Nike", href: "/shop/nike" },
        { label: "Adidas", href: "/shop/adidas" },
        { label: "Apple", href: "/shop/apple" },
        { label: "Sephora", href: "/shop/sephora" },
        { label: "Tanishq", href: "/shop/tanishq" },
        { label: "Fabindia", href: "/shop/fabindia" },
      ] },
      { title: "Occasions", links: [
        { label: "Wedding season", href: "/shop?occasion=wedding" },
        { label: "Festive", href: "/shop?occasion=festive" },
        { label: "Gifts for her", href: "/shop?occasion=her" },
        { label: "Gifts for him", href: "/shop?occasion=him" },
        { label: "Birthday", href: "/shop?occasion=birthday" },
        { label: "Back to college", href: "/shop?occasion=college" },
        { label: "Travel", href: "/shop?occasion=travel" },
      ] },
    ],
    spotlight: { title: "Two hundred brands, one roof", text: "Fashion on Level 1, lifestyle and tech on Level 2, luxury around the fountain.", href: "/shop", image: "floor_1_fashion" },
    all: { label: "View all shops", href: "/shop" },
  },
  {
    label: "Dine",
    href: "/dine",
    intro: "Forty kitchens, from tea house to rooftop.",
    columns: [
      { title: "Cuisine", links: [
        { label: "Indian", href: "/dine?cat=indian" },
        { label: "Pan-Asian", href: "/dine?cat=asian" },
        { label: "Italian", href: "/dine?cat=italian" },
        { label: "Grills & BBQ", href: "/dine?cat=grill" },
        { label: "Cafés & Bakeries", href: "/dine?cat=cafe" },
        { label: "Desserts", href: "/dine?cat=dessert" },
      ] },
      { title: "Experience", links: [
        { label: "Rooftop on the Sky Terrace", href: "/dine?exp=rooftop" },
        { label: "Family dinners", href: "/dine?exp=family" },
        { label: "Date night", href: "/dine?exp=date" },
        { label: "Quick bites", href: "/dine?exp=quick" },
        { label: "Bars & cafés", href: "/dine?exp=bar" },
      ] },
      { title: "Top picks", links: [
        { label: "Burma Burma", href: "/dine/burmaburma" },
        { label: "Mainland China", href: "/dine/mainlandchina" },
        { label: "SOCIAL", href: "/dine/social" },
        { label: "Barbeque Nation", href: "/dine/bbqnation" },
        { label: "PizzaExpress", href: "/dine/pizzaexpress" },
        { label: "Theobroma", href: "/dine/theobroma" },
      ] },
    ],
    spotlight: { title: "Forty kitchens, one floor up", text: "From quick bites to rooftop dinners on the Sky Terrace, open until midnight.", href: "/dine", image: "floor_3_dine" },
    all: { label: "View all restaurants", href: "/dine" },
  },
  {
    label: "Fun",
    href: "/fun",
    intro: "Cinema, bowling, VR and play, all on Level 4.",
    columns: [
      { title: "Venues", links: [
        { label: "PVR INOX", href: "/fun/pvrinox" },
        { label: "Timezone", href: "/fun/timezone" },
        { label: "Smaaash", href: "/fun/smaaash" },
        { label: "Blu O bowling", href: "/fun/bluo" },
        { label: "Funcity for kids", href: "/fun/funcity" },
      ] },
      { title: "Plan it", links: [
        { label: "Ways to watch", href: "/fun/pvrinox#extras" },
        { label: "Funcity birthday rooms", href: "/fun/funcity" },
        { label: "Events this month", href: "/whats-new#events" },
      ] },
    ],
    spotlight: { title: "Your night out, on Level 4", text: "Movies, bowling, VR and the arcade, all a single escalator ride up.", href: "/fun", image: "floor_4_play" },
    all: { label: "Everything on Level 4", href: "/fun" },
  },
  {
    label: "Luxury",
    href: "/luxury",
    intro: "Five maisons around the fountain.",
    all: { label: "Explore the luxury wing", href: "/luxury" },
    columns: [
      { title: "Maisons", links: [
        { label: "Louis Vuitton", href: "/shop/lv" },
        { label: "Gucci", href: "/shop/gucci" },
        { label: "Rolex", href: "/shop/rolex" },
        { label: "Tiffany & Co.", href: "/shop/tiffany" },
        { label: "Tanishq", href: "/shop/tanishq" },
      ] },
      { title: "Services", links: [
        { label: "Personal shopper", href: "/luxury#personal-shopper" },
        { label: "Private suite", href: "/luxury#private-suite" },
        { label: "Book an appointment", href: "/luxury#services" },
      ] },
    ],
    spotlight: { title: "The luxury wing", text: "Ground floor, around the fountain. By appointment or walk in.", href: "/luxury", image: "luxury_hero" },
  },
  {
    label: "Hospitality",
    href: "/hospitality",
    intro: "Kronic City Hotel, above the lake.",
    all: { label: "Discover the hotel", href: "/hospitality" },
    columns: [
      { title: "Kronic City Hotel", links: [
        { label: "Rooms & suites", href: "/hospitality#rooms" },
        { label: "Spa & sky pool", href: "/hospitality#spa" },
      ] },
      { title: "Celebrate", links: [
        { label: "Weddings & banquets", href: "/hospitality#banquets" },
        { label: "Services & amenities", href: "/visit#services" },
      ] },
    ],
    spotlight: { title: "Stay above the lake", text: "112 rooms and a rooftop pool that looks straight out to the Sahyadris.", href: "/hospitality", image: "hotel_hero" },
  },
  {
    label: "Offers",
    href: "/offers",
    intro: "This month's best deals across the mall.",
    all: { label: "See all offers", href: "/offers" },
    columns: [
      { title: "Save", links: [
        { label: "Store offers", href: "/offers#shop" },
        { label: "Dining & fun offers", href: "/offers#dine" },
        { label: "Kronic City Gift Card", href: "/gift-card" },
      ] },
    ],
  },
  {
    label: "Plan Your Visit",
    href: "/visit",
    intro: "Hours, directions, parking and help.",
    all: { label: "Plan your visit", href: "/visit" },
    columns: [
      { title: "Visit", links: [
        { label: "Opening hours", href: "/visit#hours" },
        { label: "Getting here", href: "/visit#getting-here" },
        { label: "Parking", href: "/visit#parking" },
        { label: "Mall map", href: "/map" },
      ] },
      { title: "Help", links: [
        { label: "Services & amenities", href: "/visit#services" },
        { label: "Accessibility", href: "/visit#accessibility" },
        { label: "FAQs", href: "/faq" },
        { label: "Contact us", href: "/contact" },
      ] },
    ],
  },
];

export const services = [
  { title: "Concierge", text: "Reservations, recommendations and anything else you need, at the fountain desk." },
  { title: "Shop & Drop", text: "Leave your bags with us and collect them at the exit, or have them sent to your car." },
  { title: "Valet", text: "At the main entrance from opening until midnight." },
  { title: "Personal shopper", text: "A stylist who walks the floors with you. Free, by appointment." },
  { title: "Wheelchairs & strollers", text: "Free to borrow from the concierge desk." },
  { title: "Baby care", text: "Feeding and changing rooms on every floor." },
  { title: "EV charging", text: "Forty fast chargers on parking level P1." },
  { title: "Prayer & quiet rooms", text: "Level 2, next to the family lounge." },
];

export const footerLinks: { title: string; links: NavLink[] }[] = [
  { title: "Visit", links: [
    { label: "Opening hours", href: "/visit#hours" },
    { label: "Getting here", href: "/visit#getting-here" },
    { label: "Parking", href: "/visit#parking" },
    { label: "Mall map", href: "/map" },
    { label: "Services & amenities", href: "/visit#services" },
  ] },
  { title: "Discover", links: [
    { label: "Shop", href: "/shop" },
    { label: "Dine", href: "/dine" },
    { label: "Fun", href: "/fun" },
    { label: "Luxury", href: "/luxury" },
    { label: "Kronic City Hotel", href: "/hospitality" },
  ] },
  { title: "Kronic City", links: [
    { label: "About", href: "/about" },
    { label: "Leasing", href: "/leasing" },
    { label: "Careers", href: "/careers" },
    { label: "Kronic City Gift Card", href: "/gift-card" },
    { label: "Contact", href: "/contact" },
  ] },
];
