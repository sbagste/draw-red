# Project

A readable, easy-to-navigate TTRPG rules reference.

- Use the existing Vite, React, JavaScript, and CSS setup.
- Prefer simple, accessible, mobile-friendly interfaces.
- Keep components and changes small.
- Do not invent game rules. Use my text or clearly marked placeholders.
- Avoid adding dependencies unless needed; explain why first.
- After changes, run the relevant checks and summarize what changed.

## Architecture

- `src/chore/`: shared site components, such as the header, navigation, and footer.
- `src/pages/`: page components that make up the website's individual pages. Compose them using shared components when appropriate.
- Keep `src/App.jsx` as the main entry point for assembling the site and choosing what to display.
- Keep page-specific components close to their page; move them to `chore/` only if they become shared site components.
- Keep styling simple and close to the components it belongs to. Avoid introducing extra folders or routing libraries until they are needed.