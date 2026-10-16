const BOOKING_BASE =
  "https://book-directonline.com/properties/senetanvillas?locale=en&items[0][adults]=2&items[0][children]=0&items[0][infants]=0&currency=IDR&trackPage=no";

export const BOOK_URL = BOOKING_BASE;
export const PACKAGE_BOOK_URL = `${BOOKING_BASE}&items[0][rateId]=783774`;

export const contact = {
  address: "Br. Penginyahan, Desa Puhu, Kec. Payangan, Gianyar, Bali",
  email: "reservation@senetan.villas",
  phone: "+62 361 908 4092",
  phoneHref: "tel:+623619084092",
  whatsapp: "+62 823 2268 2200",
  whatsappHref: "https://wa.me/6282322682200",
  facebook: "https://www.facebook.com/share/1aqzBxmbbC/",
  instagram: "https://www.instagram.com/senetan.villas",
  instagramHandle: "@senetan.villas",
  mapEmbed:
    "https://www.google.com/maps?q=Senetan+Villas+%26+Spa+Resort,+Payangan,+Gianyar,+Bali&output=embed",
  tagline: "Close your eyes and feel it",
};

export type Spec = { label: string; value: string };

export type Item = {
  slug: string;
  name: string;
  /** One line shown on tiles and listings. */
  summary: string;
  /** Two short sentences at most. */
  description: string;
  /** A longer paragraph for listing and detail pages. */
  story: string;
  /** Who it suits, one short phrase. */
  bestFor: string;
  specs: Spec[];
  features: string[];
  cover: string;
  images: string[];
  kind: "room" | "package";
};

const img = (name: string) => `/images/${name}.jpg`;

export const rooms: Item[] = [
  {
    slug: "villa-with-private-pool",
    name: "Villa with Private Pool",
    summary: "150 m² · King bed · Private pool",
    description:
      "A one-bedroom villa with its own pool, lounge and kitchenette, opening straight onto the jungle. Bathe under the sky in the open-air bathroom.",
    story:
      "Everything happens behind your own garden wall. Swim before breakfast, drift between the lounge and the daybed through the afternoon, and end the evening in the open-air tub under the trees. With a kitchenette and dining area, you never have to leave unless you want to.",
    bestFor: "Couples and honeymooners",
    specs: [
      { label: "Size", value: "150 m²" },
      { label: "Bed", value: "King + sofa bed" },
      { label: "Guests", value: "2 adults" },
      { label: "View", value: "Pool & forest" },
    ],
    features: [
      "Private swimming pool",
      "Open-air bathtub & rain shower",
      "Kitchenette & dining area",
      "Separate lounge",
      "Air conditioning",
      "Free Wi-Fi",
    ],
    cover: img("villa-pool-3"),
    images: ["villa-pool-3", "room-villa-pool", "villa-pool-1", "villa-pool-2"].map(img),
    kind: "room",
  },
  {
    slug: "family-villa-with-private-pool",
    name: "Family Villa with Private Pool",
    summary: "240 m² · 2 bedrooms · Private pool",
    description:
      "Two bedrooms set around a private pool, with a lounge, kitchenette and dining area for the whole family.",
    story:
      "Two bedrooms open onto a shared pool and terrace, so the children can swim while you read in the shade. A proper dining table and kitchenette make family meals easy, and The Wilis is a short garden walk away when nobody wants to cook.",
    bestFor: "Families and friends travelling together",
    specs: [
      { label: "Size", value: "240 m²" },
      { label: "Beds", value: "King + 2 twins" },
      { label: "Guests", value: "Up to 4" },
      { label: "View", value: "Pool & garden" },
    ],
    features: [
      "Private swimming pool",
      "Two bedrooms",
      "Open-air bathtub & rain shower",
      "Kitchenette & dining area",
      "Outdoor lounge terrace",
      "Free Wi-Fi",
    ],
    cover: img("family-villa-4"),
    images: [
      "family-villa-4",
      "room-family-villa",
      "family-villa-6",
      "family-villa-3",
      "family-villa-1",
      "family-villa-5",
      "family-villa-2",
    ].map(img),
    kind: "room",
  },
  {
    slug: "deluxe-pool-view",
    name: "Deluxe Pool View",
    summary: "70 m² · King bed · Pool view",
    description: "A spacious one-bedroom with a sofa corner and a terrace looking over the pool and garden.",
    story:
      "More room to spread out, with a sofa corner and a terrace that looks across the pool and gardens. A comfortable choice when you want space and a view without a villa of your own.",
    bestFor: "Couples who want space and a view",
    specs: [
      { label: "Size", value: "70 m²" },
      { label: "Bed", value: "King bed" },
      { label: "Guests", value: "2 adults" },
      { label: "View", value: "Pool & garden" },
    ],
    features: [
      "Terrace with pool view",
      "Sofa seating area",
      "Flat-screen cable TV",
      "Minibar",
      "Air conditioning",
      "Free Wi-Fi",
    ],
    cover: img("deluxe-pool-1"),
    images: ["deluxe-pool-1", "room-deluxe-pool", "deluxe-pool-2", "deluxe-pool-3"].map(img),
    kind: "room",
  },
  {
    slug: "deluxe-garden-view",
    name: "Deluxe Garden View",
    summary: "42 m² · King bed · Garden view",
    description: "A calm, natural-stone room facing the tropical garden, with its own private seating terrace.",
    story:
      "Natural stone, warm wood and a private terrace facing the tropical garden. Quiet, cool and only a few steps from the spa and the restaurant.",
    bestFor: "Short stays and solo travellers",
    specs: [
      { label: "Size", value: "42 m²" },
      { label: "Bed", value: "King bed" },
      { label: "Guests", value: "2 adults" },
      { label: "View", value: "Garden" },
    ],
    features: [
      "Garden terrace",
      "Stone-walled bathroom",
      "Bathrobes",
      "Cable TV",
      "Electric kettle",
      "Free Wi-Fi",
    ],
    cover: img("room-deluxe-garden"),
    images: ["room-deluxe-garden", "deluxe-garden-1", "deluxe-garden-2"].map(img),
    kind: "room",
  },
  {
    slug: "bungalow-garden-view",
    name: "Bungalow Garden View",
    summary: "40 m² · King bed · Garden view",
    description: "A private bungalow in the garden with its own terrace and a stone open-air bathroom.",
    story:
      "A standalone bungalow tucked into the garden, with a terrace for morning coffee and a stone bathroom open to the sky. Simple, private and close to nature.",
    bestFor: "Garden lovers and couples on a budget",
    specs: [
      { label: "Size", value: "40 m²" },
      { label: "Bed", value: "King bed" },
      { label: "Guests", value: "2 adults" },
      { label: "View", value: "Garden" },
    ],
    features: [
      "Private terrace",
      "Open-air stone bathroom",
      "Garden view",
      "Air conditioning",
      "Tea & coffee facilities",
      "Free Wi-Fi",
    ],
    cover: img("room-bungalow"),
    images: ["room-bungalow", "bungalow-1"].map(img),
    kind: "room",
  },
];

