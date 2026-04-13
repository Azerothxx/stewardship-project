# Design System: Stewardship in Action

## 1. Visual Theme & Atmosphere

The Stewardship in Action design system is built on warmth, community, and purposefulness. The visual language evolves from documentation-grade clarity (Mintlify-inspired) into something more human and connected. The page opens with a luminous white (`#ffffff`) background, warm near-black (`#1a1a1a`) text, and a warm earthy green brand accent (`#2d9b6b`) that signals growth, trust, and community action without overwhelming. The overall mood is calm, purposeful, and warm — a design system that whispers "we're doing something meaningful together" in every pixel.

The Inter font family carries the entire typographic load. At display sizes (40–64px), it uses tight negative letter-spacing (-0.8px to -1.28px) and semibold weight (600), creating headlines that feel focused and compressed like well-written documentation headers. Body text at 16–18px with 150% line-height provides generous reading comfort. Geist Mono appears exclusively for code and technical labels — uppercase, tracked-out, small — the voice of the terminal inside the marketing page.

What distinguishes Mintlify from other documentation platforms is its atmospheric gradient hero. A soft, cloud-like green-to-white gradient wash behind the hero content creates a sense of ethereal intelligence — documentation that floats above the noise. Below the hero, the page settles into a disciplined alternation of white sections separated by subtle 5% opacity borders. Cards use generous padding (24px+) with large radii (16px–24px) and whisper-thin borders, creating containers that feel open rather than boxed.

**Key Characteristics:**
- Inter with tight negative tracking at display sizes (-0.8px to -1.28px) — compressed yet readable, with weight 700 for impact
- Geist Mono for code labels: uppercase, 12px, tracked-out, the terminal voice
- Warm earthy green (`#2d9b6b`) used sparingly — CTAs, hover states, focus rings, and community connection
- Week-specific accent colors (`#d4a574`, `#c67c5c`, `#8fa89d`, `#b8956a`, `#6b5442`) creating visual uniqueness per section
- Atmospheric gradient hero with cloud-like warm wash (optional, within warm palette)
- Ultra-round corners: 16px for containers, 24px for featured cards, full-round (9999px) for buttons and pills — signature pill aesthetic
- Subtle warm borders and section tints creating separation with warmth
- 8px base spacing system with generous section padding (64px–96px) for breathing room
- Clean white canvas with warm-tinted section backgrounds — depth through color warmth, borders, and whitespace

## 2. Color Palette & Roles

### Primary
- **Warm Near-Black** (`#1a1a1a`): Primary text, headings, dark surfaces. Warm-tinted for approachability.
- **Pure White** (`#ffffff`): Page background, card surfaces, input backgrounds.
- **Warm Earthy Green** (`#2d9b6b`): The primary accent — CTAs, links on hover, focus rings, brand identity. Warm and community-centered.

### Primary Accent Variant
- **Warm Green Hover** (`#2db383`): Slightly lighter for hover and glow states on primary accents.

### Week-Specific Secondary Accents
- **Week 1: Warm Sand/Ochre** (`#d4a574`): Top-accent stripe, section dividers, hover states for Week 1.
- **Week 2: Soft Rust/Terracotta** (`#c67c5c`): Top-accent stripe, section dividers, hover states for Week 2.
- **Week 3: Muted Sage** (`#8fa89d`): Top-accent stripe, section dividers, hover states for Week 3.
- **Week 4: Warm Clay** (`#b8956a`): Top-accent stripe, section dividers, hover states for Week 4.
- **Week 5: Deep Warm Brown** (`#6b5442`): Top-accent stripe, section dividers, hover states for Week 5.

### Semantic Accents
- **Success Green** (`#4caf50`): Success states, confirmations.
- **Warning Amber** (`#ff9800`): Warning states, caution badges.
- **Error Red** (`#f44336`): Error states, destructive actions.

### Warm Neutral Scale
- **Warm Near-Black** (`#1a1a1a`): Primary heading text, nav links.
- **Warm Dark Gray** (`#2d2d2d`): Body copy, descriptions, secondary text.
- **Warm Medium Gray** (`#5a5a5a`): Tertiary text, muted labels.
- **Warm Light Gray** (`#8a8a8a`): Placeholder text, disabled states.
- **Warm Subtle Gray** (`#c4c4c4`): Borders, dividers, subtle separation.
- **Warm Light Tint** (`#fafaf8`): Off-white warm surface, section backgrounds.
- **Warm Linen Tint** (`#f5f4f1`): Warm linen-tinted surface, alternating sections.

