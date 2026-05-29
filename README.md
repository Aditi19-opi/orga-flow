# Flowers

A small React frontend project built with Vite. This repository contains the UI for the Flowers app — a simple component-driven storefront showcasing product cards, categories, and rewards.

## Features

- Component-based React UI (cards, hero, navbar, footer)
- Fast dev experience with Vite and HMR
- Ready-to-extend structure for product listings and personalization

## Tech stack

- React (JSX)
- Vite
- ESLint

## Quick start

Prerequisites: Node.js 16+ and npm or yarn.

```bash
cd Frontend
npm install
npm run dev
```

Build for production:

```bash
cd Frontend
npm run build
npm run preview
```

## Project structure

- Frontend/
  - package.json — project scripts and deps
  - vite.config.js — Vite config
  - src/
    - App.jsx, main.jsx — entry and root app
    - components/ — UI components (CategoryCard, ProductCard, Navbar, Footer, etc.)
    - pages/ — page-level routes (Home)
    - sections/ — composed page sections (Category, BestSeller)

See the frontend-specific README at Frontend/README.md for more details about the UI template and tooling.

## Contributing

PRs and issues are welcome. For small changes, open a branch, make the change, and submit a pull request.

## License

Add your preferred license here.
