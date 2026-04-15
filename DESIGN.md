# Design Brief

## Direction

SRTS Enterprise Mail Portal — Professional cloud authentication interface blending TCS text-based branding with Accenture minimal UI aesthetics, featuring clean blues and teal accents on generous whitespace.

## Tone

Refined enterprise minimalism — ruthlessly clean layout, generous whitespace, muted professional blues, no decorative elements, zero gradient artifice. This is how luxury tech portals feel: intentional restraint.

## Differentiation

TCS-inspired text badge logo (bold colored block containing initials) integrated in header with full company name, paired with Cisco Packet Tracer context label for network lab simulation clarity.

## Color Palette

| Token      | OKLCH           | Role                                   |
| ---------- | --------------- | -------------------------------------- |
| background | 0.98 0.008 230  | Cool off-white, maximum readability    |
| foreground | 0.18 0.015 230  | Deep cool gray, professional text      |
| card       | 1.0 0.004 230   | Pure white login form container        |
| primary    | 0.42 0.14 240   | Deep ocean blue, CTAs and focus states |
| accent     | 0.6 0.15 170    | Teal accent, secondary actions         |
| muted      | 0.94 0.01 230   | Subtle borders, form backgrounds       |
| destructive | 0.55 0.22 25   | Alert red for error states             |

## Typography

- Display: Space Grotesk — bold, geometric sans for SRTS logo badge and section headings
- Body: General Sans — neutral, clean sans for form labels, body copy, footer
- Scale: logo badge `text-2xl font-bold tracking-tight`, h2 `text-3xl font-semibold`, label `text-xs font-medium uppercase tracking-wider`, body `text-base`

## Elevation & Depth

Subtle layering via shadows and background tone shifts: login card (`shadow-elevated`) floats above background, form inputs (`shadow-subtle` on focus), no decorative blur or glow.

## Structural Zones

| Zone    | Background              | Border              | Notes                                      |
| ------- | ----------------------- | ------------------- | ------------------------------------------ |
| Header  | `bg-background`         | `border-b border-border` | SRTS badge + "SR Technology Solutions" + Cisco PT label top-right |
| Content | `bg-background`         | —                   | Centered login card with generous padding |
| Footer  | `bg-muted/30`           | `border-t border-border` | Company contact, system status, copyright |

## Spacing & Rhythm

Large gaps (48px) between major zones, 24px padding inside card, 16px between form fields, 8px between label and input — creates breathing room consistent with enterprise portal style.

## Component Patterns

- Buttons: Primary (deep blue `bg-primary`, white text, 8px rounded, `shadow-subtle` on hover), secondary (teal text on muted background)
- Cards: 8px rounded, `bg-card` with `shadow-elevated`, form inputs with `border-input` and focus ring via `ring-primary`
- Badges: SRTS logo badge with bold colored block background (`bg-primary`), white initials, paired company name below

## Motion

- Entrance: Subtle fade-in on card load (150ms), no bounce
- Hover: Input fields acquire focus ring (`ring-2 ring-primary`), buttons shift via `shadow-elevated` on hover
- Decorative: None — clarity and speed override visual flourish

## Constraints

- No full-page gradients, animations, or particle effects
- Minimal color — max 3 colors visible per viewport (primary blue, accent teal, text gray)
- Form fields remain flat with focus-state elevation only
- Footer must not distract from login card focus

## Signature Detail

TCS-inspired SRTS text badge — geometric sans-serif initials in bold colored block, positioned top-left with full company name below in regular weight, immediately signaling enterprise credibility.
