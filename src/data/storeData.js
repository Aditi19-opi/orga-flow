import f_1 from "../assets/f-1.jpeg";
import f_2 from "../assets/f-2.jpeg";
import f_3 from "../assets/f-3.jpeg";
import f_4 from "../assets/f-4.jpeg";
import f_5 from "../assets/f-5.jpeg";
import f_6 from "../assets/f-6.jpeg";
import f_7 from "../assets/f-7.jpeg";
import f_8 from "../assets/f-8.jpeg";
import f_9 from "../assets/f-9.jpeg";
import bow from "../assets/bow.png";
import bigflowerImage from "../assets/bigflowerImage.jpg";

export const CATEGORIES = [
  {
    id: 1,
    slug: "romance",
    image: f_1,
    title: "Romance",
    desc: "Velvety roses & soft blush stems",
    mood: "Intimate, poetic & timeless",
    recommendedStems: "Garden roses, ranunculus, sweet pea & eucalyptus",
    giftingTip:
      "Pair with a handwritten wax-sealed card for anniversaries and quiet evening surprises.",
  },
  {
    id: 2,
    slug: "birthday",
    image: f_2,
    title: "Birthday",
    desc: "Joyful blooms to brighten their day",
    mood: "Vibrant, celebratory & uplifting",
    recommendedStems: "Peonies, spray roses, lisianthus & seasonal foliage",
    giftingTip:
      "Choose a satin ribbon wrap in warm tones for effortless unwrapping at the celebration.",
  },
  {
    id: 3,
    slug: "wedding",
    image: f_3,
    title: "Wedding",
    desc: "Timeless whites & delicate botanicals",
    mood: "Luminous, graceful & enduring",
    recommendedStems: "White O'Hara roses, phalaenopsis orchids & olive branch",
    giftingTip:
      "Ideal for bridal mornings, engagement toasts, and elegant reception table gifts.",
  },
  {
    id: 4,
    slug: "mothers-day",
    image: f_4,
    title: "Mother's day",
    desc: "Warm pastel arrangements with heart",
    mood: "Nurturing, gentle & grateful",
    recommendedStems: "Pink hydrangeas, chamomile, matthiola & cream roses",
    giftingTip:
      "Include our botanical care kit so stems stay crisp and fragrant for over a week.",
  },
  {
    id: 5,
    slug: "spring",
    image: f_5,
    title: "Spring",
    desc: "Fresh seasonal stems & garden greens",
    mood: "Airy, sun-washed & crisp",
    recommendedStems: "French tulips, mimosa, anemones & flowering branches",
    giftingTip:
      "Wrapped in breathable kraft linen for an organic, fresh-from-the-market feel.",
  },
];

export const PRODUCTS = [
  {
    id: 1,
    slug: "blush-serenity",
    image: f_8,
    collection: "SIGNATURE COLLECTION",
    title: "Blush Serenity",
    price: "6,490 ₽",
    priceValue: 6490,
    occasion: "romance",
    bestSeller: true,
    stems: "19 hand-selected stems",
    sizeNote: "Medium Atelier Bouquet (approx. 38 cm height)",
    description:
      "A soft-spoken composition of blush garden roses, airy ranunculus, and silvery eucalyptus leaves tied in flowing silk.",
    careNote:
      "Trim stems diagonally by 1.5 cm every two days and refresh cool water.",
  },
  {
    id: 2,
    slug: "garden-romance",
    image: f_6,
    collection: "PREMIUM COLLECTION",
    title: "Garden Romance",
    price: "7,290 ₽",
    priceValue: 7290,
    occasion: "romance",
    bestSeller: true,
    stems: "25 hand-selected stems",
    sizeNote: "Generous Grand Bouquet (approx. 44 cm height)",
    description:
      "Lush layers of fragrant peony-style roses, delicate sweet pea, and textured seasonal greens crafted for unforgettable gestures.",
    careNote:
      "Keep away from direct radiators and sunlight; mist petals lightly each morning.",
  },
  {
    id: 3,
    slug: "velvet-meadow",
    image: f_7,
    collection: "SIGNATURE COLLECTION",
    title: "Velvet Meadow",
    price: "6,490 ₽",
    priceValue: 6490,
    occasion: "birthday",
    bestSeller: true,
    stems: "21 hand-selected stems",
    sizeNote: "Medium Atelier Bouquet (approx. 40 cm height)",
    description:
      "Textured wildflower elegance balancing warm coral blooms, cream lisianthus, and aromatic meadow herbs.",
    careNote:
      "Place in a clean tall glass vase with room-temperature water and flower food.",
  },
  {
    id: 4,
    slug: "morning-peony",
    image: f_9,
    collection: "SIGNATURE COLLECTION",
    title: "Morning Peony",
    price: "6,490 ₽",
    priceValue: 6490,
    occasion: "mothers-day",
    bestSeller: true,
    stems: "17 hand-selected stems",
    sizeNote: "Medium Atelier Bouquet (approx. 36 cm height)",
    description:
      "Dewy pastel petals gathered at dawn with soft ivory undertones and gentle fragrance that unfolds indoors.",
    careNote:
      "Remove any leaves sitting below the waterline to keep stems crisp longer.",
  },
  {
    id: 5,
    slug: "crimson-velvet",
    image: f_1,
    collection: "PREMIUM COLLECTION",
    title: "Crimson Velvet",
    price: "8,190 ₽",
    priceValue: 8190,
    occasion: "romance",
    bestSeller: false,
    stems: "27 hand-selected stems",
    sizeNote: "Grand Statement Bouquet (approx. 46 cm height)",
    description:
      "Deep botanical reds paired with warm berries and dark olive foliage for bold, expressive moments.",
    careNote:
      "Re-cut stems under running water and top up vase daily as blooms open.",
  },
  {
    id: 6,
    slug: "sunlit-celebration",
    image: f_2,
    collection: "SEASONAL COLLECTION",
    title: "Sunlit Celebration",
    price: "5,890 ₽",
    priceValue: 5890,
    occasion: "birthday",
    bestSeller: false,
    stems: "19 hand-selected stems",
    sizeNote: "Classic Bouquet (approx. 38 cm height)",
    description:
      "Radiant seasonal blooms designed to fill any room with warmth, color, and celebratory energy.",
    careNote:
      "Best displayed in bright, indirect daylight in a wide-neck ceramic vase.",
  },
  {
    id: 7,
    slug: "ivory-atelier",
    image: f_3,
    collection: "BRIDAL & BESPOKE",
    title: "Ivory Atelier",
    price: "9,490 ₽",
    priceValue: 9490,
    occasion: "wedding",
    bestSeller: false,
    stems: "29 hand-selected stems",
    sizeNote: "Bridal & Ceremony Edition (approx. 42 cm height)",
    description:
      "Architectural whites, cream garden roses, and trailing greenery composed with couture floral balance.",
    careNote:
      "Delivered in a hydration wrap so petals stay pristine through the ceremony.",
  },
  {
    id: 8,
    slug: "spring-awakening",
    image: f_5,
    collection: "SEASONAL COLLECTION",
    title: "Spring Awakening",
    price: "5,490 ₽",
    priceValue: 5490,
    occasion: "spring",
    bestSeller: false,
    stems: "21 hand-selected stems",
    sizeNote: "Fresh Market Bundle (approx. 37 cm height)",
    description:
      "Crisp seasonal stems and airy garden greens reminiscent of a quiet morning walk through botanical glasshouses.",
    careNote:
      "Keep in a cool room overnight to extend tulip and blossom longevity.",
  },
];

