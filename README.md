# Adarsh Srivastav’s portfolio

The [live portfolio](https://sdeadarsh.github.io/Portfolio.io/) is built with Vue, TypeScript, Vite, and Three.js.

## Develop locally

```sh
cd new_portfolio/david-intro
npm ci
npm run dev
```

Open [the local preview](http://127.0.0.1:3000/). Edit `src/` for application code and `public/` for static files. The planning material and early prototype are in `new_portfolio/planning/`.

## Publish

Run `npm run build` in `new_portfolio/david-intro`. GitHub Pages currently serves the repository root from `main`. Copy the generated files from `dist/` to their matching paths at the root, keeping `.nojekyll`. Commit the source and updated release files together. Remove superseded hashed bundles after checking that the current entry point and bundles no longer reference them.
