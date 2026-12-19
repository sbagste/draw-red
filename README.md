# draw-red

A website featuring a Draw Steel rework for a Dragon Age setup.

The `/` and `/welcome` routes display the Welcome page. The `/ancestries` and `/perks`
routes display the Markdown rules in their respective page folders. React Router uses hash-based URLs
(for example, `/draw-red/#/`) so routes work on GitHub Pages.

## GitHub Pages

The site will be available at [https://sbagste.github.io/draw-red/](https://sbagste.github.io/draw-red/).
The GitHub Actions workflow builds and deploys the site whenever changes are pushed
to the `main` branch, or when the workflow is run manually.

To enable deployment for this repository, open **Settings → Pages** and set the
build and deployment source to **GitHub Actions**. The workflow is defined in
`.github/workflows/pages.yml`.

To build the site locally, run:

```sh
npm ci
npm run build
```

The production files are generated in `dist/`.