export const FINISHING_TOUCHES = [
  {
    id: 1,
    image: bow,
    title: "Silk Ribbon",
    subtitle: "Hand-frayed ivory mulberry silk",
    priceLabel: "Complimentary",
  },
  {
    id: 2,
    image: bow,
    title: "Linen Wrap",
    subtitle: "Breathable natural woven linen",
    priceLabel: "+350 ₽",
  },
  {
    id: 3,
    image: bow,
    title: "Kraft Paper",
    subtitle: "Matte botanical atelier wrap",
    priceLabel: "Complimentary",
  },
  {
    id: 4,
    image: bow,
    title: "Wax Seal",
    subtitle: "Olive crest on cotton card",
    priceLabel: "+250 ₽",
  },
  {
    id: 5,
    image: bow,
    title: "Velvet Bow",
    subtitle: "Deep forest velvet tie",
    priceLabel: "+300 ₽",
  },
  {
    id: 6,
    image: bow,
    title: "Foil Tag",
    subtitle: "Engraved keepsake name tag",
    priceLabel: "+290 ₽",
  },
  {
    id: 7,
    image: bow,
    title: "Care Kit",
    subtitle: "Glass dropper & stem nourishment",
    priceLabel: "+200 ₽",
  },
];

export const WEDDING_SUITES = [
  {
    id: "intimate",
    title: "Intimate Elopement",
    image: f_3,
    desc: "Bridal bouquet, groom boutonniere, and two sculptural ceremony arrangements.",
    timeline: "2–4 weeks notice",
  },
  {
    id: "atelier",
    title: "Full Atelier Reception",
    image: bigflowerImage,
    desc: "Bespoke bridal suite, floral arch installation, and seasonal dining tablescapes.",
    timeline: "6–12 weeks notice",
  },
  {
    id: "rehearsal",
    title: "Botanical Welcome Dinner",
    image: f_4,
    desc: "Meadow runners, bud vases, and candlelit seasonal greenery for evening gatherings.",
    timeline: "3–6 weeks notice",
  },
];

export const REWARD_TIERS = [
  {
    tier: "Seedling",
    range: "0 – 999 Points",
    perk: "Earn 5% back in Bloom Points on every bouquet and add-on order.",
    highlight: "Welcome birthday gift note",
  },
  {
    tier: "Blossom",
    range: "1,000 – 2,999 Points",
    perk: "Earn 8% back plus complimentary priority Moscow courier slots.",
    highlight: "Free artisan linen wrap upgrade",
  },
  {
    tier: "Botanist",
    range: "3,000+ Points",
    perk: "Earn 12% back, early seasonal stem access & exclusive member pricing.",
    highlight: "Dedicated floral concierge",
  },
];

export const DELIVERY_ZONES = [
  "Moscow, Russia",
  "Saint Petersburg, Russia",
  "Kazan, Russia",
];
