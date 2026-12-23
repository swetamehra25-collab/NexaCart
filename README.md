# NexaCart

NexaCart is a polished, responsive marketplace concept for technology and everyday living. Explore a curated catalog, open dedicated product pages, save favorites, and manage a persistent shopping bag. Its account area includes editable local profile details, address management, and clearly labeled sample order history and tracking.

## Features

- Responsive marketplace with a multi-level sticky header, hero campaign, eight visual categories, 24 products, discovery shelves, promotions, newsletter, and footer.
- Dedicated product pages with specifications, quantity selection, related items, and wishlist/cart actions.
- Product search across product names, descriptions, and categories; category filtering and sorting by price or rating.
- LocalStorage-backed cart with live item count, quantity controls, removal, subtotal, and a thoughtful empty state.
- Persistent wishlist with homepage and account saved-product views.
- Account dashboard with local profile editing, editable delivery addresses, and sample online/recent/past/pending orders with a demonstration tracking timeline.
- Newsletter email validation with success feedback.
- Mobile navigation, animated shopping-bag drawer, accessible labels, and add-to-bag notifications.
- Frontend-only sample checkout. No payment processing, authentication, or backend is included.

## Technology stack

- React 19 and JavaScript ES modules
- Vite
- React Router
- React Context API and Hooks
- Lucide React icons
- CSS3 and LocalStorage

## Installation

Requirements: Node.js 20.19+ or 22.12+ and npm.

```bash
npm install
```

## Run locally

```bash
npm run dev
```

Vite prints the local development URL after startup. To create and preview a production build:

```bash
npm run build
npm run preview
```

## Project structure

```text
src/
  components/       Reusable storefront, product, cart, and layout components
  context/          LocalStorage-backed cart and wishlist providers
  data/             Curated product and category catalog
  hooks/            Cart and wishlist context hooks
  styles/           Responsive storefront design system
  App.jsx           Storefront composition and product discovery state
  App.css           Storefront stylesheet entry point
  index.css         Global typography, colors, and base styles
  main.jsx          React application entry point
```

## Deploy to Vercel

1. Push this project to a Git provider and import the repository at [Vercel](https://vercel.com/new).
2. Select the **Vite** framework preset.
3. Set the build command to `npm run build` and the output directory to `dist` (Vercel generally detects these values automatically).
4. No environment variables are required. Deploy and use the generated URL to share the site.

Product photography is loaded from Unsplash URLs and web fonts from Google Fonts, so an internet connection is required for those remote assets.
