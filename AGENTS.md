# AGENTS.md — Design & Development Rules for Sugandham Bakes & Cakes

## Project Identity
- **Client**: Sugandham Bakes and Cakes, Anupuram, Tamil Nadu
- **Tone**: Warm, artisanal, human, locally rooted — NOT corporate SaaS
- **Stack**: Astro 5 + Tailwind CSS + Svelte (islands only)

---

## Design Rules (Non-Negotiable)

### Typography
- **Display/Headings**: `Cormorant Garamond` — always. Never `Inter`, `Roboto`, or `system-ui`.
- **Body**: `Lora` — warm serif, 400/500/600 weights only.
- **Accents/Labels**: `Dancing Script` — use sparingly for the "handwritten feel."
- Font sizes: use `clamp()` or Tailwind responsive utilities, never fixed `px`.

### Color Palette
| Token | Hex | Usage |
|-------|-----|-------|
| `vanilla` | `#FDFDFD` | Primary background |
| `espresso` | `#2D2926` | Primary text |
| `caramel` | `#C4862B` | Brand accent, CTAs |
| `caramel-light` | `#E8A94A` | Hover states on dark bg |
| `wheat` | `#E8D5B7` | Borders, subtle fills |
| `cream` | `#FAF6EE` | Section alternates |
| `sage` | `#8A9A5B` | Secondary accent |
| `ginger` | `#B5541B` | Hover states on light bg |

**Never use** plain `red`, `blue`, `green`, `purple`, or default Tailwind colors (`blue-500` etc.) for brand elements.

### Layouts
- **NO rigid equal-column grids.** Use `grid-template-areas` or `col-span` asymmetry.
- Section transitions: always use `<WaveDivider>` or `clip-path` diagonal cuts.
- Organic shapes for image containers: `blob-shape` class or custom `border-radius` values.
- Clip-path variants per `<ProductCard>` `index` prop — vary them, never repeat.

### SVG Accents
- Use `<HandDrawnAccent>` component for all section heading decorations.
- Hand-drawn underlines: `type="underline"` on `caramel` color.
- Never use straight `<hr>` dividers — use SVG waves or organic borders.

### Animations
- Hero blob backgrounds: `animate-float` (CSS keyframe, no JS).
- Grain overlay: CSS `animation: grain` on `body::before` — always present.
- Hover transitions: `duration-300` to `duration-500` — smooth, not snappy.
- No `@keyframes` with `transform: scale()` > 1.08 — keep it subtle.

### Images
- **Always** use `<Image>` from `astro:assets` — never `<img>` directly.
- Format: `format="avif"` on all product images.
- `loading="eager"` only for hero/above-fold images. Everything else: `loading="lazy"`.
- Provide descriptive `alt` text with location keyword "Anupuram" for SEO.

---

## Component Rules

### `<ProductCard>`
- Always pass `index` prop (0, 1, 2) to get unique clip-path and border-radius per card.
- `variant` prop: `"default"` | `"wide"` | `"tall"` — use `"tall"` for hero product only.
- Never add inline `style` overrides outside the component.

### `<BakingSchedule>`
- Svelte island — always use `client:visible` (not `client:load`).
- Edit batch times only in `src/data/schedule.ts` (component reads from there — planned).
- Colors per product via CSS `--card-color` custom property.

### `<Nav>`
- Mobile drawer anchors to bottom — **never** to top. Thumb-zone compliance.
- Touch targets minimum `44px` height/width (WCAG 2.5.5).
- Frosted glass triggers via IntersectionObserver on `#hero-sentinel`.

---

## SEO Rules
- Every page: unique `<title>` and `<meta name="description">`.
- Use keyword `"Anupuram"` in at least one `alt` tag per product image.
- `LocalBusiness` JSON-LD in `<BaseLayout>` — update address/phone when known.
- `<h1>` only once per page.

## Performance Rules
- Zero client-side JS except the Svelte island.
- No `client:load` unless absolutely necessary — prefer `client:visible`.
- Images: always avif, always width/height specified, always lazy (except hero).
- No third-party scripts except Google Fonts (preconnect in `<head>`).

---

## File Structure
```
src/
  assets/          ← product images (PNG → avif at build)
  components/      ← Astro + one Svelte file
  layouts/         ← BaseLayout.astro only
  pages/           ← index.astro (single page)
  styles/          ← global.css (Tailwind base)
public/
  icons/           ← PWA icons
  manifest.webmanifest
  favicon.svg
```