### Interactive
- **Link Default** (`#1a1a1a`): Links match text color, relying on underline/context.
- **Link Hover** (`#2d9b6b`): Warm green on hover.
- **Focus Ring** (`#2d9b6b`): Warm green focus outline for inputs and interactive elements.

### Surface & Overlay
- **Card Background** (`#ffffff`): White cards on white background, separated by warm borders.
- **Border Subtle** (`rgba(0,0,0,0.05)`): 5% black opacity borders — the primary separation mechanism.
- **Border Medium** (`rgba(0,0,0,0.08)`): Slightly stronger borders for interactive elements.
- **Input Border Focus** (`var(--color-brand)`): Green ring on focused inputs.

### Shadows & Depth
- **Card Shadow** (`rgba(0,0,0,0.03) 0px 2px 4px`): Barely-there ambient shadow for subtle lift.
- **Button Shadow** (`rgba(0,0,0,0.06) 0px 1px 2px`): Micro-shadow for button depth.
- **No heavy shadows**: Mintlify relies on borders, not shadows, for depth.

## 3. Typography Rules

### Font Family
- **Primary**: `Inter`, with fallback: `Inter Fallback, system-ui, -apple-system, sans-serif`
- **Monospace**: `Geist Mono`, with fallback: `Geist Mono Fallback, ui-monospace, SFMono-Regular, monospace`

### Hierarchy

| Role | Font | Size | Weight | Line Height | Letter Spacing | Notes |
|------|------|------|--------|-------------|----------------|-------|
| Display Hero | Inter | 64px (4.00rem) | 700 | 1.15 (tight) | -1.28px | Maximum impact, hero headlines — bold for emphasis |
| Section Heading | Inter | 40px (2.50rem) | 700 | 1.10 (tight) | -0.8px | Feature section titles — bold for strong visual presence |
| Sub-heading | Inter | 24px (1.50rem) | 600 | 1.30 (tight) | -0.24px | Card headings, sub-sections |
| Card Title | Inter | 20px (1.25rem) | 700 | 1.30 (tight) | -0.2px | Feature card titles — bold for hierarchy |
| Card Title Light | Inter | 20px (1.25rem) | 500 | 1.30 (tight) | -0.2px | Secondary card headings |
| Body Large | Inter | 18px (1.13rem) | 400 | 1.50 | normal | Hero descriptions, introductions |
| Body | Inter | 16px (1.00rem) | 400 | 1.50 | normal | Standard reading text |
| Body Medium | Inter | 16px (1.00rem) | 500 | 1.50 | normal | Navigation, emphasized text |
| Button | Inter | 15px (0.94rem) | 500 | 1.50 | normal | Button labels |
| Link | Inter | 14px (0.88rem) | 500 | 1.50 | normal | Navigation links, small CTAs |
| Caption | Inter | 14px (0.88rem) | 400–500 | 1.50–1.71 | normal | Metadata, descriptions |
| Label Uppercase | Inter | 13px (0.81rem) | 500 | 1.50 | 0.65px | `text-transform: uppercase`, section labels |
| Small | Inter | 13px (0.81rem) | 400–500 | 1.50 | -0.26px | Small body text |
| Mono Code | Geist Mono | 12px (0.75rem) | 500 | 1.50 | 0.6px | `text-transform: uppercase`, technical labels |
| Mono Badge | Geist Mono | 12px (0.75rem) | 600 | 1.50 | 0.6px | `text-transform: uppercase`, status badges |
| Mono Micro | Geist Mono | 10px (0.63rem) | 500 | 1.50 | normal | `text-transform: uppercase`, tiny labels |

### Principles
- **Tight tracking at display sizes**: Inter at 40–64px uses -0.8px to -1.28px letter-spacing. This compression creates headlines that feel deliberate and space-efficient — documentation headings, not billboard copy.
- **Relaxed reading at body sizes**: 16–18px body text uses normal tracking with 150% line-height, creating generous reading lanes. Documentation demands comfort.
- **Two-font system**: Inter for all human-readable content, Geist Mono exclusively for technical/code contexts. The boundary is strict — no mixing.
- **Uppercase as hierarchy signal**: Section labels and technical tags use uppercase + positive tracking (0.6px–0.65px) as a clear visual delimiter between content types.
- **Three weights**: 400 (body/reading), 500 (UI/navigation/emphasis), 600 (headings/titles). No bold (700) in the system.

