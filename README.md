# OrgaFlow (Flowers) — Artisanal Floral Storefront

A modern, multi-screen React floral storefront built with **Vite**, **Tailwind CSS v4**, and **React Router**. Designed with an editorial botanical aesthetic, bespoke floral studio photography, responsive layouts across desktop and mobile, scroll-triggered reveal animations, and interactive client-side bag, wishlist, and personalization studio state.

## Highlights & Features

- **14 Curated Floral Arrangements & Gift Sets:** Featuring Signature, Premium, Seasonal, Bridal & Bespoke bouquets (including Blush Serenity, Coral Peony Atelier, Apricot Sunburst, Burgundy Dahlia, Lavender Mist, White Orchid Serenity, and Botanical Atelier Gift Set) with color palette swatches, stem counts, fragrance profiles, and vase-life notes.
- **6 Occasion Guides:** Romance, Birthday, Wedding, Mother's Day, Spring, and Gratitude & Calm—each with curated palettes, recommended stems, and florist gifting tips.
- **Enhanced Glassmorphic Navbar:** Sticky scroll-aware navigation with dropdown previews, live search redirecting to `/collections?q=...`, mobile drawer menu, active delivery city indicator, and real-time Wishlist & Bag badge counters.
- **Interactive Floral Cards:**
  - **Occasion Cards (`CategoryCard`):** Clickable occasion cards navigating directly to `/occasions/:slug`.
  - **Product Cards (`ProductCard`):** Wishlist heart toggles, collection pills, color swatches, stem & vase-life metadata, `"View details"` routing to `/bouquets/:id`, and one-click add-to-bag actions.
  - **Finishing Touches (`PersonalizedCard`):** Interactive wrap, ribbon, and keepsake selection synchronized across the Home strip, Bouquet Detail view, Gifts Studio, and Shopping Bag.
- **Motion & Accessibility:** GPU-friendly `IntersectionObserver` scroll reveals (`Reveal.jsx`), `prefers-reduced-motion` support, semantic HTML landmarks, and accessible keyboard focus rings.

## Application Routes

| Route | Screen | Description |
| :--- | :--- | :--- |
| `/` | Home | Hero with delivery city switcher, 6 Occasions, Best Sellers with collection tabs, Botanical Craft Showcase, Finishing Touches strip, Trust Guarantees & Rewards |
| `/collections` | Collections | Filterable (`Signature`, `Premium`, `Seasonal`, `Bridal`, `Gifts`), occasion-filterable, sortable, and searchable catalog of all 14 items |
| `/bouquets/:id` | Bouquet Detail | Sticky gallery, botanical specs grid (vase life, fragrance, palette), proportion tier selector (`Petite`, `Signature`, `Grand`), wrap selector, quantity stepper & care notes |
| `/occasions/:slug` | Occasions | Interactive 6-occasion tabs, floral mood spotlight, color palette swatches, gifting etiquette & matching bouquets |
| `/gifts` | Gifts & Add-ons Studio | Interactive wrap/keepsake selector, live handwritten cotton card preview, and 4 curated add-on keepsakes (vase, candle, brass shears, lavender bundle) |
| `/weddings` | Weddings Atelier | Bridal suite lookbook with itemized inclusions, palette swatches, 3-step studio timeline, and consultation inquiry form |
| `/rewards` | Bloom Points Rewards | Loyalty membership activation, ways to earn points, and 3-tier rewards breakdown (`Seedling`, `Blossom`, `Botanist`) |
| `/cart` | Shopping Bag | Line items, quantity controls, selected finishing touch, enclosure note display & order summary |
| `/wishlist` | Wishlist | Saved favorite bouquets with quick bag actions |
| `/account` | Account & Preferences | Tabbed studio profile, default delivery city switcher, and loyalty overview |
| `/about` | About OrgaFlow | Atelier philosophy, 3 sourcing pillars, and botanical craft gallery |
| `/care` | Customer Care | Delivery highlights, 4-step stem care ritual, interactive FAQ accordion, and florist contact form |
| `/legal` | Legal & Policies | Tabbed viewer for Terms, Privacy, Cookies, and Refund policies |

## Tech Stack

- **React 19** (`react`, `react-dom`)
- **React Router DOM 7** (`react-router-dom`)
- **Tailwind CSS v4** (`tailwindcss`, `@tailwindcss/vite`)
- **Lucide React** (`lucide-react`) & **React Icons** (`react-icons`)
- **Vite 8** & **ESLint 9**

## Quick Start

Prerequisites: Node.js 18+ and npm.

```bash
cd Frontend
npm install
npm run dev
```

### Lint & Production Build

```bash
cd Frontend
npm run lint
npm run build
npm run preview
```

## Project Structure

```text
Frontend/
├── index.html
├── package.json
├── vite.config.js
├── eslint.config.js
└── src/
    ├── App.jsx                   # Route table wrapped in StoreProvider
    ├── main.jsx                  # React root + BrowserRouter
    ├── index.css                 # Fonts, Tailwind v4 theme tokens & reveal keyframes
    ├── assets/                   # Bouquet, category, logo & studio gift photography
    ├── context/
    │   ├── StoreContext.js       # Context & useStore hook
    │   └── StoreProvider.jsx     # Cart, wishlist, delivery city & finishing-touch state
    ├── data/
    │   └── storeData.js          # Centralized bouquets, occasions, add-ons, craft & rewards data
    ├── components/               # Layout, Navbar, Hero, Footer, Cards, Reveal, Reward
    ├── sections/                 # Home Category, BestSeller & EditorialShowcase sections
    └── pages/                    # Distinct route-level screens
```
