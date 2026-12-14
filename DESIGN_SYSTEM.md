# Aron Roni — Editorial Portfolio Design System

## 1. Artistic Direction & Philosophy

The portfolio is conceived as an **interactive digital printed exhibition** rather than a conventional software developer landing page. It synthesizes:

- **Japanese Editorial Design**: Asymmetric spatial tension, intentional negative space (*ma*), disciplined hairlines, and typographic contrast between oversized display forms and quiet metadata.
- **Swiss International Typography**: Strict architectural grid discipline, crisp 1px structural rules, flush-left editorial columns, and tabular numeric indexing.
- **Vintage Printed-Paper Aesthetics**: Warm uncoated paper ground, subtle organic fiber grain (SVG turbulence overlay), registration marks, and diagonal ruling inspired by letterpress proof sheets and museum catalogues.
- **Minimalist Brutalism & Interactive Digital Art**: Zero decorative cards, zero gradients, zero drop shadows or glassmorphism; interaction happens directly on letterforms, grid cells, and typographic indexes.

---

## 2. Color System & Theme Tokens

All colors are driven exclusively by CSS custom properties defined on `:root[data-theme="..."]` in `src/app/globals.css`. Components never hardcode theme hex values.

### Default Theme: `vintage-blue` (Vintage Blue)
| Token | Hex | Role |
|---|---|---|
| `--bg-paper` | `#EDE9DF` | Uncoated warm paper canvas |
| `--bg-paper-elevated` | `#E6E1D5` | Subtle hover/active cell tint |
| `--ink-primary` | `#547B9D` | Oversized display letters, primary headings, accents |
| `--ink-secondary` | `#36566E` | Body copy, active states, strong contrast labels |
| `--grid-line` | `#7892A5` | 1px structural borders, dividers, registration marks |
| `--ink-dark` | `#202321` | High-contrast editorial anchor / dark surface alternative |
| `--stripe-color` | `rgba(84, 123, 157, 0.85)` | Diagonal header pattern stroke |

### Five Selectable Colour Themes
1. **Vintage Blue** (`vintage-blue`) — Default
   - Paper: `#EDE9DF` | Primary: `#547B9D` | Secondary: `#36566E` | Grid: `#7892A5` | Dark: `#202321`
2. **Forest Green** (`forest-green`)
   - Paper: `#ECECE4` | Primary: `#3E6B52` | Secondary: `#264736` | Grid: `#6D8C7A` | Dark: `#1B241F`
3. **Burgundy** (`burgundy`)
   - Paper: `#EFE9E4` | Primary: `#8A3B46` | Secondary: `#5C222B` | Grid: `#A66E75` | Dark: `#241A1C`
4. **Warm Ochre** (`warm-ochre`)
   - Paper: `#F1ECE1` | Primary: `#A86B2D` | Secondary: `#6F4316` | Grid: `#B58D5E` | Dark: `#262018`
5. **Monochrome** (`monochrome`)
   - Paper: `#EBEAE6` | Primary: `#2D2E2C` | Secondary: `#151615` | Grid: `#7A7B77` | Dark: `#141413`

Each theme updates typography, structural borders, paper ground, diagonal stripe pattern, registration marks, selection highlight, and interactive states instantaneously with smooth CSS transitions (`background-color`, `color`, `border-color`). Theme choice persists in `localStorage` and respects keyboard activation (`aria-pressed`).

---

## 3. Typography System

Loaded via `next/font/google` with CSS variable bindings:

| Role | Font Family | Variable | Usage |
|---|---|---|---|
| **Experimental Display Serif** | `Bodoni Moda` (weights 400, 500, 600, 700, italic) | `--font-display` | Oversized 8-letter `ARON RONI` composition, section display headings, `LET'S CONNECT.`, vision statement |
| **Editorial Sans** | `IBM Plex Sans` (weights 400, 500, 600) | `--font-sans` | Navigation labels, prose paragraphs, technical descriptions, case study copy |
| **Technical Metadata Mono** | `IBM Plex Mono` (weights 400, 500) | `--font-mono` | Top strip metadata, live local clock, index numbers (`01 /`), works counter `(00)`, coordinates, year tags |

### Typographic Rules
- **No gradient text fills.** Solid ink colors only (`--ink-primary`, `--ink-secondary`, `--ink-dark`).
- **Tabular numerals** (`font-variant-numeric: tabular-nums`) on all clocks, index counters, and catalogue numbers.
- **Line-height discipline**: `0.85–0.95` for oversized display letters, `1.1–1.2` for editorial headings, `1.6` for prose.

---

## 4. Textures & Graphic Primitives

- **Paper Grain Overlay**: Fixed full-viewport SVG `<feTurbulence>` noise layer (`opacity: 0.045`, `mix-blend-mode: multiply`, `pointer-events: none`) ensuring authentic tactile paper tooth without hurting legibility.
- **1px Architectural Grid Lines**: Continuous `1px solid var(--grid-line)` outer frame and internal structural subdivisions.
- **Diagonal Stripe Pattern**: CSS `repeating-linear-gradient(-45deg, ...)` rendered inside the top-left header anchor cell, scaled cleanly with `--ink-primary` and crisp hairlines.
- **Printed Registration Marks**: Minimalist SVG bullseye circles (`<circle>` ring + center dot + optional hairline crosshairs) used in the `Home` cell and interactively on the main hero canvas.
- **Works Matrix Icon**: Minimal 3×3 grid of crisp geometric dots inside the `Works` header cell alongside the live count `(NN)`.

---

## 5. Strict Design Guardrails

Excluded by design:
- Glassmorphism, backdrop blurs, neon gradients, drop shadows
- Rounded card containers or bento grids (`border-radius: 0` globally except true geometric circles for registration marks and swatches)
- Stock photos, AI portraits, laptop mockups, technology stack logos
- Skill percentages, progress bars, fake terminal prompts, or fabricated projects/metrics
- Unnecessary decorative icons or marketing fluff