## 4. Component Stylings

### Buttons

**Primary Brand (Full-round)**
- Background: `#0d0d0d` (near-black)
- Text: `#ffffff`
- Padding: 8px 24px
- Radius: 9999px (full pill)
- Font: Inter 15px weight 500
- Shadow: `rgba(0,0,0,0.06) 0px 1px 2px`
- Hover: opacity 0.9
- Use: Primary CTA ("Get Started", "Start Building")

**Secondary / Ghost (Full-round)**
- Background: `#ffffff`
- Text: `#0d0d0d`
- Padding: 4.5px 12px
- Radius: 9999px (full pill)
- Border: `1px solid rgba(0,0,0,0.08)`
- Font: Inter 15px weight 500
- Hover: opacity 0.9
- Use: Secondary actions ("Request Demo", "View Docs")

**Transparent / Nav Button**
- Background: transparent
- Text: `#0d0d0d`
- Padding: 5px 6px
- Radius: 8px
- Border: none or `1px solid rgba(0,0,0,0.05)`
- Use: Navigation items, icon buttons

**Brand Accent Button**
- Background: `#18E299`
- Text: `#0d0d0d`
- Padding: 8px 24px
- Radius: 9999px
- Use: Special promotional CTAs

### Cards & Containers

**Standard Card**
- Background: `#ffffff`
- Border: `1px solid rgba(0,0,0,0.05)`
- Radius: 16px
- Padding: 24px
- Shadow: `rgba(0,0,0,0.03) 0px 2px 4px`
- Hover: subtle border darkening to `rgba(0,0,0,0.08)`

**Featured Card**
- Background: `#ffffff`
- Border: `1px solid rgba(0,0,0,0.05)`
- Radius: 24px
- Padding: 32px
- Inner content areas may have their own 16px radius containers

**Logo/Trust Card**
- Background: `#fafafa` or `#ffffff`
- Border: `1px solid rgba(0,0,0,0.05)`
- Radius: 16px
- Centered logo/icon with consistent sizing

### Inputs & Forms

**Email Input**
- Background: transparent or `#ffffff`
- Text: `#0d0d0d`
- Padding: 0px 12px (height controlled by line-height)
- Border: `1px solid rgba(0,0,0,0.08)`
- Radius: 9999px (full pill, matching buttons)
- Focus: `1px solid var(--color-brand)` + `outline: 1px solid var(--color-brand)`
- Placeholder: `#888888`

### Navigation
- Clean horizontal nav on white, sticky with backdrop blur
- Brand logotype left-aligned
- Links: Inter 14–15px weight 500, `#0d0d0d` text
- Hover: color shifts to brand green `var(--color-brand)`
- CTA: dark pill button right-aligned ("Get Started")
- Mobile: hamburger menu collapse at 768px

### Image Treatment
- Product screenshots with subtle 1px borders
- Rounded containers: 16px–24px radius
- Atmospheric gradient backgrounds behind hero images
- Cloud/sky imagery with soft green tinting

### Distinctive Components

**Atmospheric Hero**
- Full-width gradient wash: soft green-to-white cloud-like gradient
- Centered headline with tight tracking
- Subtitle in muted gray
- Dual CTA buttons (dark primary + ghost secondary)
- The gradient creates a sense of elevation and intelligence

**Trust Bar / Logo Grid**
- "Loved by your favorite companies" section
- Company logos in muted grayscale
- Grid or horizontal layout with consistent sizing
- Subtle border separation between logos

**Feature Cards with Icons**
- Icon or illustration at top
- Title at 20px weight 600
- Description at 14–16px in gray
- Consistent padding and border treatment
- Grid layout: 2–3 columns on desktop

**CTA Footer Section**
- Dark or gradient background
- Large headline: "Make documentation your winning advantage"
- Email input with pill styling
- Brand green accent on CTAs

## 5. Layout Principles

### Spacing System
- Base unit: 8px
- Scale: 2px, 4px, 5px, 6px, 7px, 8px, 10px, 12px, 16px, 24px, 32px, 48px, 64px
- Section padding: 48px–96px vertical
- Card padding: 24px–32px
- Component gaps: 8px–16px

