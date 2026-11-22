// @ts-check
import { defineConfig } from 'astro/config';

// The site is served from the root of https://typeetfunc.github.io/.
// Override SITE_BASE / SITE_URL to serve it from a sub-path or a custom domain.
const base = process.env.SITE_BASE ?? '/';

export default defineConfig({
  site: process.env.SITE_URL ?? 'https://typeetfunc.github.io',
  base,
  trailingSlash: 'always',
  markdown: {
    shikiConfig: {
      themes: { light: 'vitesse-light', dark: 'vitesse-dark' },
      wrap: false,
    },
  },
});
