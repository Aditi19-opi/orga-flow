# OrgaFlow (Flowers) — Artisanal Floral Storefront

A modern, multi-screen React floral storefront built with **Vite**, **Tailwind CSS v4**, and **React Router**. Designed with an editorial botanical aesthetic, responsive layouts across desktop and mobile, scroll-triggered reveal animations, and interactive client-side bag, wishlist, and personalization studio state.

## Highlights & Features

- **Multi-Screen Storefront Navigation:** Dedicated routes for every navigation item, footer link, card action, and utility view—each with a distinct layout.
- **Enhanced Glassmorphic Navbar:** Sticky scroll-aware navigation with dropdown previews, live search redirecting to `/collections?q=...`, mobile drawer menu, and real-time Wishlist & Bag badge counters.
- **Interactive Floral Cards:**
  - **Occasion Cards (`CategoryCard`):** Clickable occasion cards navigating directly to `/occasions/:slug`.
  - **Product Cards (`ProductCard`):** Wishlist heart toggles, collection pills, stem metadata, `"View details"` routing to `/bouquets/:id`, and one-click add-to-bag actions.
  - **Finishing Touches (`PersonalizedCard`):** Interactive wrap, ribbon, and keepsake selection synchronized across the Home strip, Bouquet Detail view, Gifts Studio, and Shopping Bag.
- **Motion & Accessibility:** GPU-friendly `IntersectionObserver` scroll reveals (`Reveal.jsx`), `prefers-reduced-motion` support, semantic HTML landmarks, and accessible keyboard focus rings.

## Application Routes

| Route | Screen | Description |
| :--- | :--- | :--- |
| `/` | Home | Editorial Hero with city selector, Occasions, Best Sellers, Finishing Touches strip, Trust Guarantees & Rewards |
| `/collections` | Collections | Filterable (`Signature`, `Premium`, `Seasonal`, `Bridal`), sortable, and searchable bouquet catalog |
| `/bouquets/:id` | Bouquet Detail | Sticky gallery, stem notes, wrap selector, quantity stepper, care accordion, and related bouquets |
| `/occasions/:slug` | Occasions | Interactive occasion tabs, floral mood spotlight, gifting advice, and matching bouquets |
| `/gifts` | Gifts & Add-ons Studio | Interactive wrap/keepsake selector paired with a live handwritten cotton card preview |
| `/weddings` | Weddings Atelier | Bridal suite lookbook, 3-step studio process timeline, and consultation inquiry form |
| `/rewards` | Bloom Points Rewards | Loyalty membership showcase and 3-tier rewards breakdown (`Seedling`, `Blossom`, `Botanist`) |
| `/cart` | Shopping Bag | Line items, quantity controls, selected finishing touch, enclosure note preview & order summary |
| `/wishlist` | Wishlist | Saved favorite bouquets with quick bag actions |
| `/account` | Account & Preferences | Tabbed studio profile, default delivery city switcher, and loyalty overview |
| `/about` | About OrgaFlow | Atelier philosophy, sourcing pillars, and sustainability standards |
| `/care` | Customer Care | Moscow delivery highlights, interactive FAQ accordion, and florist contact form |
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
    ├── assets/                   # Bouquet, category, logo & gift-box images
    ├── context/
    │   ├── StoreContext.js       # Context & useStore hook
    │   └── StoreProvider.jsx     # Cart, wishlist, delivery city & finishing-touch state
    ├── data/
    │   └── storeData.js          # Centralized bouquets, occasions, touches & tiers data
    ├── components/               # Layout, Navbar, Hero, Footer, Cards, Reveal, Reward
    ├── sections/                 # Home Category & BestSeller sections
    └── pages/                    # Distinct route-level screens
```
