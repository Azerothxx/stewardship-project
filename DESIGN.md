# Design System: Stewardship in Action

Mintlify-aligned visual language. White-on-white, `#18E299` brand green, `#0d0d0d` near-black, border-driven depth. No warm tints. No heavy shadows.

---

## 1. Overview

- **Palette anchor**: Near-black text on pure white canvas, brand green accent
- **Depth**: Achieved through borders (`rgba(0,0,0,0.05)`) and micro-shadows (max 0.06 opacity) — never background color alternation
- **Typography**: Inter for all human text; Geist Mono for code/technical labels only
- **Weights**: 400 (body), 500 (UI/nav), 600 (headings) — no 700
- **Motion**: Named CSS presets only; all have reduced-motion variants

---

## 2. Color Palette

### Primary
| Token | Value | Role |
|-------|-------|------|
| `--color-near-black` | `#0d0d0d` | Text, headings, dark surfaces |
| `--color-white` | `#ffffff` | Page background, card surfaces |
| `--color-brand-green` | `#18E299` | Accent, CTAs, active states, focus rings |
| `--color-brand-green-light` | `#d4fae8` | Light green tint (avatar fallback bg) |
| `--color-brand-green-deep` | `#0fa76e` | Green hover/deep state |

### Week-Specific Accents (4 weeks)
| Token | Value | Name | Used for |
|-------|-------|------|----------|
| `--color-week-1` | `#d4a574` | Ochre | Week 1 accent stripe, hover border |
| `--color-week-2` | `#c67c5c` | Rust | Week 2 accent stripe, hover border |
| `--color-week-3` | `#8fa89d` | Sage | Week 3 accent stripe, hover border |
| `--color-week-4` | `#b8956a` | Clay | Week 4 accent stripe, hover border |

### Neutral Scale
| Token | Value |
|-------|-------|
| `--color-gray-900` | `#0d0d0d` |
| `--color-gray-700` | `#333333` |
| `--color-gray-500` | `#666666` |
| `--color-gray-400` | `#888888` |
| `--color-gray-200` | `#e5e5e5` |
| `--color-gray-100` | `#f5f5f5` |
| `--color-gray-50` | `#fafafa` |

### Semantic Colors
| Token | Value | Role |
|-------|-------|------|
| `--color-success` | `#4caf50` | Success states |
| `--color-warning` | `#ff9800` | Warning states |
| `--color-error` | `#f44336` | Error states |

### Interactive & Surface
| Token | Value | Role |
|-------|-------|------|
| `--color-link` | `#0d0d0d` | Default link color |
| `--color-link-hover` | `#18E299` | Link hover |
| `--color-focus-ring` | `#18E299` | Focus outlines |
| `--color-card-bg` | `#ffffff` | Card backgrounds |
| `--color-border-subtle` | `rgba(0,0,0,0.05)` | Standard card borders |
| `--color-border-medium` | `rgba(0,0,0,0.08)` | Interactive element borders |

---

## 3. Typography Scale

Font families: **Inter** (primary), **Geist Mono** (code/labels only)

| Role | Size | Weight | Line-height | Letter-spacing |
|------|------|--------|-------------|----------------|
| Display Hero | 64px | 600 | 1.15 | -1.28px |
| Section Heading | 40px | 600 | 1.10 | -0.8px |
| Sub-heading | 24px | 500 | 1.30 | -0.24px |
| Card Title | 20px | 600 | 1.30 | -0.2px |
| Body Large | 18px | 400 | 1.50 | — |
| Body | 16px | 400 | 1.50 | — |
| Body Medium | 16px | 500 | 1.50 | — |
| Button | 15px | 500 | — | — |
| Link | 14px | 500 | — | — |
| Caption | 14px | 400–500 | — | — |
| Label Uppercase | 13px | 500 | — | +0.65px |
| Mono Code | 12px (Geist Mono) | 500 | — | +0.6px, UPPERCASE |

Rules:
- Only 3 weights: 400, 500, 600
- No weight 700 anywhere
- Geist Mono only in code/technical label contexts

---

## 4. Spacing and Layout Tokens

8px base grid:

| Token | Value |
|-------|-------|
| `--space-1` | 4px |
| `--space-2` | 8px |
| `--space-3` | 12px |
| `--space-4` | 16px |
| `--space-6` | 24px |
| `--space-8` | 32px |
| `--space-12` | 48px |
| `--space-16` | 64px |
| `--space-24` | 96px |

Layout constants:

| Token | Value |
|-------|-------|
| `--content-max-width` | 1200px |
| `--nav-height` | 60px |
| `--section-padding-desktop` | 96px |
| `--section-padding-mobile` | 48px |
| `--card-padding-sm` | 24px |
| `--card-padding-lg` | 32px |
| `--h-padding-desktop` | 32px |
| `--h-padding-mobile` | 24px |

Border radius scale:

| Token | Value |
|-------|-------|
| `--radius-xs` | 4px |
| `--radius-sm` | 8px |
| `--radius-md` | 16px |
| `--radius-lg` | 24px |
| `--radius-full` | 9999px |

