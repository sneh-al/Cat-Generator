---
name: PurrPix
colors:
  surface: '#f8f9ff'
  surface-dim: '#d0dbed'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eff4ff'
  surface-container: '#e6eeff'
  surface-container-high: '#dee9fc'
  surface-container-highest: '#d9e3f6'
  on-surface: '#121c2a'
  on-surface-variant: '#5a4138'
  inverse-surface: '#27313f'
  inverse-on-surface: '#eaf1ff'
  outline: '#8e7166'
  outline-variant: '#e2bfb2'
  surface-tint: '#a73a00'
  primary: '#a33900'
  on-primary: '#ffffff'
  primary-container: '#cc4900'
  on-primary-container: '#fffbff'
  inverse-primary: '#ffb599'
  secondary: '#645d5b'
  on-secondary: '#ffffff'
  secondary-container: '#ebe0de'
  on-secondary-container: '#6a6361'
  tertiary: '#005da8'
  on-tertiary: '#ffffff'
  tertiary-container: '#0076d2'
  on-tertiary-container: '#fdfcff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdbce'
  primary-fixed-dim: '#ffb599'
  on-primary-fixed: '#370e00'
  on-primary-fixed-variant: '#7f2b00'
  secondary-fixed: '#ebe0de'
  secondary-fixed-dim: '#cec4c3'
  on-secondary-fixed: '#1f1a1a'
  on-secondary-fixed-variant: '#4c4544'
  tertiary-fixed: '#d4e3ff'
  tertiary-fixed-dim: '#a4c9ff'
  on-tertiary-fixed: '#001c39'
  on-tertiary-fixed-variant: '#004883'
  background: '#f8f9ff'
  on-background: '#121c2a'
  surface-variant: '#d9e3f6'
  burnt-orange: '#9A3412'
  soft-clay: '#C2410C'
  cream-bg: '#FAFAF9'
  glass-white: rgba(255, 255, 255, 0.7)
typography:
  display-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 48px
    fontWeight: '800'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '800'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '700'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Be Vietnam Pro
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Be Vietnam Pro
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  label-bold:
    fontFamily: Be Vietnam Pro
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.05em
  caption:
    fontFamily: Be Vietnam Pro
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1.4'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  container-max: 1280px
  gutter: 24px
  margin-mobile: 16px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 32px
  section-gap: 80px
---

## Brand & Style

The design system for PurrPix is built on a "Sophisticated Whimsy" philosophy. It balances the playful, high-energy nature of the cat-loving community with a premium, editorially-focused aesthetic. The brand personality is warm, curious, and professional, moving away from the loud, saturated blocks of the past toward a light-filled, breathable interface.

We employ a **Modern Minimalist** style with **Glassmorphic** accents. The interface relies on generous whitespace and a "content-first" layout that allows high-fidelity cat photography to take center stage. Interaction design is soft and fluid, evoking the graceful movement of a feline, using subtle blurs and layered depth to create a sense of discovery.

## Colors

This design system utilizes the legacy orange as a surgical accent rather than a flood color. **#EA580C** is reserved for primary actions, critical highlights, and interactive states. To modernize the palette, we introduce a range of soft neutrals and "Cream" backgrounds to reduce eye strain and increase the perceived value of the platform.

- **Primary:** The vibrant orange, used for "CTA" buttons and brand identifiers.
- **Secondary (Surface):** A very pale, warm peach used for card backgrounds and subtle section differentiation.
- **Neutral:** A deep charcoal-gray for high-readability text, avoiding pure black to maintain a softer visual tone.
- **Background:** Primarily white and off-white to ensure a "gallery" feel for cat images.

## Typography

The typography strategy pairs **Plus Jakarta Sans** for headlines with **Be Vietnam Pro** for body copy. 

- **Plus Jakarta Sans** provides a modern, geometric, and friendly character with its open counters and slightly rounded terminals, perfect for an approachable pet brand.
- **Be Vietnam Pro** is selected for its exceptional legibility and contemporary feel in long-form text, such as cat facts and descriptions.

Hierarchy is established through significant weight shifts (Bold for headlines, Regular for body) and generous line heights to ensure the "airy" feel of the new design system.

## Layout & Spacing

The design system utilizes a **Fixed Grid** for desktop and a **Fluid Grid** for mobile. 
- **Desktop:** 12-column grid with a 1280px max-width, 24px gutters, and 48px side margins.
- **Tablet:** 8-column grid with 24px margins.
- **Mobile:** 4-column grid with 16px margins.

Spacing follows an 8px base unit. We favor large "Section Gaps" (80px+) to separate distinct types of content (e.g., separating the hero from the cat fact gallery), creating a "high-fidelity" editorial rhythm.

## Elevation & Depth

Depth is communicated through **Tonal Layers** and **Ambient Shadows**. 

1.  **Level 0 (Base):** The primary background, using `cream-bg`.
2.  **Level 1 (Cards):** Pure white surfaces with a very soft, highly diffused shadow (15% opacity primary color tint) to make them appear as if they are floating slightly above the background.
3.  **Level 2 (Overlays/Nav):** Glassmorphic surfaces using `glass-white` with a 12px backdrop blur. This is used for the sticky navigation bar and image captions.

Avoid heavy borders; use subtle 1px "soft-clay" strokes (at 10% opacity) only when necessary to define boundaries on white backgrounds.

## Shapes

The shape language is consistently **Rounded (0.5rem base)**. This reflects the soft, organic nature of the brand's subject matter.

- **Small elements (Buttons, Tags):** 8px (0.5rem) corner radius.
- **Medium elements (Cards, Input Fields):** 16px (1rem) corner radius.
- **Large elements (Hero sections, Gallery Images):** 24px (1.5rem) corner radius.

This "stadium-to-soft" progression ensures that the UI feels friendly and safe, eliminating harsh corners that would clash with the playful brand personality.

## Components

### Buttons
Primary buttons use a solid `primary-orange` fill with white text and a subtle upward shadow on hover. Secondary buttons use a `soft-clay` stroke with orange text. All buttons feature high horizontal padding (2x the vertical padding).

### Cards
Cat gallery cards should be borderless with a `rounded-lg` radius. Information (like breed name or cat facts) should be housed in a white container at the bottom of the card or as a glassmorphic overlay on the image.

### Chips/Tags
Used for cat traits (e.g., "Playful," "Long Hair"). These use the `secondary-surface` color for the background and `burnt-orange` for the text to ensure high legibility and a soft appearance.

### Input Fields
Search bars and filters use a `rounded-lg` shape with a light-gray stroke that turns `primary-orange` on focus. Use "Plus Jakarta Sans" for placeholder text to maintain brand consistency.

### Gallery Grid
The gallery uses an interrupted masonry layout or a structured 3-column grid with large 32px gaps to give each cat image its own "breathing room," reinforcing the premium destination feel.