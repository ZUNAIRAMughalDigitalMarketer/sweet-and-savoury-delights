---
name: "Magic Bliss — Artisanal Sweet & Savoury"
description: "A rich, dark-chocolate and warm-orange culinary design system for Magic Bliss, balancing appetizing editorial warmth with clean, modern structure."
---

## Overview

Magic Bliss is a sweet and savoury food brand built around the promise **"Good Food. Good Mood."** and **"Sweet and Savoury Delights."** The visual language pairs deep dark-chocolate and espresso-black surfaces with warm amber-orange accents and crisp cream typography. It avoids anything overly ornate, pink, or childish, favouring high-contrast food photography, clean grid discipline, and effortless WhatsApp ordering.

## Colors

The palette is anchored in deep dark-chocolate (`#1D1008`) and near-black espresso (`#120904`) surfaces, letting vibrant food photography stand out naturally. Warm orange (`#E87A14` and `#FFB785`) drives primary actions, prices, and active states, while warm cream (`#F9DDCD`) and muted cocoa (`#DDC1B0`) keep copy legible without harsh white glare.

```yaml
colors:
  primary: "#FFB785"
  on-primary: "#301400"
  primary-container: "#E87A14"
  on-primary-container: "#170B04"
  secondary: "#FBB88A"
  on-secondary: "#301400"
  secondary-container: "#693B17"
  on-secondary-container: "#FFEDE4"
  background: "#120904"
  on-background: "#F9DDCD"
  surface: "#1D1008"
  surface-dim: "#120904"
  surface-bright: "#47362B"
  surface-container-lowest: "#0D0603"
  surface-container-low: "#26180F"
  surface-container: "#2B1C13"
  surface-container-high: "#36271C"
  surface-container-highest: "#423126"
  on-surface: "#F9DDCD"
  on-surface-variant: "#DDC1B0"
  outline: "#A58C7C"
  outline-variant: "#564336"
  error: "#FFB4AB"
  on-error: "#690005"
  shadow: "#000000"
  scrim: "#000000"
```

## Typography

**Faustina** brings editorial warmth and culinary character to display headings and product titles, while **Instrument Sans** keeps navigation, prices, descriptions, and action buttons crisp and highly readable across mobile and desktop viewports.

```yaml
typography:
  display-lg:
    fontFamily: "Faustina"
    fontSize: 56px
    fontWeight: 700
    lineHeight: 62px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Faustina"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Faustina"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.25px
  headline-lg-mobile:
    fontFamily: "Faustina"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.2px
  headline-md:
    fontFamily: "Faustina"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Instrument Sans"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0.1px
  body-lg:
    fontFamily: "Instrument Sans"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 27px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 23px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.4px
```

## Layout & Spacing

A responsive **Max-Width Grid** (`max-w-7xl` / `1280px` centered container) adapts from a single-column mobile stack (`16px` horizontal padding) to a 2-column and 4-column desktop menu grid (`32px` horizontal padding). Spacing follows an `8px` base unit (`4px` half-step for micro-adjustments) to maintain clean rhythm between cards, sections, and typography.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy is built through **tonal surface layering** (`surface-container-lowest` → `surface` → `surface-container` → `surface-container-high`) paired with subtle `1px` `outline-variant` borders. Cards lift gently on hover with warm border highlights rather than heavy drop shadows.

## Shapes

Cards and photo frames use generous, approachable corners (`16px`), while buttons and flavour pills use full pill radii (`9999px`) or crisp `12px` corners for structured inputs and badges.

```yaml
rounded:
  sm: 6px
  DEFAULT: 12px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Interactions feel smooth and deliberate: button hovers and card lifts transition `transform`, `opacity`, and `color` in `200ms` with `ease-out`, and section reveals decelerate gently without distracting loops.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 280ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone:** Warm, appetizing, and straightforward—never hyperbolic or cluttered with fake ratings.
- **Capitalisation:** Title Case for dish names and navigation items; Sentence case for descriptions and ordering instructions.
- **Pricing:** Always formatted as `Rs. <amount>` (e.g., `Rs. 250`) using tabular numerals.
- **Actions:** Clear, outcome-focused labels such as `Explore Our Menu` and `Order on WhatsApp`.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
