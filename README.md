# Legal Work Platform — Hero Section

A pixel-faithful recreation of the "Legal Work Platform" hero section built with **Next.js 14**, **Tailwind CSS**, and **Framer Motion**.

## Quick Start

### Prerequisites
- Node.js 18+
- npm (comes with Node)

### Steps

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev
```

Then open **http://localhost:3000** in your browser.

---

## Project Structure

```
legal-hero/
├── app/
│   ├── layout.tsx        # Root layout (fonts, metadata)
│   ├── page.tsx          # Main page
│   └── globals.css       # Tailwind + global keyframes
├── components/
│   ├── FloatingCard.tsx  # Reusable pill & portal card components
│   └── HeroSection.tsx   # Main hero layout
├── tailwind.config.js
├── next.config.js
└── package.json
```

## Component API

### `<FloatingCard />`

| Prop        | Type                                    | Description                        |
|-------------|-----------------------------------------|------------------------------------|
| `label`     | `string`                                | Text inside the pill               |
| `icon`      | `ReactNode`                             | Icon element (lucide-react)        |
| `color`     | `"blue" \| "orange" \| "dark" \| "dark-gold"` | Background color variant    |
| `rotation`  | `number`                                | Degrees of CSS rotation            |
| `delay`     | `number`                                | Animation entrance delay (seconds) |
| `className` | `string`                                | Tailwind positioning classes       |

### `<PortalCard />`

Unique "message card" variant with avatar, accent bar, name, message preview, and ticket reference.

## Responsive Behavior

- **Desktop (md+):** Full floating pills layout with Framer Motion animations
- **Mobile:** Pills visual is hidden; a simplified flat pill-tag row is shown instead

## Bonus Features Implemented

- ✅ Framer Motion entrance animations (staggered `floatIn`)
- ✅ Continuous floating animation (`y: [0, -10, 0]`, infinite)
- ✅ Hover scale effect on each pill
- ✅ Background blurred blob shapes
- ✅ Typography hierarchy (H1 bold vs body muted)
- ✅ Responsive layout
