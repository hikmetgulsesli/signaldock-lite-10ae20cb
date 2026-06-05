---
name: SignalDock Lite
colors:
  surface: '#0b1326'
  surface-dim: '#0b1326'
  surface-bright: '#31394d'
  surface-container-lowest: '#060e20'
  surface-container-low: '#131b2e'
  surface-container: '#171f33'
  surface-container-high: '#222a3d'
  surface-container-highest: '#2d3449'
  on-surface: '#dae2fd'
  on-surface-variant: '#bdc8d1'
  inverse-surface: '#dae2fd'
  inverse-on-surface: '#283044'
  outline: '#87929a'
  outline-variant: '#3e484f'
  surface-tint: '#7bd0ff'
  primary: '#8ed5ff'
  on-primary: '#00354a'
  primary-container: '#38bdf8'
  on-primary-container: '#004965'
  inverse-primary: '#00668a'
  secondary: '#ffafd3'
  on-secondary: '#620040'
  secondary-container: '#85145a'
  on-secondary-container: '#ff93c8'
  tertiary: '#54e788'
  on-tertiary: '#003919'
  tertiary-container: '#2fca6f'
  on-tertiary-container: '#004f25'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#c4e7ff'
  primary-fixed-dim: '#7bd0ff'
  on-primary-fixed: '#001e2c'
  on-primary-fixed-variant: '#004c69'
  secondary-fixed: '#ffd8e7'
  secondary-fixed-dim: '#ffafd3'
  on-secondary-fixed: '#3d0026'
  on-secondary-fixed-variant: '#85145a'
  tertiary-fixed: '#6dfe9c'
  tertiary-fixed-dim: '#4de082'
  on-tertiary-fixed: '#00210c'
  on-tertiary-fixed-variant: '#005227'
  background: '#0b1326'
  on-background: '#dae2fd'
  surface-variant: '#2d3449'
typography:
  display-xl:
    fontFamily: Lexend
    fontSize: 48px
    fontWeight: '800'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  display-lg:
    fontFamily: Lexend
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Lexend
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '500'
    lineHeight: '1.5'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  label-mono:
    fontFamily: Space Mono
    fontSize: 14px
    fontWeight: '700'
    lineHeight: '1.0'
    letterSpacing: 0.1em
  display-xl-mobile:
    fontFamily: Lexend
    fontSize: 32px
    fontWeight: '800'
    lineHeight: '1.1'
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 4px
  hud-padding: 24px
  gutter: 16px
  safe-area: 32px
---

## Brand & Style

The design system is engineered for a high-velocity, arcade-inspired browser experience. It targets gamers and enthusiasts who value precision, speed, and immersive "flow state" gameplay. The visual narrative combines a **Neon-Cyberpunk** aesthetic with **Glassmorphism** to create a sense of depth and digital sophistication.

The UI should evoke an emotional response of "controlled urgency"—a technical, futuristic environment that feels both high-stakes and highly responsive. We employ a mix of deep, dark backgrounds and luminous, high-contrast accents to simulate light-emitting signals in a digital void.

## Colors

The palette is anchored by a deep **Deep Charcoal/Navy (#0F172A)** background, providing a canvas for high-chroma signals. 

- **Primary (Electric Blue):** Used for main player actions, active signals, and primary HUD progress indicators.
- **Secondary (Neon Pink):** Reserved for high-value targets, combos, and "danger zone" alerts.
- **Success (Acid Green):** Indicates successful docking, scoring, and positive feedback loops.
- **Warning (Vivid Amber):** Used for countdowns, impending obstacles, and critical resource alerts.

All interactive colors must utilize an outer glow (2px to 8px) to reinforce the "neon" light-source metaphor.

## Typography

This design system uses a triple-font approach to balance personality with functional performance:

1.  **Lexend** is the voice of the game. Its geometric clarity and bold weights are used for score readouts, level titles, and large-scale HUD headers.
2.  **Inter** handles high-density information, settings menus, and instructional text, ensuring maximum legibility against dark backgrounds.
3.  **Space Mono** (Monospaced) is used for "technical" labels, timers, and data streams, reinforcing the cyberpunk/tech-circuitry theme.

Text should rarely be pure white; use a subtle tint of the Primary color for high-priority text to maintain the neon aesthetic.

## Layout & Spacing

The layout philosophy is **Full-Viewport Focus**. The playfield occupies 100% of the screen real estate. The HUD is treated as an overlay, utilizing a fixed-position layout to avoid interfering with the central game mechanics.

- **Desktop/Tablet:** HUD elements are docked to the four corners or top-edge, maintaining a wide horizontal clearance for the game arena.
- **Mobile:** HUD elements move to a top-bar or compact corner clusters. Essential "Pause" or "Action" buttons are placed in the lower-third corners for thumb-accessibility.
- **Spacing Rhythm:** Based on a 4px grid. All HUD components should sit at least 24px (6 units) away from the viewport edges to account for various browser chrome and hardware cutouts.

## Elevation & Depth

Depth is conveyed through **Glassmorphism** and **Luminous Tiers**:

1.  **Level 0 (Background):** Deep Navy with subtle tech-circuitry patterns or distant star-field particles.
2.  **Level 1 (Playfield Elements):** Game objects that interact with physics. These have sharp edges and minimal glows.
3.  **Level 2 (HUD Overlays):** Semi-transparent surfaces using `backdrop-filter: blur(12px)`. These panels have a thin (1px) border with a low-opacity white or blue tint.
4.  **Level 3 (Modal/Popups):** Higher opacity glass with a vibrant Primary-color drop shadow to simulate a "floating light source."

## Shapes

The shape language is **Sharp and Modern**. We avoid aggressive rounding to maintain a technical, high-performance feel. 

- UI panels use a **Soft (4px)** corner radius to feel "machined" rather than organic.
- Active "signals" or "docking zones" should use 45-degree chamfered corners or sharp 90-degree corners to imply precision.
- Buttons and interactive inputs should maintain the 4px radius, paired with a high-contrast border that glows when hovered or focused.

## Components

### Buttons & Interactors
Buttons are high-contrast rectangles with 4px rounded corners. The default state features a 1px border of the Primary color. On hover, the button fills with the Primary color and emits a soft glow (`box-shadow`). 

### HUD Chips
Score and multiplier readouts are displayed in "Glass Chips"—small, semi-transparent capsules. Use `Space Mono` for the numbers to prevent layout shift during score updates.

### Lists & Settings
Menus use horizontal separators styled as "circuit traces"—thin lines that terminate in a small square dot. Backgrounds for list items should be slightly lighter than the base Navy, using a subtle gradient.

### Input Fields
Inputs are dark, inset rectangles with the label placed above in `Label-Mono`. Upon focus, the border transitions from neutral to Primary Blue with a subtle "active signal" pulse animation.

### Progress Bars
Docking or loading bars should be thin (4px-8px) and use a segmented visual style (e.g., divided into 10 blocks) to feel like a digital readout rather than a smooth fill.