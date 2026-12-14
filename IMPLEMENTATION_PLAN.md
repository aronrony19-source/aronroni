# Aron Roni — Implementation Plan & Architecture

## 1. Tech Stack

- **Framework**: Next.js (App Router, TypeScript)
- **Styling**: Tailwind CSS + custom CSS architecture (`globals.css` with CSS custom properties & grid rules)
- **Motion**: GSAP (`gsap`, `@gsap/react` or clean `useEffect` + `gsap.context()` with `ScrollTrigger`)
- **Graphics**: Inline semantic SVG (registration marks, geometric indicators, paper grain filter)
- **Fonts**: `Bodoni_Moda`, `IBM_Plex_Sans`, `IBM_Plex_Mono` via `next/font/google`

---

## 2. File & Component Architecture

```text
src/
├── config/
│   └── portfolio.ts              # Centralized editable config: bio, socials, interests,
│                                 # approach principles, vision, themes, and projects[]
├── app/
│   ├── layout.tsx                # Root layout, Google fonts, ThemeProvider, metadata, grain overlay
│   ├── globals.css               # 5 CSS variable themes, editorial grid utilities, reduced-motion
│   ├── page.tsx                  # Primary exhibition experience (Hero + all editorial sections)
│   └── works/
│       ├── page.tsx              # Dedicated Works Catalogue Index (list / grid toggle)
│       └── [slug]/
│           └── page.tsx          # Dedicated editorial case-study view for published projects
├── context/
│   └── ThemeContext.tsx          # Theme state, localStorage persistence, data-theme DOM sync
├── components/
│   ├── layout/
│   │   ├── TopMetadataStrip.tsx  # Portfolio / Aron Roni, live local clock, 5-theme swatches
│   │   ├── HeaderGrid.tsx        # Diagonal stripe cell, Home mark, nav links, Works (NN) counter
│   │   ├── ExhibitionShell.tsx   # Framed outer border shell + mobile drawer/vertical nav
│   │   └── PaperGrain.tsx        # Lightweight SVG noise texture overlay
│   ├── hero/
│   │   ├── HeroCanvas.tsx        # Desktop viewport-sized exhibition frame (Sidebar + Canvas)
│   │   ├── InteractiveLetters.tsx# 8 independent ARON RONI letterforms (cursor, hover, drag, presets)
│   │   └── RegistrationMark.tsx  # Interactive printed registration mark (cycles layout / proof grid)
│   ├── sections/
│   │   ├── ProfileSection.tsx    # 01 / Profile — "A mind driven by curiosity." + optional portrait
│   │   ├── InterestsSection.tsx  # 02 / Technical Interests — typographic index w/ hover/focus reveal
│   │   ├── ApproachSection.tsx   # 03 / My Approach — 5-part varied typographic editorial grid
│   │   ├── WorksSection.tsx      # 04 / Works Archive preview — list/grid toggle + honest empty state
│   │   ├── VisionSection.tsx     # 05 / My Vision — full-screen oversized typographic composition
│   │   └── ContactSection.tsx    # 06 / Contact — "LET'S CONNECT.", links & editorial colophon
│   └── works/
│       ├── WorksArchiveClient.tsx# Full catalogue with list/grid toggle, filters & empty state
│       └── CaseStudyView.tsx     # Museum-catalogue editorial case-study template
```

---

## 3. Typography Positioning Strategy (`ARON RONI`)

The hero headline is **never** a plain text string. It is composed of **8 independent HTML/SVG interactive letter elements** (`A`, `r`, `o`, `n`, `R`, `o`, `n`, `i`) inside a clipped (`overflow: hidden`) exhibition canvas so intentional edge cropping behaves like trimmed letterpress broadsheets.

### Desktop Placement (Asymmetric Editorial Balance — matching reference direction)
Positions use percentage-based coordinates (`left`, `top`) and `clamp()` font sizing (`clamp(8.5rem, 17vw, 19.5rem)`) relative to the main canvas container so the composition scales proportionally across 1280px–1920px+ screens without overlapping the negative-space statement:

- **Top row (`Aron`)**:
  - `A`: Top-left (`left: 1%`, `top: -4%`), slight `-2deg` tilt, monumental anchor.
  - `r`: Upper-mid-left (`left: 25.5%`, `top: -2%`), subtle `+1.5deg` tilt, leaving clear negative space directly below `A` and `r` for the statement *"Turning curiosity into meaningful digital solutions."*
  - `o`: Mid-upper center (`left: 44%`, `top: 12%`), resting organically lower than `r` and `n`.
  - `n`: Upper-right (`left: 66%`, `top: -2%`), crisp upright balance, subtle crop near top edge if needed.
