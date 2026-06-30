# Lenore Capsule

A **minimalist fashion e-commerce** experience — curated essentials, clean design, zero clutter.

Built with Next.js 16, React 19, TypeScript, and Tailwind CSS v4. Designed for Ethiopia, priced in ETB, with local payment methods and Telegram-based order confirmation.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router, Turbopack) |
| UI Library | React 19 |
| Language | TypeScript 5 |
| Styling | Tailwind CSS v4 (`@tailwindcss/postcss`) |
| Fonts | Geist (sans) + Instrument Serif (serif) via `next/font/google` |
| Images | `next/image` — local JPEGs + remote payment logos |
| State | React Context + localStorage (cart persistence) |
| Linting | ESLint 9 with `eslint-config-next` |

## Features

- **Curated product catalog** — 12 pieces across Tops, Bottoms, Outerwear, and Accessories
- **Product details** — image, description, material, size selector, add-to-cart
- **Shopping cart** — item list, quantity controls, remove, total, localStorage persistence
- **Checkout** — order summary with local payment methods (CBE, Abyssinia Bank, Telebirr)
- **Order fulfilment** — Telegram confirmation to `@imbefiker`
- **Responsive design** — mobile hamburger menu, sticky navbar with backdrop blur
- **Brand storytelling** — About page, Hero, Testimonials, Newsletter section

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server (Turbopack) |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |

## Project Structure

```
lenore-capsule/
├── app/                  # Next.js App Router pages
│   ├── layout.tsx        # Root layout (fonts, Navbar, Footer, CartProvider)
│   ├── page.tsx          # Homepage (Hero, Featured, Story, Testimonials, Newsletter)
│   ├── about/            # Brand story
│   ├── cart/             # Shopping cart
│   ├── checkout/         # Payment & order confirmation
│   └── product/[id]/     # Dynamic product detail page
├── components/           # Reusable UI components
│   ├── layout/           # Navbar, Footer
│   ├── Hero.tsx
│   ├── FeaturedCollection.tsx
│   ├── ProductCard.tsx
│   ├── BrandStory.tsx
│   ├── Testimonials.tsx
│   └── Newsletter.tsx
├── context/              # React Context (cart state + localStorage)
├── data/                 # Static product data (future: MongoDB)
├── public/images/        # Product photography + hero image
└── next.config.ts        # Remote patterns for external images
```

## Roadmap

- [ ] Admin dashboard
- [ ] MongoDB integration (replace static data)
- [ ] Backend order storage
- [ ] Real payment gateway integration
- [ ] Order history & user accounts
