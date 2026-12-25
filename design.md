# Zenthos Games — UI Design System (`design.md`)

> Derived by scanning every stylesheet, font config, layout, page, and component in the `ZenthosDEV` repository (`app/styles/index.css`, `app/fonts/fonts.ts`, `app/layout.tsx`, `app/(nextjs)/*`, `app/darkvale/*`, and `app/components/*`).
> All new UI components (webmaster login controls, floating news bar, rich-text editor, ImgBB uploader, post creation & management pages) must follow these tokens and patterns.

---

## 1. Visual Direction & Mood

- **Theme**: Dark atmospheric gothic/horror game studio (`Zenthos Games` / `DARKVALE`).
- **Aesthetic**: Translucent dark glassmorphism (`.surface`) lit from above by a crimson radial glow and crisp antique-gold hairline highlights.
- **Mode**: Always dark (`<html lang="en" className="dark">`). Do not design light-mode alternates.

---

## 2. Color Palette

### Core Theme Tokens (`app/styles/index.css` `@theme`)
| Token | Value | Usage |
| --- | --- | --- |
| `--color-ivory` (`text-ivory`) | `#f3ede4` | Primary readable text, headings, base border tint (`rgb(243 237 228 / 0.1)`) |
| `--color-gold` (`text-gold`, `border-gold`) | `#c9a86a` | Accent hairlines, date badges, section labels, footer headings, focus rings, dividers |
| Base Canvas (`html`) | `#050304` | Root page background behind canvas grid |

### Supporting Brand & Atmospheric Colors
| Role | Value | Where Used |
| --- | --- | --- |
| Metallic Title Highlight | `#fffdf8` -> `#e6d3ac` -> `#a8874e` | `.title-metal` gradient text (`Hero.tsx`, `PageLoader.module.css`) |
| Gold Hairline Top Edge | `rgb(201 168 106 / 0.55)` | `.surface` top linear gradient, `Footer.tsx` top edge |
| Surface Glass Fill | `rgb(12 8 10 / 0.6)` | `.surface` base fill with white top-to-bottom sheen (`0.07` -> `0.015`) |
| Primary Crimson Button | `#a3202b` -> `#5c0b13` | `.btn-premium` vertical gradient (`border: rgb(201 168 106 / 0.5)`) |
| Crimson Selection / Glow | `#8f1620` | `::selection`, top radial glow (`rgba(143,22,32,0.3)`), loader bar |
| Active Hover Shadow Glow | `rgb(179 20 31 / 0.55)` | `.surface-hover:hover`, active `NavBar` pill shadow |
| Lock / Danger / Alert | `text-red-400`, `border-red-500/40`, `bg-red-950/50` | Locked nav icon, `Account Locked` badge, destructive states |
| Secondary Link Accent | `text-red-300` with `decoration-gold/40` | `"Read more"` link in `NewsComponent.tsx` |
| Grid Canvas Background | `rgb(85 8 8)` -> `rgb(50 11 11)` | `BackgroundGrid.tsx` radial gradient + `#c9a86a14` grid lines |
| Cursor Glow | `rgb(216 23 23 / 10%)` | `MouseMoveEffect.tsx` 600px radial cursor light |
| Loader Accent Red | `#e0303c` | `PageLoader.module.css` inner ring & eye glow |
| Floating Social Red | `#990d0f` / `bg-red-700` | `FloatingSocialButtons.tsx` |
| Back-to-Top Fill | `bg-red-900/90` (`border-gold/50`) | `BackToTop.tsx` |

### Text Opacity Scale
- **Primary**: `text-ivory` or `text-white` (100%)
- **Body / Lead**: `text-ivory/85` – `text-ivory/90`
- **Muted Body**: `text-ivory/75` / `text-white/70`
- **Labels / Secondary**: `text-ivory/65` / `text-ivory/60`
- **Captions / Copyright / Counters**: `text-ivory/55` / `text-white/50`

---

## 3. Typography