export const packages: Item[] = [
  {
    slug: "yoga-package",
    name: "Yoga Package",
    summary: "3 yoga classes · 2 Balinese massages",
    description: "Morning practice on our forest deck, followed by slow days of massage, pool and jungle air.",
    story:
      "Begin each morning with an hour of yoga on the forest deck, then let the day unwind slowly: a Balinese massage, time by the pool and a long lunch at The Wilis. Breakfast and your airport pick-up are taken care of.",
    bestFor: "Wellness breaks and slow travellers",
    specs: [
      { label: "Stay", value: "Deluxe or Pool Villa" },
      { label: "Guests", value: "2 adults" },
      { label: "Yoga", value: "3 × 1 hour" },
      { label: "Massage", value: "2 × 45 min" },
    ],
    features: [
      "Three 1-hour yoga classes for two",
      "Two 45-minute Balinese massages",
      "Daily breakfast for two",
      "Airport pick-up",
    ],
    cover: img("pkg-yoga"),
    images: ["pkg-yoga", "yoga-1"].map(img),
    kind: "package",
  },
  {
    slug: "honeymoon-package",
    name: "Honeymoon Package",
    summary: "Couple massage · Poolside dinner · Balinese photo shoot",
    description: "A private pool villa, a candlelit dinner and a portrait session in traditional Balinese wedding dress.",
    story:
      "Built around time together: a couple's aromatherapy massage, a candlelit dinner beside your own pool and a portrait session dressed in traditional Balinese wedding attire. A village tour adds a glimpse of daily life in Payangan.",
    bestFor: "Honeymoons and anniversaries",
    specs: [
      { label: "Stay", value: "Villa with Private Pool" },
      { label: "Guests", value: "2 adults" },
      { label: "Spa", value: "60 min for two" },
      { label: "Dinner", value: "Romantic, by the pool" },
    ],
    features: [
      "60-minute couple aromatherapy massage",
      "Romantic set dinner by the pool",
      "Photo session in Balinese wedding attire",
      "Local village tour",
      "Airport pick-up",
    ],
    cover: img("pkg-honeymoon"),
    images: ["pkg-honeymoon", "honeymoon-1"].map(img),
    kind: "package",
  },
  {
    slug: "sunia-healing-package",
    name: "Sunia Healing Package",
    summary: "Energy healing · Tirta Empul purification",
    description: "A Balinese healing journey: energy work with a local healer and a melukat water blessing at Tirta Empul.",
    story:
      "A gentle introduction to Balinese healing traditions. Spend a session with a local healer working on body and energy, then take part in the melukat water purification at the holy springs of Tirta Empul.",
    bestFor: "Anyone seeking rest and renewal",
    specs: [
      { label: "Stay", value: "Deluxe or Pool Villa" },
      { label: "Guests", value: "2 adults" },
      { label: "Ritual", value: "Melukat purification" },
      { label: "Temple", value: "Tirta Empul" },
    ],
    features: [
      "Balinese energy healing session",
      "Melukat purification at Tirta Empul",
      "Daily breakfast for two",
      "Shuttle to central Ubud",
    ],
    cover: img("pkg-sunia"),
    images: ["pkg-sunia", "sunia-2", "sunia-1", "sunia-3"].map(img),
    kind: "package",
  },
];

