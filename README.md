# job-task

Single-page application bootstrapped with Vite 8, React 19, TypeScript 6, Tailwind CSS v4, and Zustand 5.

## Quick Start

```bash
pnpm install
pnpm dev
```

Open the URL shown in the terminal (default `http://localhost:5173`).

> **Live preview:** [bundle-builder-nine-umber.vercel.app](https://bundle-builder-nine-umber.vercel.app)

## Stack

| Layer | Choice |
|-------|--------|
| Framework | React 19 |
| Build | Vite 8 + `@vitejs/plugin-react` |
| Language | TypeScript 6 |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`) |
| State | Zustand 5 with `persist` middleware |
| Package Manager | pnpm |

## Scripts

```bash
pnpm dev       # Start dev server (default :5173)
pnpm build     # tsc -b && vite build
pnpm lint      # ESLint on all files
pnpm preview   # Preview production build
```

## Project Structure

```
src/
├── App.tsx                        # Root component — accordion layout
├── main.tsx                       # React entry point
├── index.css                      # Tailwind import + CSS variables + theme tokens
├── components/
│   ├── StepCard.tsx               # Expandable step panel (header + content)
│   ├── StepContent.tsx            # Maps step IDs to step components
│   ├── ProductsGrid.tsx           # Step 1 content — product cards
│   ├── PlansGrid.tsx              # Step 2 content — plan selection
│   ├── SensorsGrid.tsx            # Step 3 content — sensor cards
│   ├── ExtraProtection.tsx        # Step 4 content — accessory cards
│   ├── ProductCard.tsx            # Card for a single product
│   ├── ProductBadge.tsx           # "Save X%" badge
│   ├── ProductVariants.tsx        # Color/style variant selector
│   ├── ProductPricing.tsx         # Price display + quantity counter
│   ├── Counter.tsx                # +/- quantity control
│   ├── DelPrice.tsx               # Strikethrough price
│   ├── OrderSummary.tsx           # Sidebar summary panel
│   ├── SummaryGrid.tsx            # Category-based list in summary
│   ├── SummaryItem.tsx            # Single item row in summary
│   ├── SummaryFooter.tsx          # Total, savings, checkout button
│   ├── SelectedPlan.tsx           # Selected plan display
│   ├── ShippingInfo.tsx           # Shipping cost row
│   ├── EmptySummary.tsx           # Empty state for summary
│   └── ItemBadge.tsx              # Badge with text
├── store/
│   ├── cartStore.ts               # Zustand store (bundle, activeVariants, actions)
│   └── selectors.ts               # Derived state (getCameraItems, getTotal, etc.)
├── types/
│   ├── product.type.ts            # product, variant interfaces
│   ├── plan.type.ts               # planType interface
│   └── step.type.ts               # steps union type, stepType interface
├── constants/
│   ├── products.ts                # Product catalog (hardcoded)
│   ├── plans.ts                   # Plan data (hardcoded)
│   └── steps.ts                   # Step definitions
├── hooks/
│   └── useTranslations.ts         # Type-safe translation hook
├── helpers/
│   ├── formatPrice.ts             # USD currency formatting (Intl.NumberFormat)
│   └── truncateContent.ts         # String truncation
└── translations/
    └── en.json                    # English translation strings
```

## Architecture

### State Management

A single Zustand store (`cartStore.ts`) holds two values:

- **`bundle`** — array of `product` objects, each carrying a `quantity` (for standalone items) or `variants[]` with per-variant quantities
- **`activeVariants`** — `Record<productId, variantId>` tracking the currently selected variant per product

Actions: `setCartItems`, `setActiveVariant`, `increaseQuantity`, `decreaseQuantity`. Quantity is clamped at `Math.max(0, ...)` to prevent negatives.

The `persist` middleware syncs state to `localStorage` under the key `"bundle-storage"`. The custom `merge` function seeds the store with default products on first load and recalculates active variants when the bundle changes.

### Selectors

Derived state lives in `selectors.ts` and subscribes to specific slices of the store:

- `getCameraItems`, `getSensorItems`, `getAccessoryItems` — filtered by category + non-zero quantity
- `getSubtotal` — sum of `compareAtPrice ?? price` × quantity
- `getTotal` — sum of `price` × quantity
- `getSavings` — `getSubtotal - getTotal`
- `getHasItems` — whether any item has quantity > 0

Components call `useCartStore(selector)` to subscribe only to the data they need, avoiding unnecessary re-renders.

### Component Tree

```
App
├── StepCard (×4, one per step)
│   ├── StepContent
│   │   ├── ProductsGrid → ProductCard × N
│   │   ├── PlansGrid → SelectedPlan
│   │   ├── SensorsGrid → ProductCard × N
│   │   └── ExtraProtection → ProductCard × N
│   └── ProductCard
│       ├── ProductBadge
│       ├── ProductVariants (button group)
│       └── ProductPricing
│           └── Counter, DelPrice
└── OrderSummary
    ├── SummaryGrid → SummaryItem × N
    │   └── SummaryItem
    │       ├── Counter
    │       └── DelPrice
    ├── SelectedPlan
    │   └── DelPrice
    ├── ShippingInfo
    │   └── DelPrice
    ├── EmptySummary (conditional)
    └── SummaryFooter
        ├── ItemBadge
        └── DelPrice
```

### Layout

A single-page accordion layout with all four steps visible vertically. Clicking a step header toggles its content panel via CSS `max-height` + `opacity` transitions (500ms ease-in-out). No router — the `activeStep` is managed as local state in `App.tsx`.

### Type System

Domain types (`product`, `variant`, `planType`, `steps`, `stepType`) live in `src/types/`. Component prop interfaces are colocated with their component files. The `useTranslation` hook uses recursive conditional types (`NestedKeys`, `PathValue`) to provide autocomplete and type-checking on translation key paths.

### Translations

A custom `useTranslation` hook reads from `src/translations/en.json` and returns a `t()` function with full type safety. Keys use dot-separated paths (e.g., `"orderSummary.review"`). The `getNestedValue` helper resolves nested keys at runtime and throws on missing keys.

### Styling

Tailwind CSS v4 via the `@tailwindcss/vite` plugin. Custom theme tokens (`--color-primary`, `--color-active-bg`, `--color-border`, `--color-light-border`, `--radius-step`) are defined as CSS variables in `index.css` and registered in Tailwind's `@theme` directive.

### Data

All product and plan data is hardcoded in `src/constants/`. Products include cameras, sensors, and accessories with metadata (price, compareAtPrice, image path, badge text, color variants with per-variant quantities). The single plan has an id, price, compareAtPrice, and logo path.

## Accessibility

- All interactive elements (`StepCard`, `SummaryFooter` buttons) are keyboard accessible (Enter/Space handlers, `tabIndex`, `role="button"`)
- Disabled states are styled with `cursor-not-allowed` and reduced opacity
- Images include descriptive `alt` attributes
- Quantity counters use native `<button>` elements with disabled state
- Color is not the sole indicator of state (text/pricing visible alongside)

## Assumptions & Constraints

- Single locale (English), no i18n library
- No routing — accordion layout instead of multi-page wizard
- No API layer — all data is client-side and hardcoded
- No authentication, authorization, or server-side logic
- No test suite
- No database — Zustand persist to `localStorage` is the only persistence
- TypeScript strict mode is not enabled; `strictNullChecks`, `noImplicitAny`, and `noUncheckedIndexedAccess` are not configured
- `tsconfig` sets `skipLibCheck: true` and `erasableSyntaxOnly: true` (TypeScript 6)