- **Bottom row (`Roni`)**:
  - `R`: Bottom-left-center (`left: 17.5%`, `top: 47%`), tail intentionally kisses/crops at the bottom grid border.
  - `o`: Bottom-center (`left: 43.5%`, `top: 56%`), lower curve crops subtly against the bottom grid line.
  - `n`: Mid-lower-right (`left: 65.5%`, `top: 44%`), creating diagonal rhythm with top `o`.
  - `i`: Far-right (`left: 87.5%`, `top: 46%`), tall vertical punctuation anchoring the right edge.

### Composition Modes (via Registration Mark click)
Clicking the interactive registration mark smoothly transitions between **three curated editorial proof compositions** (1. *Exhibition Default*, 2. *Diagonal Proof*, 3. *Stacked Broadsheet*), updating coordinates with GSAP `power3.out` while preserving readability of the statement.

---

## 4. Responsive Layout Strategy

- **Desktop (`>= 1024px`)**:
  - Viewport-sized (`min-height: 100svh` / `h-screen` fit with comfortable minimum height `680px`) framed hero layout:
    - Top metadata bar (`36px`)
    - Header grid (`76px`) with diagonal stripe cell (`20%` width matching sidebar), `Home` cell (`110px`), navigation strip (`1fr`), `Works` cell (`120px`).
    - Body grid: Left sidebar (`20%` width, flex-column pushing Aron's intro & links toward the bottom) + Main typographic canvas (`80%` width).
  - Below the fold: Full-width editorial sections enclosed in the continuous `1px` outer exhibition border.

- **Tablet (`768px – 1023px`)**:
  - Sidebar narrows (`26%`) or converts to a compact top-band below the header; navigation compresses cleanly without wrapping overflow.
  - The 8 `ARON RONI` letters adapt to `clamp(6rem, 15vw, 11rem)` with adjusted coordinates so no letters collide with the statement or overflow horizontally.
  - Multi-column sections adapt from 3/5 columns to crisp 2-column architectural grids.

- **Mobile (`< 768px`)**:
  - **Dedicated vertical composition** (not a shrunken desktop):
    - Top metadata strip shows `portfolio / aron roni` + theme swatches cleanly; local clock sits inline or in header metadata.
    - Compact mobile header grid: Diagonal stripe accent + `Home` + `Works (NN)` + clean `Menu` toggle opening a full-grid editorial navigation drawer.
    - Vertical hero canvas: Monumental 2-line / staggered `A r o n` / `R o n i` interactive typographic poster (`clamp(4.4rem, 21vw, 6.8rem)`) followed by a crisp horizontal rule, the negative-space statement + registration mark, and then Aron's introduction & GitHub/LinkedIn/Email row below.
    - All sections stack into single-column editorial spreads with generous vertical rhythm, large section numerals, and zero horizontal overflow (`overflow-x: clip`).

---

## 5. Animation & Interaction Strategy

Using GSAP with strict respect for `prefers-reduced-motion: reduce`:

1. **Scrambled-to-Aligned Magical Entrance Sequence**:
   - On page load (or when clicking `Scramble`), the 8 `ARON RONI` letters materialize at randomized scrambled offsets and rotations across the canvas (`opacity: 0 → 0.92`), pause momentarily mid-air, and then sweep smoothly (`duration: 1.1s`, `stagger: { each: 0.055, from: "random" }`, `ease: "power4.inOut"`) into their exact aligned editorial coordinates.
   - GSAP owns all `transform` properties (`x`, `y`, `rotation`, `scale`) exclusively so React re-renders never conflict with alignment.
2. **Cursor Parallax (Restrained)**:
   - Gentle pointer-driven micro-displacement (`±6px` to `±16px` via `gsap.quickTo`) unique per letter depth factor; disabled on touch devices and when reduced-motion is active.
3. **Individual Letter Hover & Drag-Return**:
   - Hovering or keyboard-focusing a letter gives delicate rotation (`±4deg`), slight scale (`1.04`), and ink emphasis.
   - Pointer dragging lets visitors pull any letter away from its grid slot and release it to spring smoothly back (`ease: "elastic.out(1, 0.55)"` or `"power3.out"`) to its exact editorial coordinate.
4. **Scroll Choreography (`ScrollTrigger`)**:
   - Section numbers, dividing lines, approach items, and the full-screen vision statement reveal once on scroll entry (`once: true`) without scroll-jacking.
5. **Accessibility**:
   - `window.matchMedia('(prefers-reduced-motion: reduce)')` disables continuous parallax, entrance offsets, and drag spring physics, rendering all content immediately visible and crisp.
   - Every interactive element (swatches, nav links, registration mark, technical interest items, letters if focused, view toggles) supports keyboard navigation and clear `:focus-visible` outlines.
