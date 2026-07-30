# Bundle Builder

Single-page application for configuring a security bundle — pick products, choose plans, add sensors and accessories. Built with Vite 8, React 19, TypeScript 6, Tailwind CSS v4, and Zustand 5.

> **Live preview:** [bundle-builder-nine-umber.vercel.app](https://bundle-builder-nine-umber.vercel.app)

## Stack

| Layer            | Technology                                |
|------------------|------------------------------------------|
| Frontend         | React 19                                  |
| Build            | Vite 8 + `@vitejs/plugin-react`          |
| Language         | TypeScript 6                              |
| Styling          | Tailwind CSS v4 (`@tailwindcss/vite`)    |
| State            | Zustand 5 with `persist` middleware       |
| Package Manager  | pnpm                                      |

## Prerequisites

- Node.js 20+
- pnpm 9+ or npm 

## Getting Started

```bash
git clone <repo-url>
cd bundle-builder
pnpm install or npm install
pnpm run dev or npm run dev
```

Open the URL shown in the terminal (default `http://localhost:5173`).

## Available Scripts

| Command          | Description                        |
|------------------|------------------------------------|
| `pnpm dev`       | Start development server           |
| `pnpm build`     | `tsc -b && vite build`             |
| `pnpm preview`   | Preview production build           |
| `pnpm lint`      | ESLint on all files                |

## Project Structure

```
src/
├── App.tsx                        # Root component — accordion layout
├── main.tsx                       # React entry point
├── index.css                      # Tailwind import + CSS variables + theme tokens
├── assets/
│   ├── icons/                     # SVG icons (arrow-down, camera, shield, etc.)
│   └── images/                    # Product images + warranty badge
├── components/
│   ├── product/                   # Product-related components
│   │   ├── ExtraProtection.tsx    # Step 4 — accessory cards
│   │   ├── ProductBadge.tsx       # "Save X%" badge
│   │   ├── ProductCard.tsx        # Single product card
│   │   ├── ProductPricing.tsx     # Price + quantity counter
│   │   ├── ProductVariants.tsx    # Color/style selector
│   │   ├── ProductsGrid.tsx       # Step 1 — product grid
│   │   └── SensorsGrid.tsx        # Step 3 — sensor grid
│   ├── step/                      # Step-level layout
│   │   ├── PlansGrid.tsx          # Step 2 — plan selection
│   │   ├── StepCard.tsx           # Expandable accordion panel
│   │   └── StepContent.tsx        # Routes step ID → step component
│   ├── summary/                   # Order summary sidebar
│   │   ├── EmptySummary.tsx       # Empty state
│   │   ├── OrderSummary.tsx       # Summary panel root
│   │   ├── SelectedPlan.tsx       # Selected plan row
│   │   ├── ShippingInfo.tsx       # Shipping cost row
│   │   ├── SummaryFooter.tsx      # Total, savings, checkout button
│   │   ├── SummaryGrid.tsx        # Category-based list
│   │   └── SummaryItem.tsx        # Single item row
│   └── ui/                        # Reusable primitives
│       ├── Counter.tsx            # +/- quantity control
│       ├── DelPrice.tsx           # Strikethrough price
│       └── ItemBadge.tsx          # Text badge
├── constants/
│   ├── icons.ts                   # Icon imports map
│   ├── images.ts                  # Image imports map
│   ├── plans.ts                   # Plan data (hardcoded)
│   ├── products.ts                # Product catalog (hardcoded)
│   └── steps.ts                   # Step definitions
├── helpers/
│   ├── formatPrice.ts             # USD currency formatting (Intl.NumberFormat)
│   └── truncateContent.ts         # String truncation
├── hooks/
│   └── useTranslations.ts         # Type-safe translation hook
├── store/
│   ├── cartStore.ts               # Zustand store (bundle, activeVariants, actions)
│   └── selectors.ts               # Derived state (getCameraItems, getTotal, etc.)
├── translations/
│   └── en.json                    # English translation strings
└── types/
    ├── plan.type.ts               # PlanType interface
    ├── product.type.ts            # Product, variant interfaces
    └── step.type.ts               # Steps union type, StepType interface
```

## Architecture

### State Management

A single Zustand store (`cartStore.ts`) holds the `bundle` (array of products with quantities and variants) and `activeVariants` (currently selected variant per product). Actions include `setCartItems`, `setActiveVariant`, `increaseQuantity`, `decreaseQuantity`. The `persist` middleware syncs to `localStorage` under `"bundle-storage"`.

Derived state lives in `selectors.ts` (e.g., `getCameraItems`, `getSubtotal`, `getTotal`, `getSavings`) and components subscribe to minimal slices to avoid unnecessary re-renders.

### Component Tree

```
App
├── StepCard (×4)
│   └── StepContent → ProductsGrid / PlansGrid / SensorsGrid / ExtraProtection
│       └── ProductCard → ProductBadge, ProductVariants, ProductPricing (Counter, DelPrice)
└── OrderSummary
    ├── SummaryGrid → SummaryItem → Counter, DelPrice
    ├── SelectedPlan → DelPrice
    ├── ShippingInfo → DelPrice
    ├── EmptySummary (conditional)
    └── SummaryFooter → ItemBadge, DelPrice
```

### Layout

Single-page accordion — all four steps visible vertically. Clicking a step header toggles its content via CSS `max-height` + `opacity` transitions (500ms). No router; `activeStep` is local state in `App.tsx`.

### Data

All product and plan data is hardcoded in `src/constants/`. No API layer, no authentication, no server-side logic.

### Accessibility

- All interactive elements are keyboard accessible (Enter/Space, `tabIndex`, `role="button"`)
- Disabled states use `cursor-not-allowed` and reduced opacity
- Images include descriptive `alt` attributes
- Quantity counters use native `<button>` elements with disabled state

## Assumptions & Constraints

- Single locale (English), no i18n library
- No routing — accordion layout instead of multi-page wizard
- No API layer — all data is client-side and hardcoded
- No authentication, authorization, or server-side logic
- No test suite
- No database — Zustand persist to `localStorage` is the only persistence
- TypeScript strict mode is not enabled
- `tsconfig` sets `skipLibCheck: true` and `erasableSyntaxOnly: true` (TypeScript 6)
