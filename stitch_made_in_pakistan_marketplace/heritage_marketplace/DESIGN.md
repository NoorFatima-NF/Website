---
name: Heritage Marketplace
colors:
  surface: '#fcf9f8'
  surface-dim: '#dcd9d9'
  surface-bright: '#fcf9f8'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f6f3f2'
  surface-container: '#f0eded'
  surface-container-high: '#eae7e7'
  surface-container-highest: '#e5e2e1'
  on-surface: '#1c1b1b'
  on-surface-variant: '#3f4940'
  inverse-surface: '#313030'
  inverse-on-surface: '#f3f0ef'
  outline: '#6f7a6f'
  outline-variant: '#bfc9bd'
  surface-tint: '#0f6d39'
  primary: '#004b24'
  on-primary: '#ffffff'
  primary-container: '#006633'
  on-primary-container: '#8ce1a1'
  inverse-primary: '#84d999'
  secondary: '#5e604d'
  on-secondary: '#ffffff'
  secondary-container: '#e1e1c9'
  on-secondary-container: '#636451'
  tertiary: '#553c00'
  on-tertiary: '#ffffff'
  tertiary-container: '#735200'
  on-tertiary-container: '#ffc550'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#9ff6b4'
  primary-fixed-dim: '#84d999'
  on-primary-fixed: '#00210c'
  on-primary-fixed-variant: '#005228'
  secondary-fixed: '#e4e4cc'
  secondary-fixed-dim: '#c8c8b0'
  on-secondary-fixed: '#1b1d0e'
  on-secondary-fixed-variant: '#474836'
  tertiary-fixed: '#ffdea6'
  tertiary-fixed-dim: '#f7bd48'
  on-tertiary-fixed: '#271900'
  on-tertiary-fixed-variant: '#5d4200'
  background: '#fcf9f8'
  on-background: '#1c1b1b'
  surface-variant: '#e5e2e1'
typography:
  display-lg:
    fontFamily: Playfair Display
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.3'
  headline-md-mobile:
    fontFamily: Playfair Display
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  title-sm:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '600'
    lineHeight: '1.5'
    letterSpacing: 0.01em
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '700'
    lineHeight: '1.0'
    letterSpacing: 0.1em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  container-max: 1280px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 40px
  section-gap: 80px
---

## Brand & Style

The brand identity centers on "Modern Heritage"—a bridge between ancient craftsmanship and contemporary luxury. It targets discerning global and local consumers who value authenticity, slow fashion, and artisanal integrity. The UI must evoke a sense of a curated gallery rather than a cluttered bazaar.

The design style is **Minimalist / Editorial**. It prioritizes high-quality product photography by utilizing generous whitespace, structured typography, and a "less is more" approach to decorative elements. The interface should feel expensive, trustworthy, and culturally rooted without being dated.

**Design Principles:**
- **Visual Breathing Room:** Use whitespace to separate stories from products.
- **Authenticity First:** Prominent placement for artisan profiles and origin stories.
- **Refined Precision:** Every border, icon, and alignment should feel intentional and high-end.

## Colors

The palette is rooted in national identity but elevated for a luxury context.

- **Primary (Pakistani Green):** Used for primary actions, brand moments, and success states. It represents the heart of the product.
- **Secondary (Kora Cream):** A sophisticated alternative to pure white for section backgrounds, giving the UI a "paper-like" editorial feel.
- **Tertiary (Artisan Gold):** Reserved for "Certified Handmade" badges, premium seller tiers, and subtle highlights.
- **Neutral (Ink):** A deep charcoal used for text and iconography to ensure high legibility against cream and white backgrounds.

The system supports **Dark Mode**, where the Kora cream shifts to a deep obsidian green-black, and primary green becomes more vibrant to maintain accessibility.

## Typography

The typography strategy employs a "Serif for Soul, Sans for Function" approach.

- **Headlines:** Use Playfair Display for storytelling, collection titles, and large editorial displays. This adds a sense of luxury and tradition.
- **Interface & Utility:** Use Inter for all functional elements, including product names, pricing, navigation, and descriptions. Its neutral character balances the expressive nature of the serif headlines.
- **Captions & Overlines:** Use uppercase labels with generous letter spacing for category tags and artisan locations to create a structured, professional look.

## Layout & Spacing

This design system uses a **Fixed Grid** model for desktop to maintain editorial control, and a **Fluid Grid** for mobile.

- **Desktop:** 12-column grid with a 1280px max-width. Large 80px vertical gaps between sections to prevent the "catalog" feel and maintain a premium pace.
- **Mobile:** 4-column grid with 16px side margins. 
- **Spacing Logic:** All spacing is based on an 8px multiplier. Use larger padding (e.g., 64px, 80px) for container headers to emphasize the gallery aesthetic.
- **Reflow:** On mobile, product grids transition from 3-4 columns to 2 columns to keep imagery large and tactile.

## Elevation & Depth

To maintain a clean, modern aesthetic, depth is created primarily through **Tonal Layers** and extremely **Ambient Shadows**.

- **Surfaces:** Use the "Kora" secondary color to define container regions against a white background. This creates depth without requiring heavy lines.
- **Shadows:** Only used on floating elements like "Add to Cart" sticky bars or dropdown menus. Shadows should be long, soft, and tinted with a hint of the primary green (#006633) at 4-8% opacity to feel natural.
- **Borders:** Use very light, 1px borders in a muted version of the neutral color for input fields and product cards to provide structure without visual noise.

## Shapes

The shape language is **Rounded**, striking a balance between modern friendliness and professional structure.

- **Buttons & Cards:** Use a standard 8px (0.5rem) radius.
- **Badges:** Use a pill-shaped (full-round) radius for "Made in Pakistan" and "New Arrival" tags to distinguish them from functional buttons.
- **Input Fields:** Match the 8px button radius for consistency.
- **Icons:** Use a 2px stroke weight with slightly rounded terminals to match the typography.

## Components

- **Buttons:** 
  - *Primary:* Solid Pakistani Green with white text. 8px radius. 
  - *Secondary:* Outlined Green or Solid Kora Cream.
  - *WhatsApp Integration:* A specialized floating action button (FAB) in the brand's green with the WhatsApp icon for direct artisan communication.
- **Artisan Badges:** High-contrast gold or copper circular badges with a "Certified" seal icon.
- **Product Cards:** Minimalist design. Image takes 80% of the card height. Text is left-aligned. Pricing in Inter Bold. No heavy borders; use a soft 1px "Kora-dark" stroke.
- **Input Fields:** Subtle cream background with a 1px bottom border that turns Primary Green on focus.
- **Lists/Navigation:** Clean, high-contrast text. Use Playfair Display for top-level menu categories and Inter for sub-items.
- **Trust Elements:** A dedicated component for "Source Province" (e.g., "Handcrafted in Multan") using the `label-caps` typography style.