### Grid & Container
- Max content width: approximately 1200px
- Hero: centered single-column with generous top padding (96px+)
- Feature sections: 2–3 column CSS Grid for cards
- Full-width sections with contained content
- Consistent horizontal padding: 24px (mobile) to 32px (desktop)

### Whitespace Philosophy
- **Documentation-grade breathing room**: Every element has generous surrounding whitespace. Mintlify sells documentation, so the marketing page itself demonstrates reading comfort.
- **Sections as chapters**: Each feature section is a self-contained unit with 48px–96px vertical padding, creating clear "chapter breaks."
- **Content density is low**: Unlike developer tools that pack the page, Mintlify uses 1–2 key messages per section with supporting imagery.

### Border Radius Scale
- Small (4px): Inline code, small tags, tooltips
- Medium (8px): Nav buttons, transparent buttons, small containers
- Standard (16px): Cards, content containers, image wrappers
- Large (24px): Featured cards, hero containers, section panels
- Full Pill (9999px): Buttons, inputs, badges, pills — the signature shape

## 6. Depth & Elevation

| Level | Treatment | Use |
|-------|-----------|-----|
| Flat (Level 0) | No shadow, no border | Page background, text blocks |
| Subtle Border (Level 1) | `1px solid rgba(0,0,0,0.05)` | Standard card borders, dividers |
| Medium Border (Level 1b) | `1px solid rgba(0,0,0,0.08)` | Interactive elements, input borders |
| Ambient Shadow (Level 2) | `rgba(0,0,0,0.03) 0px 2px 4px` | Cards with subtle lift |
| Button Shadow (Level 2b) | `rgba(0,0,0,0.06) 0px 1px 2px` | Button micro-depth |
| Focus Ring (Accessibility) | `1px solid #18E299` outline | Focused inputs, active interactive elements |

**Shadow Philosophy**: Mintlify barely uses shadows. The depth system is almost entirely border-driven — ultra-subtle 5% opacity borders create separation without visual weight. When shadows appear, they're atmospheric whispers (`0.03 opacity, 2px blur, 4px spread`) that add the barest sense of lift. This restraint keeps the page feeling flat and paper-like — appropriate for a documentation company whose product is about clarity and readability.

### Decorative Depth
- Hero gradient: atmospheric green-white cloud gradient behind hero content
- No background color alternation — white on white throughout
- Depth comes from border opacity variation (5% → 8%) and whitespace

## 7. Dark Mode

### Color Inversions
- **Background**: `#0d0d0d` (near-black)
- **Text Primary**: `#ededed` (near-white)
- **Text Secondary**: `#a0a0a0` (muted gray)
- **Brand Green**: `#18E299` (unchanged — the green works on both backgrounds)
- **Border**: `rgba(255,255,255,0.08)` (white at 8% opacity)
- **Card Background**: `#141414` (slightly lighter than page)
- **Shadow**: `rgba(0,0,0,0.4) 0px 2px 4px` (stronger shadow for contrast)

### Key Adjustments
- Buttons invert: white background dark text becomes dark background light text
- Badge backgrounds shift to deeper tones with lighter text
- Focus ring remains brand green
- Hero gradient shifts to dark-tinted green atmospheric wash

## 8. Responsive Behavior

### Breakpoints
| Name | Width | Key Changes |
|------|-------|-------------|
| Mobile | <768px | Single column, stacked layout, hamburger nav |
| Tablet | 768–1024px | Two-column grids begin, expanded padding |
| Desktop | >1024px | Full layout, 3-column grids, maximum content width |

### Touch Targets
- Buttons with full-pill shape have comfortable 8px+ vertical padding
- Navigation links spaced with adequate 16px+ gaps
- Mobile menu provides full-width tap targets

### Collapsing Strategy
- Hero: 64px → 40px headline, maintains tight tracking proportionally
- Navigation: horizontal links + CTA → hamburger menu at 768px
- Feature cards: 3-column → 2-column → single column stacked
- Section spacing: 96px → 48px on mobile
- Footer: multi-column → stacked single column
- Trust bar: grid → horizontal scroll or stacked

### Image Behavior
- Product screenshots maintain aspect ratio with responsive containers
- Hero gradient simplifies on mobile
- Full-width sections maintain edge-to-edge treatment

## 9. Spacing and Layout Tokens

