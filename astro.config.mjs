// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // Pages are written as named: en/index.astro → en/index.html, en/404.astro → en/404.html. Cloudflare Pages serves
  // the nearest 404.html, so the English one has to be a file, not en/404/index.html.
  build: { format: 'preserve' },
});
