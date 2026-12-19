---
applyTo: "**/*.css"
---

# CSS

- Use the existing CSS setup and keep styles close to the components they belong to.
- Keep global structure, resets, and shared layout values in `src/index.css`; use CSS custom properties for values shared across components.
- Keep component-specific styles in the component's folder, including its responsive rules.
- Keep page-specific styles in the page's named folder under `src/pages/`.
- Prefer clear class names and simple selectors; avoid unnecessary nesting and `!important`.
- Reuse existing CSS custom properties for shared colors, typography, and other design values where appropriate.
- Build responsive layouts that work on both small and large screens without horizontal overflow.
- Preserve readable contrast and visible keyboard focus states. Respect reduced-motion preferences when adding animations.