---

## 5. Depth System

Border-driven, minimal shadow. No shadow opacity > 0.06.

| Level | Value | Use |
|-------|-------|-----|
| Level 0 (flat) | none | Backgrounds, text blocks |
| Level 1 | `1px solid rgba(0,0,0,0.05)` | Standard card borders, dividers |
| Level 1b | `1px solid rgba(0,0,0,0.08)` | Interactive elements, inputs |
| Level 2 | `rgba(0,0,0,0.03) 0px 2px 4px` | Cards with subtle lift |
| Level 2b | `rgba(0,0,0,0.06) 0px 1px 2px` | Button micro-depth |

Rules:
- No heavy box-shadows anywhere
- No colored backgrounds on sections — all white `#ffffff`
- No alternating section tints

---

## 6. Animation Library

### Entrance Presets
| Name | Duration | Properties | CSS class |
|------|----------|-----------|-----------|
| fade-in | 250ms | opacity 0→1 | `.anim-fade-in` |
| fade-in-slide-up | 300ms | opacity 0→1, translateY 24px→0 | `.anim-fade-in-slide-up` |
| scale-in | 300ms | opacity 0→1, scale 0.95→1 | `.anim-scale-in` |

### Interaction Presets
| Name | Duration | Properties |
|------|----------|-----------|
| hover-scale | 200–250ms | scale 1→1.05 |
| hover-glow | 200–250ms | box-shadow expansion |

### Stagger delays: `--stagger-delay` (50ms), `--stagger-delay-lg` (80ms)

### Scroll-triggered: `.anim-on-scroll` → `.is-visible` (wired by `useScrollReveal` hook)

### Reduced motion: `@media (prefers-reduced-motion: reduce)` → all entrance animations disabled, scroll-revealed items shown instantly

---

## 7. Button Patterns

Four variants, all using token values:

| Variant | Background | Text | Border | Radius | CSS class |
|---------|-----------|------|--------|--------|-----------|
| Primary | `#0d0d0d` | white | none | 9999px | `.btn-primary` |
| Ghost | white | `#0d0d0d` | `rgba(0,0,0,0.08)` | 9999px | `.btn-ghost` |
| Nav/Transparent | transparent | `#0d0d0d` | none | 8px | `.btn-nav` |
| Brand Accent | `#18E299` | `#0d0d0d` | none | 9999px | `.btn-accent` |

---

## 8. Card Patterns

| Variant | Background | Border | Radius | Padding | Shadow | CSS class |
|---------|-----------|--------|--------|---------|--------|-----------|
| Standard | white | `rgba(0,0,0,0.05)` | 16px | 24px | Level 2 | `.card` |
| Featured | white | `rgba(0,0,0,0.05)` | 24px | 32px | none | `.card-featured` |

Week entry cards use `.week-card` which adds a `4px solid var(--week-accent)` top stripe.

---

## 9. Component Token Mapping

### Navbar
- Background: `--color-white` + backdrop-blur 12px
- Border: Level 1 (`rgba(0,0,0,0.05)`) bottom — no box-shadow
- Height: `--nav-height` (60px)
- Brand title: Inter 16px weight 500, `--color-near-black`
- Nav links: Inter 14px weight 500, `--color-near-black`
- Active link: color `--color-brand-green`, 2px underline green
- Hover: CSS transition to `--color-brand-green`, 200ms

### Hero Section
- Background: atmospheric radial gradient, `#18E299` at 10–13% opacity
- Title: Display Hero (64px/600/−1.28px), `--color-near-black`
- Subtitle: Body Large (18px/400), `--color-gray-500`
- Primary CTA: `.btn-primary`
- Secondary CTA: `.btn-ghost`
- Padding: 96px top, 64px bottom

### Week Entry Card (`.week-card`)
- Background: `--color-card-bg` (white)
- Border: Level 1, top stripe 4px solid `--color-week-N`
- Radius: `--radius-md` (16px)
- Padding: `--card-padding-sm` (24px)
- Hover: border darkens to Level 1b

### Member Profile Card
- Pattern: Standard card (`.card`)
- Avatar: 72px circle, `--radius-full`
- Name: Card Title (20px/600/−0.2px), `--color-near-black`
- Role: Caption (14px/500), `--color-gray-500`
- Hover: border darkens + subtle lift (`translateY -2px`)

### Media Grid Tile (Image + YouTube)
- Pattern: Standard card border + Level 2 shadow
- Radius: `--radius-md`
- Hover: scale 1.05, border shifts to `--color-week-N`, 200ms
- Focus: 2px outline `--color-brand-green`

### Lightbox Overlay
- Backdrop: `rgba(0,0,0,0.6)`
- Image container: `--radius-lg` (24px)
- Entrance: `fade-in` + `scale-in` presets
- Close button: `--color-brand-green`, hover glow `rgba(24,226,153,0.5)`

### Footer
- Background: `--color-white`
- Border: Level 1 top
- Padding: 48px top and bottom
- Text: Inter 14px weight 400, `--color-gray-500`
- Link hover: `--color-brand-green`, 200ms
