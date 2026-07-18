// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // GitHub Pages project site for the repo Qadri54/Portofolio.
  // `site` is the origin only; `base` is the repo path. Both are needed —
  // canonical URLs and og:url come from `site`, while every emitted asset path
  // is prefixed with `base`. Getting `base` wrong 404s every asset.
  site: 'https://qadri54.github.io',
  base: '/Portofolio',
  trailingSlash: 'never',

  image: {
    layout: 'constrained',
    // Defaults to false. Without it a global `layout` emits markup with no
    // matching styles and images do not scale.
    responsiveStyles: true,
    // Certificates are documents — never crop them.
    objectFit: 'contain',
  },

  // Fontsource woff2 is downloaded at build time and served from our own
  // origin, so the page makes zero external font requests. `optimizedFallbacks`
  // adds capsize-derived metric overrides, which is what keeps CLS at 0 while
  // the webfont swaps in.
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: 'Geist',
      cssVariable: '--font-geist',
      weights: ['100 900'], // single variable axis, not a discrete list
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['ui-sans-serif', 'system-ui', 'sans-serif'],
      optimizedFallbacks: true,
      display: 'swap',
    },
    {
      provider: fontProviders.fontsource(),
      name: 'Geist Mono',
      cssVariable: '--font-geist-mono',
      weights: ['100 900'],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['ui-monospace', 'SFMono-Regular', 'monospace'],
      optimizedFallbacks: true,
      display: 'swap',
    },
  ],

  vite: { plugins: [tailwindcss()] },
});
