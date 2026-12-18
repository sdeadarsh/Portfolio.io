# Adarsh Srivastav · 3D portfolio

Adapted from David Heckhoff’s Portfolio (2025) with permission. The original workstation, animation clips, Three.js rig, GSAP timelines, and hologram rendering are credited to [David Heckhoff](https://david-hckh.com). See the [original repository](https://github.com/davidhckh/portfolio-2025) and the included [license](license.md).

Run from this directory with Node.js and npm:

```sh
npm ci
npm run dev
```

Vite serves the 3D portfolio on port 3000. Run `npm run build` to generate the deployable `dist` directory. Serve that directory over HTTP.

For GitHub Pages, set the repository’s Pages source to **GitHub Actions**, then manually run **Deploy portfolio to GitHub Pages**. It publishes only the files produced in `dist`.

The typing sound uses a short excerpt of [Keyboard Typing SFX by SoundReality](https://pixabay.com/sound-effects/film-special-effects-keyboard-typing-sfx-525007/), listed under the Pixabay Content License.

# Portfolio (2025)

Personal portfolio site: project case studies, lightweight 3D and shader demos, bilingual copy (English and German).

Built with **Vue 3**, **TypeScript**, and **Vite**. Motion via **GSAP** and **Lenis**, 3D via **three.js**, audio via **Howler**. GLSL is compiled through **vite-plugin-glsl**.

## Scripts

| Command        | Description                          |
| -------------- | ------------------------------------ |
| `npm run dev`   | Dev server on port **3000** (`strictPort`) |
| `npm run build` | `vue-tsc` then production bundle to `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run typecheck` | Typecheck only (`vue-tsc -b`) |

## Content

- **Projects**: `src/content/projects/{en,de}/<slug>.ts` — copy, tags, media, links. Slugs must align with `projectIds` in `src/content/projects/index.ts`.
- **Previews / listing**: `src/content/projects/previews/`.
- **Tags**: variants and labels live in `src/components/tagVariants.ts` (used by `Tag.vue` and content types).

## Stack (high level)

- Vue 3 (`<script setup>`), SCSS with shared mixins (`src/assets/styles/`)
- i18n helpers under `src/i18n/`
- WebGL / GLSL under `src/three/` where applicable

## Credits & Attribution

This project was created and designed by David Heckhoff.

If you use this project or substantial parts of its source code as a base for your own portfolio or work, attribution must be preserved.

Please keep:

- existing credit comments in the source code
- this attribution section in the README
- a visible reference to the original project/repository in derivative works

Original portfolio:
-> https://david-hckh.com

Commercial reuse or redistribution of substantial portions of this project without permission is prohibited.
