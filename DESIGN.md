# Design System Document: The Lake Villa Editorial

## 1. Overview & Creative North Star

**Creative North Star: "The Modern Homestead"**
This design system moves away from the aggressive, high-contrast "sales" aesthetic typical of real estate. Instead, it adopts a high-end editorial approach that mirrors the experience of leafing through a premium architectural magazine. We prioritize atmosphere over information density, using expansive white space, intentional asymmetry, and layered depth to build an environment of calm authority.

To break the "template" look, designers should avoid rigid, centered layouts. Use the 8.5rem (24) spacing token to create dramatic offsets. Overlap high-resolution property imagery with text containers to create a sense of physical layering, moving the UI from a flat screen to a tactile, curated experience.

---

## 2. Colors & Surface Philosophy

The palette is anchored in organic warmth, utilizing a "Forest Green" primary to evoke the Lake Villa landscape, supported by sophisticated creams and greys.

*   **Primary (`#003629`):** Reserved for moments of high intent—key CTAs and authoritative headers.
*   **Surface & Neutrals:** The foundation is `surface` (`#fafaf5`), a warm cream that feels more "home" than "office."
*   **The "No-Line" Rule:** Explicitly prohibit the use of 1px solid borders for sectioning. Structural boundaries must be defined solely through tonal shifts. A section might transition from `surface` to `surface-container-low` to signal a change in content without a single line breaking the visual flow.
*   **Surface Hierarchy & Nesting:** Use the tiers to create a "paper-on-stone" effect. Place a `surface-container-lowest` card (pure white) on top of a `surface-container` background to create a soft, natural lift.
*   **The "Glass & Gradient" Rule:** For floating navigation or image overlays, use Glassmorphism. Apply `surface` at 80% opacity with a 16px backdrop blur. This allows the lush greens of property photography to bleed through the UI, softening the edges of the digital experience.
*   **Signature Textures:** Use a subtle linear gradient for hero backgrounds transitioning from `primary` (`#003629`) to `primary-container` (`#1b4d3e`) to provide a "velvet" depth that flat color cannot replicate.

---

## 3. Typography: The Editorial Voice

We utilize a pairing of **Manrope** for high-impact display and **Inter** for functional clarity.

*   **Display & Headlines (Manrope):** These are your "hooks." Use `display-lg` (3.5rem) with tight letter-spacing (-0.02em) for hero statements. The geometric nature of Manrope feels modern yet established.
*   **Body & Labels (Inter):** Inter handles the heavy lifting of property descriptions and data. Its high x-height ensures readability even at `body-sm` (0.75rem).
*   **Hierarchy as Identity:** To convey Joe Prindle's professional reliability, maintain a strict 2:1 ratio between headline and body sizes. Large headlines provide the "curated" feel, while generous line-height (1.6) in body text ensures an approachable, easy-to-read experience.

---

## 4. Elevation & Depth: Tonal Layering

Traditional drop shadows are often too "heavy" for a premium brand. We replace them with **Tonal Layering**.

*   **The Layering Principle:** Depth is achieved by stacking. A "featured property" card should not have a shadow; it should be `surface-container-lowest` sitting on a `surface-container-high` background. This creates a "soft lift" that feels architectural.
*   **Ambient Shadows:** If a floating element (like a lead-gen popover) is required, use a shadow with a 40px blur at 4% opacity, tinted with `on-surface` (`#1a1c19`). It should feel like a soft glow, not a dark edge.
*   **The "Ghost Border":** If a boundary is required for accessibility in input fields, use `outline-variant` at 20% opacity. Never use 100% opaque borders.
*   **Glassmorphism Depth:** When using glass layers, the `on-surface-variant` text should be used to ensure high-end legibility against the blurred background.

---

## 5. Components

### Buttons
*   **Primary:** `primary` background with `on-primary` text. Use `xl` (0.75rem) roundedness. Padding should be 1.2rem (3.5) vertical and 2rem (6) horizontal to feel substantial.
*   **Secondary:** `secondary-container` background. No border. This is for low-priority actions like "View More Details."

### Input Fields
*   **Style:** Minimalist. Use `surface-container-low` as the fill. The label should use `label-md` and sit 0.5rem above the field.
*   **States:** On focus, transition the background to `surface-container-high` and apply a "Ghost Border" of the `primary` color at 30% opacity.

### Cards & Property Lists
*   **Rule:** Forbid divider lines.
*   **Layout:** Use the Spacing Scale `8` (2.75rem) to separate property details. Use `surface-container-lowest` for the card body. Images should always have a subtle `xl` corner radius to match the button styling.

### Signature Component: The "Lead-Sticker"
A floating, glassmorphic contact chip that follows the user. It uses `surface` at 70% opacity, a 12px blur, and contains Joe’s headshot and a `primary` action button. It sits at the bottom-right, offset by `6` (2rem) from the screen edge.

---

## 6. Do's and Don'ts

### Do:
*   **Do** use asymmetrical image grids. A large image paired with a smaller, offset image creates an editorial, high-end look.
*   **Do** lean into the `primary-fixed` (`#baeed9`) for subtle highlight backgrounds behind text to draw the eye without the "vibrancy" of a standard alert.
*   **Do** use `20` (7rem) or `24` (8.5rem) spacing between major sections to let the design breathe.

### Don't:
*   **Don't** use pure black (`#000000`). Always use `on-surface` (`#1a1c19`) for text to maintain the "warm neutral" feel.
*   **Don't** use standard "Drop Shadows" from a UI kit. Only use the Tonal Layering or Ambient Shadow methods described in Section 4.
*   **Don't** crowd the interface. If you feel the need to add a divider line, add more white space instead. 
*   **Don't** use center-aligned body text for property descriptions. Keep it left-aligned for a professional, editorial feel.