---
applyTo: "**/*.jsx"
---

# JSX and React

- Prefer arrow functions for components, event handlers, and other functions.
- Keep components short and focused on one responsibility. Extract a subcomponent when it makes the code easier to understand.
- Place shared site components in `src/chore/`, each in its own named folder with its JSX and CSS files.
- Place each page in its own named folder under `src/pages/`, with page-specific components nearby.
- Use the shared `Layout` component to wrap page content in `main` between the header and footer.
- Define page routes in `src/App.jsx` using the existing hash router, and use React Router links for internal navigation.
- Avoid `if` statements in component bodies. Use simple conditional rendering, or extract complex branches into separate components. Define subcomponents outside their parent component.
- Follow the Rules of Hooks: call hooks at the top level, before any conditional returns.
- Use semantic HTML and accessible labels. Give list items stable keys.
- Keep state as local as practical and avoid storing values that can be derived from existing props or state.
