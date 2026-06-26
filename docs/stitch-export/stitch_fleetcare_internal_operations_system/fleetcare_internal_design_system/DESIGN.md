---
name: FleetCare Internal Design System
colors:
  surface: '#f7f9fb'
  surface-dim: '#d8dadc'
  surface-bright: '#f7f9fb'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f4f6'
  surface-container: '#eceef0'
  surface-container-high: '#e6e8ea'
  surface-container-highest: '#e0e3e5'
  on-surface: '#191c1e'
  on-surface-variant: '#424754'
  inverse-surface: '#2d3133'
  inverse-on-surface: '#eff1f3'
  outline: '#727785'
  outline-variant: '#c2c6d6'
  surface-tint: '#005ac2'
  primary: '#0058be'
  on-primary: '#ffffff'
  primary-container: '#2170e4'
  on-primary-container: '#fefcff'
  inverse-primary: '#adc6ff'
  secondary: '#545f73'
  on-secondary: '#ffffff'
  secondary-container: '#d5e0f8'
  on-secondary-container: '#586377'
  tertiary: '#006947'
  on-tertiary: '#ffffff'
  tertiary-container: '#00855b'
  on-tertiary-container: '#f5fff6'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d8e2ff'
  primary-fixed-dim: '#adc6ff'
  on-primary-fixed: '#001a42'
  on-primary-fixed-variant: '#004395'
  secondary-fixed: '#d8e3fb'
  secondary-fixed-dim: '#bcc7de'
  on-secondary-fixed: '#111c2d'
  on-secondary-fixed-variant: '#3c475a'
  tertiary-fixed: '#6ffbbe'
  tertiary-fixed-dim: '#4edea3'
  on-tertiary-fixed: '#002113'
  on-tertiary-fixed-variant: '#005236'
  background: '#f7f9fb'
  on-background: '#191c1e'
  surface-variant: '#e0e3e5'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
  headline-md:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-bold:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
  data-mono:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  container-max: 1440px
  gutter: 16px
---

## Brand & Style

The design system for this fleet operations platform is built on the pillars of **Utility, Reliability, and Clarity**. Given the B2B SaaS context, the aesthetic is "Industrial Modern"—a blend of clean corporate professionalism with the rugged, structured feel of logistics. It is designed to empower non-technical staff to manage complex data with minimal cognitive load.

The style leverages **Minimalism** with a **Corporate/Modern** foundation. It prioritizes information density without clutter, using high-contrast borders and a structured grid to mimic the organized nature of a shipping terminal or a well-maintained warehouse. The emotional response should be one of "controlled efficiency"—users should feel that the system is as dependable as the vehicles they manage.

**Visual Principles:**
- **Clarity Over Flair:** Every UI element serves a functional purpose.
- **High Readability:** Focus on legible type scales and distinct status indicators.
- **Industrial Accents:** Use of subtle "mechanical" details like hairline borders and monospaced data points where precision is key.

## Colors

The palette is anchored in deep professional blues and slates to establish authority and focus. 

- **Primary & Secondary:** Navy (#1e293b) is used for structural elements like sidebars and headers, while Blue (#3b82f6) drives primary actions and indicates "active" movement (In Trip).
- **Backgrounds:** A crisp White and Light Gray (#f8fafc) foundation ensures the interface feels airy and modern.
- **Operational Status:** Since this is a fleet management tool, color functions as critical data. 
    - **Emerald Green:** Signifies readiness and successful completion.
    - **Amber:** High-visibility warning for vehicles currently in the loading process.
    - **Rose/Red:** Immediate attention required for maintenance or breakdown.
    - **Slate:** Neutrality for inactive or disconnected assets.

## Typography

This design system utilizes **Inter** for its exceptional legibility in Vietnamese, specifically focusing on clear diacritic rendering. For technical data points (VIN numbers, GPS coordinates, timestamps), **JetBrains Mono** is introduced to provide a distinct visual "type" for raw data vs. UI labels.

**Usage Rules:**
- **Language:** All interface copy must be in Tiếng Việt. 
- **Hierarchy:** Use `label-bold` for table headers and section titles to maintain an industrial, organized feel.
- **Emphasis:** `headline-md` is the standard for dashboard card titles.
- **Readability:** Maintain a minimum 1.5x line-height for body text to ensure field staff can read instructions quickly on the move.

## Layout & Spacing

The layout follows a **Fixed-Fluid Hybrid** model. Navigation is fixed to the left (sidebar), while the main content area utilizes a 12-column fluid grid.

- **Grid:** 12 columns for desktop, 6 for tablet, 1 for mobile.
- **Rhythm:** An 8pt linear scale (4, 8, 16, 24, 32, 48, 64) is used for all padding and margins to ensure a tight, engineered look.
- **Density:** Dashboard views should prioritize a "Comfortable" density, but data tables should allow for a "Compact" toggle (using 8px vertical cell padding) for power users managing large fleets.

## Elevation & Depth

To maintain the clean, industrial aesthetic, this design system avoids heavy shadows. Instead, it uses **Tonal Layers** and **Low-Contrast Outlines**.

- **Surface 0 (Background):** #f8fafc (Light Gray).
- **Surface 1 (Cards/Panels):** #ffffff (White) with a 1px border of #e2e8f0.
- **Elevation:** Depth is communicated through 1px solid borders rather than blurs. When an element is "elevated" (like a modal), use a very soft, high-diffusion shadow: `0 10px 15px -3px rgba(30, 41, 59, 0.1)`.
- **Active State:** Use a 2px left-border accent in the Primary Blue color to indicate selected navigation items or active fleet entries.

## Shapes

The shape language is **Soft (0.25rem)**. This provides a modern touch while maintaining the structural integrity of an industrial tool. 

- **Standard Elements:** Buttons, inputs, and small cards use a 4px radius.
- **Large Containers:** Dashboard widgets or modal overlays can use a 8px (rounded-lg) radius to differentiate them from smaller interactive units.
- **Status Pills:** Use a fully rounded (pill-shaped) radius for status indicators (e.g., "Sẵn sàng", "Đang di chuyển") to make them instantly recognizable as non-interactive data badges.

## Components

### Buttons
- **Primary:** Solid #3b82f6 with white text. High contrast, 4px corner radius.
- **Secondary:** Outline #334155 with transparent background.
- **Ghost:** No background, Slate text, for less frequent actions like "Hủy".

### Status Badges (Chips)
- Status badges must include both a color-coded dot and text in Tiếng Việt.
- **Available (Sẵn sàng):** Green dot, Light Green bg.
- **In Trip (Đang đi):** Blue dot, Light Blue bg.
- **Maintenance (Bảo trì):** Red dot, Light Red bg.

### Inputs & Tables
- **Text Fields:** 1px border (#cbd5e1). On focus, the border changes to Primary Blue with a 2px soft outer glow.
- **Data Tables:** Zebra-striping (alternating #f8fafc) is required for long lists of vehicle data. Row height should be fixed at 48px for better touch-targets on tablets.

### Fleet Cards
- Dashboard cards should feature a prominent "Hero Status" indicator in the top right corner. 
- Use icons from a clean, geometric set (like Lucide or Phosphor) to represent "Odometer", "Fuel", and "Driver" metrics.

### Notifications
- Inline alerts for "Lost Signal" (Mất tín hiệu) must be sticky to the top of the fleet list view until resolved.