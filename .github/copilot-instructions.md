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
- `src/pages/`: page components that make up the website's individual pages. Give each page a named folder containing its JSX and CSS files.
- Keep `src/App.jsx` as the main entry point for assembling the site and defining routes.
- Keep page-specific components close to their page; move them to `chore/` only if they become shared site components.
- Keep styling simple and close to the components it belongs to. Avoid introducing extra folders unless needed.

## Routing

- Use React Router's hash-based routing so routes work on GitHub Pages without a server fallback.
- Avoid replacing the router unless needed.