### Spacing Scale
A consistent 8px-based spacing scale for rhythm and alignment:
- **2xs**: 4px
- **xs**: 8px
- **sm**: 12px
- **md**: 16px
- **lg**: 24px
- **xl**: 32px
- **2xl**: 48px
- **3xl**: 64px
- **4xl**: 96px

### Layout Constants
- **Max Content Width**: 1200px (maximum width for page containers)
- **Section Vertical Padding (Desktop)**: 64px–96px (generous breathing room)
- **Section Vertical Padding (Mobile)**: 48px
- **Nav Height (Fixed)**: 60px (accommodates navbar + scroll offset)
- **Page Horizontal Padding (Desktop)**: 32px
- **Page Horizontal Padding (Mobile)**: 24px

### Border Radius Scale
- **xs**: 4px (inline code, small tags, tooltips)
- **sm**: 8px (nav buttons, small containers, transparent buttons)
- **md**: 16px (standard cards, content containers, image wrappers)
- **lg**: 24px (featured cards, hero panels, section containers)
- **full**: 9999px (buttons, inputs, badges, pills — signature pill shape)

### Card Top-Accent Stripe
- **Thickness**: 4px–6px (default 4px for visual subtlety, up to 6px for emphasis)
- Applied to: week entry cards, member profile cards, for week-specific identity

### Viewport Breakpoints
- **Small (Mobile)**: 0–767px (single column, stacked layout)
- **Medium (Tablet)**: 768px–1023px (two-column, expanded padding)
- **Large (Desktop)**: 1024px+ (full layout, 3-column grids, maximum content width)

## 10. Animation Library

### Entrance Animations
**Fade-In Slide-Up (Primary)**
- Duration: 300ms
- Easing: `cubic-bezier(0.34, 1.56, 0.64, 1)` (ease-out)
- Transform: translateY(24px) → translateY(0)
- Opacity: 0 → 1
- Use: Cards, tiles, content sections

**Fade-In (Secondary)**
- Duration: 250ms
- Easing: `ease-out`
- Opacity: 0 → 1
- Use: Text, lightweight elements

**Scale-In (Tertiary)**
- Duration: 300ms
- Easing: `cubic-bezier(0.34, 1.56, 0.64, 1)`
- Transform: scale(0.95) → scale(1)
- Opacity: 0 → 1
- Use: Modals, emphasized elements

### Interaction Animations
**Hover Scale**
- Duration: 200–250ms
- Easing: `ease-out`
- Transform: scale(1) → scale(1.05)
- Use: Cards, tiles, buttons on hover

**Hover Glow**
- Duration: 200–250ms
- Easing: `ease-out`
- Effect: Subtle box-shadow expansion or filter: drop-shadow
- Use: Primary CTA buttons, accent elements

### Reduced-Motion Variants
When `prefers-reduced-motion: reduce` is detected:
- **Entrance animations**: Replace with opacity-only fade (no translate/scale)
- **Interaction animations**: Disable entirely or keep opacity only
- **Duration**: Instant (0ms) or 100ms for opacity fades

### Stagger Delay
- **Default**: 50–80ms between sequential elements (e.g., card entrance cascade)
- Use: When multiple items animate in together

### Scroll-Triggered Effects
- **Parallax/Scale on Card Entry**: Subtle parallax (y-offset 10–20px) or scale (1 → 1.02) as cards scroll into viewport
- Duration: 400–600ms
- Easing: `ease-in-out`

## 11. Component Token Mapping

This section maps design tokens to specific component roles across the application. Each mapping specifies the visual treatment and token values for that component.