/** Quick facts shown in a strip under the home hero. */
export const facts = [
  { value: "5", label: "Villa & room types" },
  { value: "8 km", label: "North of central Ubud" },
  { value: "8am–8pm", label: "Spa, every day" },
  { value: "Free", label: "Shuttle to Ubud" },
];

/** Resort experiences for the home page. */
export const experiences = [
  {
    title: "Spa & Healing",
    text: "Balinese massage, aromatherapy and traditional healing rituals, open every day from 8am to 8pm.",
    image: img("sunia-3"),
  },
  {
    title: "Dining, your way",
    text: "Breakfast, lunch and dinner at The Wilis, our forest-side restaurant, or served in your villa's open-air pavilion.",
    image: img("family-villa-5"),
  },
  {
    title: "Yoga in the Forest",
    text: "Morning practice on a deck above the trees. Join a class on its own or as part of the Yoga Package.",
    image: img("yoga-1"),
  },
];

/** Reasons to stay in Payangan, for the home location section. */
export const locationPoints = [
  "Quiet jungle hills with cooler air than the south coast",
  "Free scheduled shuttle to and from central Ubud",
  "Airport pick-up included with every package",
  "Tirta Empul and the Ubud rice terraces within easy reach",
];

/** How booking a package works. */
export const packageSteps = [
  { title: "Choose your package", text: "Yoga, romance or healing. Each one bundles the stay with the experiences that matter." },
  { title: "Pick your villa", text: "Most packages work with a Deluxe room or a Pool Villa. The Honeymoon Package includes a private pool villa." },
  { title: "Reserve online", text: "Book direct for our best rate. We will be in touch to plan your treatments and transfers." },
];

/** Things guests often ask, shown on the contact page. */
export const faqs = [
  {
    q: "How far is Senetan from central Ubud?",
    a: "About 8 km north, in the hills of Payangan. Our free scheduled shuttle runs to and from the centre of Ubud.",
  },
  {
    q: "Do you arrange airport transfers?",
    a: "Airport pick-up is included with every package. For room-only stays, message us and we will arrange a car for you.",
  },
  {
    q: "When is the spa open?",
    a: "Every day from 8am to 8pm. We recommend booking treatments a day ahead, especially for couples.",
  },
  {
    q: "Is the resort suitable for families?",
    a: "Yes. The Family Villa has two bedrooms around a private pool and sleeps up to four guests.",
  },
  {
    q: "Can I eat at the resort every day?",
    a: "The Wilis serves breakfast, lunch and dinner daily, and the pool villas have kitchenettes if you prefer to stay in.",
  },
  {
    q: "What is the best way to book?",
    a: "Book direct on this site for our best rate, or send us a WhatsApp message if you have questions first.",
  },
];

export const allItems = [...rooms, ...packages];

