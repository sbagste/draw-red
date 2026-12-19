# Draw Red

A personal website featuring a Draw Steel rework for a Dragon Age setting.
The website was built using GitHub Copilot.

[Visit Draw Red](https://sbagste.github.io/draw-red/)

## Contributions

This is a personal project and I do not accept contributions.

## Local development

Install dependencies and start the development server:

```sh
npm ci
npm run dev
```

To build the site:

```sh
npm run build
```

The production files are generated in `dist/`.
GitHub Actions deploys the site to GitHub Pages when changes are pushed to `main`
or when the workflow is run manually. The site uses hash-based routing for GitHub Pages.
