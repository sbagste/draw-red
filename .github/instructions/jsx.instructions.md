---
applyTo: "**/*.jsx"
---

# JSX and React

- Prefer arrow functions for components, event handlers, and other functions.
- Keep components short and focused on one responsibility. Extract a subcomponent when it makes the code easier to understand.
- Avoid `if` statements in component bodies. Use simple conditional rendering, or extract complex branches into separate components. Define subcomponents outside their parent component.
- Follow the Rules of Hooks: call hooks at the top level, before any conditional returns.
- Use semantic HTML and accessible labels. Give list items stable keys.
- Keep state as local as practical and avoid storing values that can be derived from existing props or state.