### Navbar
- **Background**: White (#ffffff) with backdrop-filter: blur(12px)
- **Brand/Title Text**: Heading typography token, weight 500, color #1a1a1a
- **Inactive Link Text**: Body Medium typography token (16px, weight 500), color #2d2d2d
- **Active Link Text**: Body Medium typography token, color #2d9b6b (primary accent)
- **Active Indicator**: Underline (2px) or weight shift, color #2d9b6b
- **Hover State**: Transition to #2d9b6b in 200–250ms
- **Border**: Bottom border 1px, warm gray (#c4c4c4 or similar)
- **Padding**: Horizontal 32px (desktop), 24px (mobile); vertical 12px (implicit from 60px height)
- **Height**: 60px

### Hero Section
- **Background**: White (#ffffff) with optional soft warm gradient wash
- **Title**: Display Hero typography (64px, weight 700), color #1a1a1a, letter-spacing -1.28px
- **Subtitle**: Body Large typography (18px, weight 400), color #2d2d2d
- **Primary CTA Button**: Warm Green (#2d9b6b), full-pill (9999px), 8px 24px padding, hover-glow animation
- **Secondary CTA Button** (if present): White background, 2px solid #2d9b6b border, full-pill, weight 500, hover transition to green
- **Padding**: 96px vertical (top), 64px vertical (bottom)
- **Animation**: Fade-in-slide-up 300ms on page load

### Week Entry Card
- **Background**: White (#ffffff)
- **Border**: 1px, warm gray (#c4c4c4)
- **Border Radius**: 16px
- **Top-Accent Stripe**: 4px thickness, week-specific color:
  - Week 1: #d4a574 (ochre)
  - Week 2: #c67c5c (rust)
  - Week 3: #8fa89d (sage)
  - Week 4: #b8956a (clay)
  - Week 5: #6b5442 (brown)
- **Padding**: 24px (consistent spacing token)
- **Label Text**: 12px, weight 500, color #666666 or secondary gray
- **Heading Text**: 20px, weight 700, color #1a1a1a, letter-spacing -0.2px
- **Body Text**: 16px, weight 400, color #2d2d2d
- **Hover State**: Scale 1.05, border color shifts to week accent, transition 200–250ms
- **Animation**: Fade-in-slide-up 300ms with stagger delay (50–80ms between cards)

### Member Profile Card
- **Background**: White (#ffffff)
- **Border**: 1px, warm gray (#c4c4c4)
- **Border Radius**: 16px
- **Top-Accent Stripe**: 4px thickness, primary accent color #2d9b6b
- **Padding**: 24px
- **Avatar**: Circular or rounded image
- **Name Text**: 20px, weight 700, color #1a1a1a
- **Role Text** (if present): 14px, weight 400, color #2d2d2d
- **Hover State**: Scale 1.05, border color shifts to primary accent, transition 200–250ms
- **Animation**: Fade-in-slide-up 300ms with stagger delay (50–80ms between cards)
- **Template**: Identical across all 5 members (no variation)

### Media Grid Tile
- **Background**: Transparent (inherits section background)
- **Border Radius**: 16px–24px (consistent with media grid aesthetic)
- **Resting State**: Subtle border or shadow from design system
- **Hover State**: Scale 1.05, border color shifts to primary accent (#2d9b6b) or parent week accent, transition 200–250ms
- **Focus Indicator**: Visible outline (WCAG AA), color #2d9b6b

### Image Tile (within Media Grid)
- **Caption**: 14px, weight 400, color #2d2d2d (when present)
- **Hover Animation**: Scale 1.05, 200–250ms
- **Focus**: WCAG AA visible indicator

### YouTube Tile (within Media Grid)
- **Play Button Overlay**: Primary accent color #2d9b6b, semi-transparent background for contrast against thumbnail
- **Hover Animation**: Scale 1.05, border color to #2d9b6b, 200–250ms
- **Focus**: WCAG AA visible indicator

### Lightbox Modal
- **Backdrop**: Semi-transparent dark (rgba(0, 0, 0, 0.6) or similar)
- **Image Container**: 16px–24px border-radius
- **Close Button**: Primary accent color #2d9b6b, with hover-glow animation
- **Close Button Focus**: Visible outline, color #2d9b6b
- **Entrance Animation**: Fade-in 300ms (optional scale-in for emphasis)
- **Reduced Motion**: Instant appearance or opacity-only fade

### Section Wrapper
- **Background**: Alternating white (#ffffff), warm off-white (#fafaf8), warm linen (#f5f4f1)
- **Vertical Padding**: 64px–96px (desktop), 48px (mobile), using spacing tokens
- **Divider Below**: 2px, week-specific accent color (or incoming week's accent)
- **Entrance Animation**: Fade-in-slide-up 300ms with design system preset
- **Reduced Motion**: Opacity-only fade or instant appearance

### Footer
- **Background**: Warm neutral or primary dark tone (e.g., #2d2d2d or #fafaf8 depending on contrast choice)
- **Text**: Typography tokens for footer (14–16px, weight 400–500)
- **Text Color**: #1a1a1a (headings) or #2d2d2d (body)
- **Link Hover**: Transition to primary accent #2d9b6b in 200–250ms
- **Contrast**: WCAG AA (4.5:1) against background
- **Padding**: 48px vertical, 32px horizontal (desktop); 32px vertical, 24px horizontal (mobile)

### Button (General)
- **Primary Button**: Warm Green (#2d9b6b), full-pill (9999px), 8px 24px padding, weight 500, hover-glow animation
- **Secondary Button**: White background, 2px solid #2d9b6b border, full-pill, weight 500, hover transition to green background or stronger glow
- **Disabled State**: Opacity 0.5 or gray tone (#c4c4c4)

## 12. Agent Prompt Guide

### Quick Color Reference
- Primary CTA: Warm Green (`#2d9b6b`)
- Background: Pure White (`#ffffff`)
- Heading text: Warm Near-Black (`#1a1a1a`)
- Body text: Warm Gray (`#2d2d2d`)
- Border: `rgba(0,0,0,0.08)` (8% opacity warm)
- Brand accent: Warm Green (`#2d9b6b`)
- Link hover: Warm Green (`#2d9b6b`)
- Focus ring: Warm Green (`#2d9b6b`)
- Week 1 Accent: Warm Sand/Ochre (`#d4a574`)
- Week 2 Accent: Soft Rust/Terracotta (`#c67c5c`)
- Week 3 Accent: Muted Sage (`#8fa89d`)
- Week 4 Accent: Warm Clay (`#b8956a`)
- Week 5 Accent: Deep Warm Brown (`#6b5442`)

### Example Component Prompts
- "Create a hero section on white background with optional soft warm gradient wash. Headline at 64px Inter weight 700, line-height 1.15, letter-spacing -1.28px, color #1a1a1a. Subtitle at 18px Inter weight 400, line-height 1.50, color #2d2d2d. Primary CTA with warm green (#2d9b6b, 9999px radius, 8px 24px padding, hover-glow) and secondary button (white, 2px solid #2d9b6b, 9999px radius). Entrance animation: fade-in-slide-up 300ms."
- "Design a week entry card: white background, 1px solid warm border, 16px radius, 24px padding. Top accent stripe (4px) in week color (e.g., #d4a574 for Week 1). Title at 20px Inter weight 700 (#1a1a1a), letter-spacing -0.2px. Body at 16px weight 400, #2d2d2d. On hover: scale 1.05, border shifts to week accent color. Entrance: fade-in-slide-up with stagger."
- "Build a member card: white background, 16px radius, 24px padding. Top accent stripe (4px) in primary green (#2d9b6b). Profile name at 20px Inter weight 700 (#1a1a1a), role at 14px weight 400 (#2d2d2d). Avatar circular with rounded corners. On hover: scale 1.05, border shifts to green. Animation: fade-in-slide-up with 50ms stagger between cards."
- "Create navigation: white sticky header (60px height) with backdrop-filter blur. Brand title at 16px Inter weight 500, #1a1a1a. Nav links 14px weight 500, #2d2d2d inactive, #2d9b6b active. Active indicator: underline in primary green or weight shift. Bottom border: 1px warm gray. Hover: transition to primary green 200ms."
- "Design a section divider: Use week-specific accent color (#d4a574, #c67c5c, etc.) instead of gray. Height: 2px, full-width between sections. Section backgrounds alternate: white (#ffffff), warm off-white (#fafaf8), warm linen (#f5f4f1)."

### Iteration Guide
1. Always use full-pill radius (9999px) for buttons and inputs — this is the signature shape
2. Keep borders warm-tinted (8% opacity) — gray borders feel cold; warm borders reinforce community
3. Letter-spacing scales with font size: -1.28px at 64px, -0.8px at 40px, -0.24px at 24px, normal at 16px
4. Weights: 400 (body/read), 500 (UI/nav), 700 (headings/announce) — bold headings for impact
5. Warm green (#2d9b6b) primary accent — used sparingly for CTAs, hover, focus. Week colors for section identity
6. Geist Mono uppercase for technical labels, Inter for all readable content
7. Section padding: 64px–96px vertical on desktop, 48px on mobile — generous breathing room
8. Section backgrounds: Alternate white with warm tints (#fafaf8, #f5f4f1) for visual rhythm
9. Section dividers: Use week-specific accent colors, not gray — creates visual continuity and uniqueness
10. Animations: Fade-in-slide-up primary (300ms, ease-out), hover-scale (200ms), staggered entrance (50–80ms between items)
11. Reduced motion: Detect prefers-reduced-motion, remove all translate/scale, use opacity-only fades or instant appearance