### Configured Fonts (`app/fonts/fonts.ts` & `app/styles/index.css`)
| Export / Font Family | Weights | CSS Variable / Usage |
| --- | --- | --- |
| `Noto_Serif` (`notoSerif`) | `400` | **Primary UI & editorial font** — used on `NavBar`, `Hero` quote, `News`, `NewsComponent`, `BookUpdate`, `Subscribe`, `account/page.tsx`, footer copyright |
| `Rancho` (`rancho`) | `400` | Hero tagline (`"Where Imagination Meets Reality"`) |
| `Roboto` (`roboto`) | `100, 300, 400, 500, 700, 900` | Root `body` variable (`--font-roboto`) |
| `Roboto_Condensed` (`roboto_condensed`) | `300, 400, 700` | `Footer.tsx` column headings and links |
| `Revamped` (local `/fonts/Revamped.woff`) | `400` | Display hero title (`Zenthos`) and `PageLoader` title |
| `Reborn` (local `/fonts/Reborn.woff2`, `.woff`) | `normal` | Loaded via `@font-face` (available for gothic display accents) |

> **Note from codebase scan**: In `app/fonts/fonts.ts`, both `roboto` and `roboto_condensed` declare `variable: "--font-roboto"`. Avoid relying on `var(--font-roboto)` to distinguish them; apply `.className` directly as existing components do.

### Heading & Text Rules
- `h1, h2, h3` automatically receive `text-wrap: balance;` (`index.css`).
- Section headings use `uppercase tracking-wide` (or `tracking-wider` on `darkvale/page.tsx`).
- Small badges/labels use `text-xs uppercase tracking-widest` or `rounded-full px-2.5 py-0.5 text-xs`.
- Long prose uses `leading-relaxed` and `max-w-prose`.
- Apply `text-rendering: optimizeLegibility` and `antialiased` (inherited from `RootLayout`).

---

## 4. Shared Utility Classes (`app/styles/index.css`)

Reuse these classes instead of hand-rolling glassmorphism or button styles:

### `.surface` — Standard Glass Panel
```css
border: 1px solid rgb(243 237 228 / 0.1);
background:
  linear-gradient(90deg, transparent, rgb(201 168 106 / 0.55), transparent) top / 100% 1px no-repeat,
  linear-gradient(180deg, rgb(255 255 255 / 0.07), rgb(255 255 255 / 0.015) 60%),
  rgb(12 8 10 / 0.6);
backdrop-filter: blur(16px) saturate(130%);
box-shadow:
  inset 0 1px 0 rgb(255 255 255 / 0.05),
  0 28px 60px -28px rgb(0 0 0 / 0.9);
```

### `.surface-hover` — Interactive Card Hover
- Transitions `border-color` and `box-shadow` over `0.3s`.
- Hover shifts border to `rgb(201 168 106 / 0.4)` and adds a subtle crimson drop glow (`rgb(179 20 31 / 0.55)`).

### `.title-metal` — Metallic Gold Display Text
- Vertical gradient `#fffdf8` -> `#e6d3ac` -> `#a8874e` with `background-clip: text` and dark drop shadow.

### `.btn-premium` — Primary Call-to-Action Button
- Crimson vertical gradient (`#a3202b` -> `#5c0b13`) with gold border (`rgb(201 168 106 / 0.5)`), subtle top inner highlight, brightness boost on hover.
- Always pair with `rounded-full`, `active:scale-95`, and `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold`.

---

## 5. Component Patterns & Conventions

