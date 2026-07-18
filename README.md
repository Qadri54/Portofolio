# Portfolio — Alifa Qadri

Personal developer portfolio. Static, dark-only, built on Vercel Geist visual
principles. Ships **0 KB of JavaScript**.

Live: <https://qadri54.github.io/Portofolio>

## Stack

| | |
|---|---|
| Framework | Astro 7 (static output) |
| Styling | Tailwind CSS 4 (CSS-first `@theme`, no `tailwind.config.js`) |
| Fonts | Geist + Geist Mono, self-hosted via Astro's Fonts API |
| Images | `astro:assets` → WebP |
| Hosting | GitHub Pages via GitHub Actions |

## Commands

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # astro check && astro build
npm run preview  # serve dist/
```

## Editing content

Every string on the page lives in `src/data/profile.ts`. Components hold no
literal copy, so text changes never require touching markup. The file is typed,
and `npm run build` runs `astro check` first — a malformed entry fails the build
rather than rendering wrong.

## Assets

`npm run prep:assets` regenerates images from source documents kept **outside
this repo**, in the parent directory. It:

- rotates the two certificate scans −90° (they carry no EXIF orientation, so the
  rotation is baked into the pixels and cannot be fixed at build time)
- crops the portrait to 4:5
- renders the Pertamina letter from PDF and **covers its identity block with an
  opaque bar** before writing it into `src/`

Outputs are committed, so a clone builds without the source documents. The PDF
step needs poppler's `pdftoppm` on PATH; it warns and skips if poppler is absent.

**Do not commit the source documents.** `Pertamina_Cv.pdf` contains a national ID
number, date of birth, and home address. `.gitignore` blocks them at the repo
root as a second layer, but the real guarantee is that they live outside this
directory.

## Deployment notes

Two settings in `astro.config.mjs` must stay in sync with the repo name:

```js
site: 'https://qadri54.github.io',
base: '/Portofolio',
```

`public/.nojekyll` is required. GitHub Pages runs Jekyll when deploying from a
branch, and Jekyll ignores anything starting with `_` — which would drop the
entire `_astro/` directory holding the CSS, fonts, and images.
