import f_1 from "../assets/f-1.jpeg";
import f_2 from "../assets/f-2.jpeg";
import f_3 from "../assets/f-3.jpeg";
import f_5 from "../assets/f-5.jpeg";
import f_6 from "../assets/f-6.jpeg";
import f_7 from "../assets/f-7.jpeg";
import f_8 from "../assets/f-8.jpeg";
import f_9 from "../assets/f-9.jpeg";
import bow from "../assets/bow.png";
import bigflowerImage from "../assets/bigflowerImage.jpg";
import bouquetLavender from "../assets/bouquet-lavender.jpg";
import bouquetPeony from "../assets/bouquet-peony.jpg";
import bouquetOrchid from "../assets/bouquet-orchid.jpg";
import bouquetRanunculus from "../assets/bouquet-ranunculus.jpg";
import bouquetDahlia from "../assets/bouquet-dahlia.jpg";
import giftAtelier from "../assets/gift-atelier.jpg";

export const CATEGORIES = [
  {
    id: 1,
    slug: "romance",
    image: f_1,
    title: "Romance",
    desc: "Velvety roses & soft blush stems",
    mood: "Intimate, poetic & timeless",
    palette: ["#8B2635", "#E8B4B8", "#4A5A36"],
    recommendedStems: "Garden roses, burgundy dahlias, sweet pea & eucalyptus",
    giftingTip:
      "Pair with a handwritten wax-sealed card for anniversaries and quiet evening surprises.",
    etiquette:
      "Soft blush tones convey gentle admiration, while deep burgundy dahlias express enduring devotion.",
  },
  {
    id: 2,
    slug: "birthday",
    image: bouquetRanunculus,
    title: "Birthday",
    desc: "Golden ranunculus & vibrant stems",
    mood: "Joyful, sun-drenched & uplifting",
    palette: ["#E89D54", "#F4C28C", "#5B7044"],
    recommendedStems: "Apricot ranunculus, peach roses, chamomile & lisianthus",
    giftingTip:
      "Choose a warm linen wrap or engraved foil name tag for effortless unwrapping at the celebration.",
    etiquette:
      "Warm apricot and sunlit yellow petals radiate optimism and fresh beginnings.",
  },
  {
    id: 3,
    slug: "wedding",
    image: bouquetOrchid,
    title: "Wedding",
    desc: "Cascading orchids & ivory roses",
    mood: "Luminous, sculptural & enduring",
    palette: ["#F7F3EB", "#D8D3C8", "#556445"],
    recommendedStems:
      "White phalaenopsis orchids, ivory O'Hara roses & olive branch",
    giftingTip:
      "Delivered in an atelier hydration wrap for bridal mornings, engagement toasts, and reception tables.",
    etiquette:
      "Olive branches symbolize peace and longevity alongside classic white garden blooms.",
  },
  {
    id: 4,
    slug: "mothers-day",
    image: bouquetPeony,
    title: "Mother's day",
    desc: "Blush peonies & tender garden blooms",
    mood: "Nurturing, fragrant & heartfelt",
    palette: ["#F0B7B3", "#E48D88", "#657452"],
    recommendedStems: "Coral charm peonies, blush sweet pea, chamomile & cream roses",
    giftingTip:
      "Include our glass dropper care kit so fragrant peony buds unfold gradually over the week.",
    etiquette:
      "Peonies represent honor, grace, and deep gratitude—ideal for family milestones.",
  },
  {
    id: 5,
    slug: "spring",
    image: f_5,
    title: "Spring",
    desc: "Crisp seasonal stems & market greens",
    mood: "Airy, sun-washed & botanical",
    palette: ["#D6DBC0", "#F3E5AB", "#4A5A36"],
    recommendedStems: "French tulips, mimosa, anemones & flowering branches",
    giftingTip:
      "Wrapped in breathable kraft paper for an organic, fresh-from-the-glasshouse feel.",
    etiquette:
      "Seasonal stems celebrate nature's first harvest with movement and bright garden fragrance.",
  },
  {
    id: 6,
    slug: "gratitude",
    image: bouquetLavender,
    title: "Gratitude & Calm",
    desc: "French lavender & ivory garden roses",
    mood: "Serene, aromatic & restorative",
    palette: ["#9B8FB8", "#EDE6DC", "#68785C"],
    recommendedStems: "French lavender, cream garden roses & silver dollar eucalyptus",
    giftingTip:
      "A thoughtful choice for housewarmings, thank-you gestures, and peaceful home sanctuaries.",
    etiquette:
      "Aromatic lavender and silvery foliage bring calm texture and lingering scent to living spaces.",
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
    vaseLife: "7–9 days",
    fragrance: "Soft floral",
    palette: ["#E8B4B8", "#F4EAE1", "#5E6E50"],
    sizeNote: "Medium Atelier Bouquet (approx. 38 cm height)",
    description:
      "A soft-spoken composition of blush garden roses, airy ranunculus, and silvery eucalyptus leaves tied in flowing silk.",
    careNote:
      "Trim stems diagonally by 1.5 cm every two days and refresh cool water.",
  },
  {
    id: 2,
    slug: "coral-peony-atelier",
    image: bouquetPeony,
    collection: "PREMIUM COLLECTION",
    title: "Coral Peony Atelier",
    price: "8,490 ₽",
    priceValue: 8490,
    occasion: "mothers-day",
    bestSeller: true,
    stems: "23 hand-selected stems",
    vaseLife: "7–10 days",
    fragrance: "Rich & sweet",
    palette: ["#E48D88", "#F7D6D4", "#5C6D4B"],
    sizeNote: "Generous Grand Bouquet (approx. 44 cm height)",
    description:
      "Lush coral charm and blush peonies paired with delicate sweet pea stems and hand-frayed silk ribbon.",
    careNote:
      "Keep away from direct radiators and sunlight; mist outer petals lightly each morning.",
  },
  {
    id: 3,
    slug: "apricot-sunburst",
    image: bouquetRanunculus,
    collection: "SEASONAL COLLECTION",
    title: "Apricot Sunburst",
    price: "5,990 ₽",
    priceValue: 5990,
    occasion: "birthday",
    bestSeller: true,
    stems: "21 hand-selected stems",
    vaseLife: "8–10 days",
    fragrance: "Crisp meadow",
    palette: ["#E89D54", "#F7D9A8", "#5F6F49"],
    sizeNote: "Medium Atelier Bouquet (approx. 40 cm height)",
    description:
      "Golden buttercup ranunculus, peach garden roses, and wild chamomile gathered in breathable kraft paper.",
    careNote:
      "Place in a clean tall glass vase with room-temperature water and flower food.",
  },
  {
    id: 4,
    slug: "burgundy-dahlia",
    image: bouquetDahlia,
    collection: "PREMIUM COLLECTION",
    title: "Burgundy Dahlia",
    price: "7,890 ₽",
    priceValue: 7890,
    occasion: "romance",
    bestSeller: true,
    stems: "25 hand-selected stems",
    vaseLife: "7–9 days",
    fragrance: "Warm botanical",
    palette: ["#6E212E", "#9E3B46", "#384628"],
    sizeNote: "Grand Statement Bouquet (approx. 45 cm height)",
    description:
      "Dramatic deep burgundy dahlias, velvety crimson roses, and dark plum eucalyptus tied in forest velvet.",
    careNote:
      "Re-cut stems under running water and top up vase daily as blooms open.",
  },
  {
    id: 5,
    slug: "lavender-mist",
    image: bouquetLavender,
    collection: "SIGNATURE COLLECTION",
    title: "Lavender Mist",
    price: "6,190 ₽",
    priceValue: 6190,
    occasion: "gratitude",
    bestSeller: true,
    stems: "22 hand-selected stems",
    vaseLife: "8–12 days",
    fragrance: "Aromatic herbal",
    palette: ["#9B8FB8", "#EDE6DC", "#68785C"],
    sizeNote: "Medium Atelier Bouquet (approx. 39 cm height)",
    description:
      "Fragrant French lavender bundled with ivory garden roses and silver dollar eucalyptus in woven natural linen.",
    careNote:
      "Lavender stems dry beautifully even after the fresh roses finish blooming.",
  },
  {
    id: 6,
    slug: "white-orchid-serenity",
    image: bouquetOrchid,
    collection: "BRIDAL & BESPOKE",
    title: "White Orchid Serenity",
    price: "11,290 ₽",
    priceValue: 11290,
    occasion: "wedding",
    bestSeller: true,
    stems: "29 hand-selected stems",
    vaseLife: "9–12 days",
    fragrance: "Delicate ivory",
    palette: ["#F7F3EB", "#DFDAD0", "#556445"],
    sizeNote: "Architectural Couture Edition (approx. 46 cm height)",
    description:
      "Cascading white phalaenopsis orchids, creamy O'Hara garden roses, and fresh olive branches in ivory silk.",
    careNote:
      "Delivered in an atelier hydration wrap so orchids remain luminous for days.",
  },
  {
    id: 7,
    slug: "garden-romance",
    image: f_6,
    collection: "PREMIUM COLLECTION",
    title: "Garden Romance",
    price: "7,290 ₽",
    priceValue: 7290,
    occasion: "romance",
    bestSeller: false,
    stems: "25 hand-selected stems",
    vaseLife: "7–9 days",
    fragrance: "Lush rose",
    palette: ["#D97C86", "#F5E4E1", "#4A5A36"],
    sizeNote: "Generous Grand Bouquet (approx. 44 cm height)",
    description:
      "Lush layers of fragrant peony-style roses, delicate sweet pea, and textured seasonal greens crafted for unforgettable gestures.",
    careNote:
      "Remove any foliage below the waterline and keep in a cool shaded corner.",
  },
  {
    id: 8,
    slug: "velvet-meadow",
    image: f_7,
    collection: "SIGNATURE COLLECTION",
    title: "Velvet Meadow",
    price: "6,490 ₽",
    priceValue: 6490,
    occasion: "birthday",
    bestSeller: false,
    stems: "21 hand-selected stems",
    vaseLife: "7–10 days",
    fragrance: "Light sweet",
    palette: ["#D9887C", "#F0DEC9", "#5B6D49"],
    sizeNote: "Medium Atelier Bouquet (approx. 40 cm height)",
    description:
      "Textured wildflower elegance balancing warm coral blooms, cream lisianthus, and aromatic meadow herbs.",
    careNote:
      "Refresh cool water every 48 hours and trim tips at a sharp 45-degree angle.",
  },
  {
    id: 9,
    slug: "morning-peony",
    image: f_9,
    collection: "SIGNATURE COLLECTION",
    title: "Morning Peony",
    price: "6,490 ₽",
    priceValue: 6490,
    occasion: "mothers-day",
    bestSeller: false,
    stems: "17 hand-selected stems",
    vaseLife: "7–9 days",
    fragrance: "Fresh morning",
    palette: ["#ECC6C2", "#F7F1E8", "#657452"],
    sizeNote: "Medium Atelier Bouquet (approx. 36 cm height)",
    description:
      "Dewy pastel petals gathered at dawn with soft ivory undertones and gentle fragrance that unfolds indoors.",
    careNote:
      "Remove any leaves sitting below the waterline to keep stems crisp longer.",
  },
  {
    id: 10,
    slug: "crimson-velvet",
    image: f_1,
    collection: "PREMIUM COLLECTION",
    title: "Crimson Velvet",
    price: "8,190 ₽",
    priceValue: 8190,
    occasion: "romance",
    bestSeller: false,
    stems: "27 hand-selected stems",
    vaseLife: "8–10 days",
    fragrance: "Classic rose",
    palette: ["#8A1C2A", "#D79CA2", "#3D4C2D"],
    sizeNote: "Grand Statement Bouquet (approx. 46 cm height)",
    description:
      "Deep botanical reds paired with warm berries and dark olive foliage for bold, expressive moments.",
    careNote:
      "Re-cut stems under cool running water to maximize hydration.",
  },
  {
    id: 11,
    slug: "sunlit-celebration",
    image: f_2,
    collection: "SEASONAL COLLECTION",
    title: "Sunlit Celebration",
    price: "5,890 ₽",
    priceValue: 5890,
    occasion: "birthday",
    bestSeller: false,
    stems: "19 hand-selected stems",
    vaseLife: "7–9 days",
    fragrance: "Bright citrus-floral",
    palette: ["#E6A85C", "#F6E7CB", "#546642"],
    sizeNote: "Classic Bouquet (approx. 38 cm height)",
    description:
      "Radiant seasonal blooms designed to fill any room with warmth, color, and celebratory energy.",
    careNote:
      "Best displayed in bright, indirect daylight in a wide-neck ceramic vase.",
  },
  {
    id: 12,
    slug: "ivory-atelier",
    image: f_3,
    collection: "BRIDAL & BESPOKE",
    title: "Ivory Atelier",
    price: "9,490 ₽",
    priceValue: 9490,
    occasion: "wedding",
    bestSeller: false,
    stems: "29 hand-selected stems",
    vaseLife: "8–10 days",
    fragrance: "Soft white floral",
    palette: ["#F8F4EC", "#D9D2C5", "#51623D"],
    sizeNote: "Bridal & Ceremony Edition (approx. 42 cm height)",
    description:
      "Architectural whites, cream garden roses, and trailing greenery composed with couture floral balance.",
    careNote:
      "Delivered in a hydration wrap so petals stay pristine through the ceremony.",
  },
  {
    id: 13,
    slug: "spring-awakening",
    image: f_5,
    collection: "SEASONAL COLLECTION",
    title: "Spring Awakening",
    price: "5,490 ₽",
    priceValue: 5490,
    occasion: "spring",
    bestSeller: false,
    stems: "21 hand-selected stems",
    vaseLife: "7–9 days",
    fragrance: "Crisp green",
    palette: ["#DCE0C6", "#F4E0A3", "#4A5A36"],
    sizeNote: "Fresh Market Bundle (approx. 37 cm height)",
    description:
      "Crisp seasonal stems and airy garden greens reminiscent of a quiet morning walk through botanical glasshouses.",
    careNote:
      "Keep in a cool room overnight to extend tulip and blossom longevity.",
  },
  {
    id: 14,
    slug: "botanical-atelier-set",
    image: giftAtelier,
    collection: "GIFTS & SETS",
    title: "Botanical Atelier Gift Set",
    price: "4,490 ₽",
    priceValue: 4490,
    occasion: "gratitude",
    bestSeller: false,
    stems: "Vase, soy candle, brass shears & eucalyptus",
    vaseLife: "Forever keepsake",
    fragrance: "Cedar, fig & eucalyptus",
    palette: ["#EAE4D9", "#B68D4C", "#5B6D49"],
    sizeNote: "4-Piece Curated Gift Box",
    description:
      "Our matte fluted ceramic vase paired with an amber soy candle, brushed brass stem shears, and dried silver-dollar eucalyptus.",
    careNote:
      "Use the precision brass shears to keep every fresh bouquet cleanly angled.",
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

export const GIFT_ADDONS = [
  {
    id: 101,
    image: giftAtelier,
    collection: "ATELIER KEEPSAKE",
    title: "Fluted Ceramic Vase",
    price: "2,290 ₽",
    priceValue: 2290,
    stems: "Matte stoneware • 22 cm",
    description:
      "Hand-finished off-white ceramic vessel proportioned for our Signature and Premium bouquets.",
  },
  {
    id: 102,
    image: giftAtelier,
    collection: "BOTANICAL SCENT",
    title: "Fig & Eucalyptus Candle",
    price: "1,690 ₽",
    priceValue: 1690,
    stems: "45-hour soy wax burn",
    description:
      "Warm amber glass candle hand-poured with botanical essential oils.",
  },
  {
    id: 103,
    image: giftAtelier,
    collection: "FLORIST TOOL",
    title: "Brass Stem Shears",
    price: "1,490 ₽",
    priceValue: 1490,
    stems: "Brushed solid brass",
    description:
      "Clean carbon-edge blades designed for effortless 45-degree stem trimming.",
  },
  {
    id: 104,
    image: bouquetLavender,
    collection: "DRIED BOTANICALS",
    title: "French Lavender Bundle",
    price: "1,290 ₽",
    priceValue: 1290,
    stems: "Aromatic dried stems",
    description:
      "Sun-dried lavender stalks tied with natural linen twine for bedrooms and studios.",
  },
];

export const BOUQUET_SIZES = [
  { key: "petite", label: "Petite", stemNote: "-4 stems", delta: -900 },
  { key: "signature", label: "Signature", stemNote: "As pictured", delta: 0 },
  { key: "grand", label: "Grand", stemNote: "+8 lush stems", delta: 1800 },
];

export const ATELIER_CRAFT_STORIES = [
  {
    id: "spiral",
    tag: "Technique",
    title: "Hand-Tied Spiral Architecture",
    desc: "Every bouquet is spiraled by hand so stems stand naturally with air, light, and generous movement.",
    image: bouquetPeony,
  },
  {
    id: "palette",
    tag: "Color Stories",
    title: "Botanical Tone & Texture",
    desc: "We layer garden roses, ranunculus, orchids, and wild herbs to balance delicate petals with tactile foliage.",
    image: bouquetDahlia,
  },
  {
    id: "hydration",
    tag: "Freshness",
    title: "Cold-Chain Morning Harvest",
    desc: "Cut at dawn and delivered in aquapacks so every arrangement opens gracefully over a full week indoors.",
    image: bouquetLavender,
  },
];

export const WEDDING_SUITES = [
  {
    id: "intimate",
    title: "Intimate Elopement",
    image: bouquetOrchid,
    desc: "Architectural bridal bouquet, groom boutonniere, and two sculptural ceremony arrangements.",
    timeline: "2–4 weeks notice",
    includes: ["1 Bridal Bouquet", "1 Boutonniere", "2 Ceremony Vessels"],
  },
  {
    id: "atelier",
    title: "Full Atelier Reception",
    image: bigflowerImage,
    desc: "Bespoke bridal suite, floral arch installation, and seasonal dining tablescapes.",
    timeline: "6–12 weeks notice",
    includes: ["Bridal & Bridesmaid Suite", "Ceremony Arch", "Table Centerpieces"],
  },
  {
    id: "rehearsal",
    title: "Botanical Welcome Dinner",
    image: bouquetPeony,
    desc: "Meadow runners, bud vases, and candlelit seasonal greenery for evening gatherings.",
    timeline: "3–6 weeks notice",
    includes: ["Meadow Table Runners", "12 Bud Vases", "Taper Candle Styling"],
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

export const REWARD_WAYS = [
  {
    title: "Every Bouquet Order",
    points: "5–12% back",
    desc: "Automatically collect Bloom Points whenever you send flowers or gift sets.",
  },
  {
    title: "Personal Finishing Touch",
    points: "+150 pts",
    desc: "Earn bonus points when pairing arrangements with keepsake wraps or ceramic vessels.",
  },
  {
    title: "Annual Milestone Date",
    points: "+300 pts",
    desc: "Receive seasonal birthday & anniversary points toward your next celebration.",
  },
];

export const STEM_CARE_STEPS = [
  {
    step: "01",
    title: "Unwrap Gently",
    desc: "Remove the hydration wrap over a sink and loosen the binding ribbon if placing in a wide vessel.",
  },
  {
    step: "02",
    title: "Trim at 45 Degrees",
    desc: "Snip 1.5 cm off each stem with clean sharp shears to maximize water absorption.",
  },
  {
    step: "03",
    title: "Clean Cool Water",
    desc: "Fill a spotless vase two-thirds with cool water and clear any leaves below the waterline.",
  },
  {
    step: "04",
    title: "Refresh Every 48 Hours",
    desc: "Swap water every two days and keep blooms away from direct sunlight, fruit bowls, and heaters.",
  },
];

export const DELIVERY_ZONES = [
  "Moscow, Russia",
  "Saint Petersburg, Russia",
  "Kazan, Russia",
];
