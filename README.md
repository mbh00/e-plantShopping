# Paradise Nursery – Plant Shop Cart

React + Vite single-page experience for an online plant shop. Features landing, product listing, and shopping cart views backed by Redux Toolkit state and styled with Tailwind CSS.

## Features
- Landing hero with background image, brand story, and CTA to browse plants
- Product listing with 6+ curated houseplants across multiple categories; add-to-cart per card
- Cart page with quantity increase/decrease, delete, per-item subtotals, live totals, and checkout CTA
- Sticky nav with cart badge reflecting total quantity; simple page navigation state
- Tailwind CSS for layout/theme and Redux Toolkit + React Redux for cart state (no backend)

## Stack
- React 19 + Vite
- Redux Toolkit, React Redux
- Tailwind CSS 3, PostCSS, Autoprefixer

## Scripts
- `npm run dev` – start dev server
- `npm run build` – production build
- `npm run preview` – preview build
- `npm run lint` – lint sources

## Getting Started
1) Install deps: `npm install`
2) Run dev server: `npm run dev`
3) Open the shown localhost URL to explore landing → products → cart.

## Project Structure (key files)
- `src/App.jsx` – page switching for landing, products, cart
- `src/components/Navbar.jsx` – sticky nav + cart badge
- `src/components/Landing.jsx` – hero with background and CTAs
- `src/components/ProductGrid.jsx` – catalog cards with add-to-cart
- `src/components/CartPage.jsx` – cart interactions and totals
- `src/data/plants.js` – seeded plant catalog
- `src/store/cartSlice.js`, `src/store/store.js` – Redux Toolkit cart state
- `src/index.css`, `tailwind.config.js` – global styles and Tailwind setup

## Notes
- All data is generated in-app; no database or API calls.
- Checkout action is mocked for demo purposes.