/** Gallery grouped into themed sections. */
export const gallerySections = [
  {
    title: "Pool Villas",
    text: "Private pools, open-air bathrooms and lounges that open straight onto the jungle.",
    images: ["hero", "villa-pool-1", "room-villa-pool", "villa-pool-2", "villa-pool-3"].map(img),
  },
  {
    title: "Family Villa",
    text: "Two bedrooms, a shared pool and room for everyone to spread out.",
    images: [
      "family-villa-3",
      "family-villa-4",
      "room-family-villa",
      "family-villa-1",
      "family-villa-6",
      "family-villa-5",
      "family-villa-2",
    ].map(img),
  },
  {
    title: "Deluxe Rooms",
    text: "Calm rooms in natural stone and timber, looking over the pool or the garden.",
    images: [
      "deluxe-pool-1",
      "deluxe-pool-2",
      "deluxe-pool-3",
      "deluxe-garden-1",
      "deluxe-garden-2",
      "room-deluxe-pool",
      "room-deluxe-garden",
    ].map(img),
  },
  {
    title: "Bungalows & Interiors",
    text: "Balinese textiles, warm wood and bathrooms open to the sky.",
    images: ["gallery-3", "room-bungalow", "bungalow-1", "gallery-1", "gallery-2", "gallery-4"].map(img),
  },
  {
    title: "Wellness & Celebrations",
    text: "Yoga on the forest deck, healing rituals and honeymoon moments.",
    images: ["pkg-yoga", "yoga-1", "pkg-sunia", "sunia-1", "sunia-2", "honeymoon-1", "pkg-honeymoon", "sunia-3"].map(img),
  },
];

export const gallery: string[] = gallerySections.flatMap((s) => s.images);

export const nav = [
  { label: "Home", href: "/" },
  { label: "Rooms", href: "/room", children: rooms.map((r) => ({ label: r.name, href: `/${r.slug}` })) },
  { label: "Packages", href: "/package", children: packages.map((p) => ({ label: p.name, href: `/${p.slug}` })) },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact Us", href: "/contact-us" },
];

/** Descriptive alt text for every photo, keyed by file path. */
const altText: Record<string, string> = {
  "bungalow-1": "Open-air stone bathroom in the garden bungalow",
  "deluxe-garden-1": "Covered garden terrace with two chairs facing the jungle",
  "deluxe-garden-2": "Stone-walled bathroom with a dark basin",
  "deluxe-pool-1": "Resort pool lined with sun loungers in front of the deluxe rooms",
  "deluxe-pool-2": "Deluxe room with sofa, desk and a king bed",
  "deluxe-pool-3": "Bright deluxe bathroom with a glass shower",
  "family-villa-1": "Family villa bedroom with twin beds and garden windows",
  "family-villa-2": "Open-sky bathroom with a deep soaking tub",
  "family-villa-3": "Family villa and its private pool with white loungers",
  "family-villa-4": "Long private pool beside the family villa",
  "family-villa-5": "Open-air pavilion with lounge chairs and a dining table",
  "family-villa-6": "Villa lounge opening onto the private pool",
  "gallery-1": "Twin-bed room with garden views",
  "gallery-2": "King bedroom with a sofa and Balinese textiles",
  "gallery-3": "Bathroom with a soaking tub under an open roof",
  "gallery-4": "Villa kitchenette and dining table",
  hero: "Pool villa surrounded by jungle and palm trees",
  "honeymoon-1": "Couple in traditional Balinese wedding attire",
  "pkg-honeymoon": "Honeymoon couple dressed in Balinese ceremonial costume",
  "pkg-sunia": "Guest praying under a spring at a water temple",
  "pkg-yoga": "Yoga class on the forest deck",
  "room-bungalow": "Bungalow bedroom with wide windows onto the garden and pool",
  "room-deluxe-garden": "Deluxe garden room with a natural-stone wall",
  "room-deluxe-pool": "Deluxe room with a terrace door to the pool",
  "room-family-villa": "Family villa bedroom under a carved timber ceiling",
  "room-villa-pool": "Pool villa bedroom with a view of the garden and pool",
  "sunia-1": "Balinese healer working on a guest",
  "sunia-2": "Bathers at the Tirta Empul holy springs",
  "sunia-3": "Melukat water blessing at a temple spring",
  "villa-pool-1": "Open-air bathtub framed by tropical plants",
  "villa-pool-2": "Villa kitchenette looking out to the pool and forest",
  "villa-pool-3": "Infinity pool and villa above the forest",
};

export const altOf = (src: string) => altText[src.replace(/^\/images\/|\.jpg$/g, "")] ?? "Senetan Villas & Spa Resort";
