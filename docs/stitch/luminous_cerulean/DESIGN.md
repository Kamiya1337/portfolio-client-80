---
name: Digital Cerulean
colors:
  surface: '#f7fafe'
  surface-dim: '#d7dade'
  surface-bright: '#f7fafe'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f1f4f8'
  surface-container: '#ebeef2'
  surface-container-high: '#e5e8ec'
  surface-container-highest: '#e0e3e7'
  on-surface: '#181c1f'
  on-surface-variant: '#40484c'
  inverse-surface: '#2d3134'
  inverse-on-surface: '#eef1f5'
  outline: '#70787d'
  outline-variant: '#c0c8cd'
  surface-tint: '#24657e'
  primary: '#24657e'
  on-primary: '#ffffff'
  primary-container: '#8ecae6'
  on-primary-container: '#0a566e'
  inverse-primary: '#93cfeb'
  secondary: '#00677d'
  on-secondary: '#ffffff'
  secondary-container: '#72ddfd'
  on-secondary-container: '#006075'
  tertiary: '#934b00'
  on-tertiary: '#ffffff'
  tertiary-container: '#ffb074'
  on-tertiary-container: '#7c3f00'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#bde9ff'
  primary-fixed-dim: '#93cfeb'
  on-primary-fixed: '#001f2a'
  on-primary-fixed-variant: '#004d64'
  secondary-fixed: '#b2ebff'
  secondary-fixed-dim: '#69d4f4'
  on-secondary-fixed: '#001f27'
  on-secondary-fixed-variant: '#004e5f'
  tertiary-fixed: '#ffdcc4'
  tertiary-fixed-dim: '#ffb781'
  on-tertiary-fixed: '#301400'
  on-tertiary-fixed-variant: '#703800'
  background: '#f7fafe'
  on-background: '#181c1f'
  surface-variant: '#e0e3e7'
typography:
  display-lg:
    fontFamily: Playfair Display
    fontSize: 72px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Playfair Display
    fontSize: 48px
    fontWeight: '600'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.3'
  headline-sm:
    fontFamily: Playfair Display
    fontSize: 24px
    fontWeight: '500'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Manrope
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Manrope
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-md:
    fontFamily: Manrope
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: 0.05em
  headline-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 36px
    fontWeight: '600'
    lineHeight: '1.2'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1280px
  gutter: 24px
  margin-mobile: 20px
  margin-desktop: 64px
  stack-lg: 80px
  stack-md: 48px
---

## Brand & Style

This design system centers on a **Digital Glassmorphism** aesthetic, designed to evoke a sense of weightlessness, clarity, and premium artistry. It is tailored for creative professionals who want their work to appear suspended within a serene, atmospheric environment.

The visual narrative is "Editorially Ethereal"—combining the structured, high-contrast layouts of luxury fashion magazines with the soft, organic fluidity of a misty morning sky. 

**Key Principles:**
- **Translucency:** Interfaces should feel like layered sheets of frosted glass, allowing the soft blue gradients of the background to bleed through and provide a sense of depth.
- **Luminosity:** Elements don't just sit on the page; they glow. White space is treated as "light space."
- **Precision Typography:** The contrast between a sophisticated serif and a technical sans-serif creates a balance between heritage and modernity.

## Colors

The palette is rooted in **Misty Blues** and **Pale Ceruleans**, designed to maintain a high-key, airy atmosphere. 

- **Primary (Misty Blue):** Used for soft accents and secondary brand elements.
- **Secondary (Pale Cerulean):** Reserved for high-priority interactive elements to ensure legibility against light backgrounds.
- **Neutral (Cloud White):** A slightly blue-tinted white (#F8FBFF) used for surfaces to prevent the "starkness" of pure white.
- **Surface (Glass):** White at 40-60% opacity with a high backdrop-blur (20px+) to achieve the signature frosted effect.

## Typography

The typography strategy utilizes **Playfair Display** for a sophisticated, editorial impact in headings, paired with **Manrope** for a clean, highly legible, and modern reading experience in body text.

**Usage Rules:**
- **Display & Headlines:** Use for page titles and section headers. Keep letter-spacing tight on larger sizes to maintain a "high-fashion" feel.
- **Body:** Use for descriptions and long-form content. The line height is intentionally generous (1.6) to enhance the "airy" feel.
- **Labels:** Always uppercase with increased letter-spacing to act as a structural anchor for the more fluid serif headings.

## Layout & Spacing

This design system uses a **Fluid Editorial Grid**. The layout relies on generous "White Space" (or rather, "Blue Space") to let portfolio pieces breathe.

- **Grid Model:** 12-column layout for desktop with 24px gutters.
- **Vertical Rhythm:** A strict 8px baseline is used, but section spacing is expanded (`stack-lg`) to create an intentional, slow-paced browsing experience.
- **Reflow:** On mobile, margins shrink to 20px, and typography scales down significantly (refer to `headline-lg-mobile`). Elements should transition from multi-column layouts to a single-column stacked view.

## Elevation & Depth

Depth is achieved through **Glassmorphism** and **Ambient Tints** rather than traditional grey shadows.

- **The Glass Stack:** Surfaces use a 1px solid white border at 30% opacity to define the edge, a backdrop-filter (blur) of 24px, and a fill of white at 50% opacity.
- **Shadows:** Use extremely soft, wide-spread shadows tinted with the secondary color (#219EBC) at 5-10% opacity. This makes the "glass" look like it is floating over a Digital light source.
- **Z-Axis Hierarchy:** Higher elevation elements receive a thinner, brighter white border and a more intense backdrop blur.

## Shapes

The shape language is **Rounded**, reflecting the soft, organic nature of clouds and water seen in the reference imagery. 

- **Containers:** Standard cards and containers use `rounded-lg` (1rem). 
- **Buttons/Chips:** Large interactive elements should use `rounded-xl` (1.5rem) or pill-shapes to feel approachable and "soft" to the touch.
- **Media:** Portfolio images and videos should always have a minimum of `rounded-lg` corners to match the UI container language.

## Components

### Buttons
- **Primary:** Solid "Pale Cerulean" (#219EBC) with white text. High roundedness. On hover, a slight outer glow in the same blue.
- **Secondary (Glass):** Frosted glass background, 1px white border, and "Pale Cerulean" text. 

### Cards (Portfolio Items)
- **Style:** No solid background. Use the "Glass Stack" (blur + transparency).
- **Interactions:** On hover, the backdrop blur should increase, and the 1px border should brighten to 80% opacity.

### Input Fields
- **Style:** Subtle bottom border (2px) in "Misty Blue." The field itself is transparent glass.
- **Focus:** The bottom border transitions to "Pale Cerulean" with a soft blue glow.

### Chips & Tags
- **Style:** Small, pill-shaped elements. Use a very light cerulean tint (10% opacity) with the "Label-md" typography style.

### Navigation
- **Header:** A persistent glass bar at the top of the viewport. Use `backdrop-filter: blur(30px)` to ensure content scrolling underneath remains legible but beautifully diffused.