| Pattern | Existing Reference | Standard Styling |
| --- | --- | --- |
| **Pill Nav Bar** | `app/components/NavBar.tsx` | `.surface inline-flex items-center rounded-full p-1 sm:p-1.5`; active tab uses `bg-gradient-to-b from-red-800/70 to-red-950/80 text-white ring-1 ring-gold/45 shadow-[0_0_18px_rgba(179,20,31,0.35)]` |
| **Ornamental Divider** | `Hero.tsx`, `BookUpdate.tsx` | `hr` (`h-px border-0 bg-gradient-to-r/l from-transparent to-gold/80`) flanking `/static/circle-fill.svg` |
| **News / Content Card** | `NewsComponent.tsx` | `.surface .surface-hover rounded-2xl p-4`, thumbnail `rounded-xl border border-gold/25 object-cover shadow-lg shadow-black/60` with `group-hover:scale-[1.03]` |
| **Date / Category Badge** | `NewsComponent.tsx` | `rounded-full border border-gold/30 bg-gold/10 px-2.5 py-0.5 text-xs text-gold` |
| **Section Heading Bar** | `app/darkvale/page.tsx` | `border-b border-white/10 pb-3` with left vertical bar `h-6 w-1 rounded-full bg-red-600` and right metadata label (`text-xs uppercase tracking-widest text-white/50`) |
| **Inline Link** | `NewsComponent.tsx` | `text-red-300 underline decoration-gold/40 underline-offset-4 transition-colors hover:text-ivory hover:decoration-gold` |
| **Secondary / Ghost Button** | `account/page.tsx`, `darkvale/page.tsx` | `rounded-full border border-white/15 bg-white/10 px-6 py-2.5 text-sm text-white transition hover:bg-white/20` (prefer adding `hover:border-gold/40` on new components) |
| **Modal / Lightbox** | `app/darkvale/page.tsx` | `<dialog open>` over `bg-black/90 backdrop-blur-md`; close/nav circles `h-10 w-10 rounded-full border border-white/15 bg-black/60 hover:border-red-500/50` |
| **Loading Spinner** | `app/darkvale/page.tsx` | `Loader2` from `lucide-react` with `animate-spin text-gold` |
| **Icons** | All pages | `lucide-react` for UI icons; custom brand SVGs in `app/icons/` |
| **Footer** | `Footer.tsx` | Gold top hairline gradient, dark translucent fade, `border-t border-gold/15` above copyright |

> **Consistency finding**: `app/(nextjs)/account/page.tsx` currently uses `border border-white/15 bg-white/[0.06]` instead of `.surface`. When updating it to add the webmaster login entry point, migrate the card to `.surface rounded-3xl` (or keep the locked look intact while subtly adding the gold hairline) so it harmonizes with `NavBar`, `News`, and `BookUpdate`.

---

## 6. Layout, Spacing & Borders

- **Container widths**:
  - Narrow cards / auth: `max-w-lg` or `max-w-xl`
  - News & article feed: `max-w-4xl` (`app/(nextjs)/news/page.tsx`)
  - Footer: `max-w-5xl`
  - Wide split sections (`News`, `BookUpdate`): `max-w-6xl`
  - Prose body: `max-w-prose`
- **Horizontal padding**: `px-4 sm:px-6 lg:px-8`
- **Vertical rhythm**: `gap-y-4` inside lists/cards, `gap-y-6 md:gap-y-10` between sections, `my-8 sm:my-12` on standalone sections.
- **Border radius scale**:
  - Pill buttons / nav / badges / floating bars: `rounded-full`
  - Cards / inputs / thumbnails / media: `rounded-xl` or `rounded-2xl`
  - Feature panels / auth cards: `rounded-3xl`
  - Signature decorative panel (`Subscribe.tsx`): `rounded-tr-4xl rounded-bl-4xl`

---

## 7. Atmospheric Layers & Z-Index Stack

Never place new floating widgets where they collide with existing fixed elements:

| Element | Position | `z-index` |
| --- | --- | --- |
| `BackgroundGrid` + top crimson glow/vignette | `fixed inset-0` | `-z-10` |
| `MouseMoveEffect` | `fixed inset-0` (`pointer-events-none`) | `z-30` |
| Main Page Content | Normal flow | `z-10` |
| `BackToTop` | `fixed bottom-10 left-4` (`h-12 w-12`) | `z-[45]` |
| **New: Webmaster News Floating Bar** | `fixed bottom-10 left-1/2 -translate-x-1/2` (clear of left `BackToTop` & right `FloatingSocialButtons`) | `z-[46]` |
| Modal / Lightbox (`<dialog>`) | `fixed inset-0` | `z-50` |
| `PageLoader` | `fixed inset-0` | `z-[100]` |
| `SnowEffect` (during route transition) | `fixed` (`[data-snow]`) | `z-[101]` |
| `FloatingSocialButtons` | `fixed bottom-10 right-4` (`h-12 w-12`) | `z-[999]` |

> On narrow mobile screens (`< 640px`), make sure the centered floating news bar sits above or clears the `bottom-10 left-4` and `bottom-10 right-4` circular buttons (e.g., `bottom-24 sm:bottom-10` or compact pill padding).

---

## 8. Scrollbars, Motion & Accessibility

- **Scrollbars**: Globally hidden (`scrollbar-width: none; *::-webkit-scrollbar { display: none; }`). Ensure scrollable admin tables/editors still support wheel, touch, and keyboard scrolling.
- **Reduced Motion**: `index.css` flattens transitions under `@media (prefers-reduced-motion: reduce)`. Always respect reduced motion for any custom Framer Motion or CSS animations.
- **Focus States**: All interactive controls must include `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold` (or `ring-gold/80`).
- **Semantic HTML**: Use `<nav aria-label="...">`, `<article>`, `<main>`, `<dialog>`, `aria-current="page"`, and `aria-hidden="true"` on decorative icons/dividers.
- **Image Sizing**: Use `next/image` with explicit dimensions or `fill` + `sizes` and descriptive `alt` text. Note: `i.ibb.co` URLs are already referenced as `downloadUrl` in `app/darkvale/page.tsx`, so adding `i.ibb.co` to `next.config.ts` `images.remotePatterns` enables `next/image` optimization for ImgBB uploads.

---

## 9. Guidelines for Upcoming News & Webmaster Components

1. **Account Locked + Webmaster Login (`app/(nextjs)/account/page.tsx`)**
   - Keep the locked padlock icon, `"Account Locked"` title, player message, and `"Back to Home"` ghost pill intact.
   - Add a subtle `border-t border-gold/15` divider underneath and muted text: *"Webmaster? Sign in with Discord"* using the existing `text-red-300 underline decoration-gold/40 underline-offset-4 hover:text-ivory` link style (or a compact Discord icon + button styled in `.surface` / `border-gold/30`).
2. **Floating Webmaster News Bar (`app/components/NewsFloatingBar.tsx`)**
   - Use `.surface rounded-full px-2 py-1.5 flex items-center gap-2` (matching `NavBar.tsx` pill geometry).
   - **Create Post** button: `.btn-premium rounded-full px-4 py-2 text-xs sm:text-sm text-white`.
   - **Manage** button: ghost pill `rounded-full border border-ivory/15 bg-white/5 px-4 py-2 text-xs sm:text-sm text-ivory/85 hover:border-gold/40 hover:text-white`.
3. **Custom ImgBB Uploader (`app/components/ImageUploader.tsx`)**
   - Dropzone styled with `.surface rounded-2xl border-dashed border-gold/35 hover:border-gold/70`, `Upload` / `Loader2` (`text-gold`) icons from `lucide-react`, preview cards with `rounded-xl border border-gold/25`.
4. **Rich Text Editor (TipTap)**
   - Wrap toolbar + editor in `.surface rounded-2xl overflow-hidden`.
   - Toolbar buttons mirror `NavBar` pill/hover tokens (`text-ivory/70 hover:bg-white/[0.07] hover:text-white`, active state `bg-red-900/60 text-gold ring-1 ring-gold/40`).
   - Editor content uses `notoSerif.className` and `text-ivory/90`, with gold links (`text-gold underline decoration-gold/40`), subtle crimson blockquotes (`border-l-2 border-gold/50 bg-red-950/25`), and rounded bordered images (`rounded-xl border border-gold/25`).
5. **Manage News Page (`/news/manage`)**
   - Header follows `darkvale/page.tsx` section header (`border-b border-white/10 pb-3`, vertical `bg-red-600` bar, item count badge).
   - Selection checkboxes styled with `accent-[#c9a86a]` (or custom gold-bordered check buttons).
   - Bulk action bar slides in smoothly using `.surface rounded-full` with crimson-tinted delete confirmation dialog (`<dialog open>` matching `darkvale/page.tsx`).
