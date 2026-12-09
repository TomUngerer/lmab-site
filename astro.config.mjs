// @ts-check
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import { PurgeCSS } from 'purgecss';

/** Every file under `dir`, recursively. */
async function walk(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(path)));
    else out.push(path);
  }
  return out;
}

/**
 * src/styles/global.css is the app's own stylesheet, copied in as it is so the site stays in step with the app. The
 * site uses a small part of it, so after the build each CSS file keeps only the rules the built pages (and their
 * scripts) can match. The copy in src/ stays whole; only dist/ is trimmed. Variables, keyframes and @font-face are kept.
 */
function trimAppCss() {
  return {
    name: 'trim-app-css',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        const files = await walk(root);
        const content = files.filter((f) => /\.(html|js)$/.test(f));
        for (const css of files.filter((f) => f.endsWith('.css'))) {
          const before = (await readFile(css, 'utf8')).length;
          const [result] = await new PurgeCSS().purge({
            content,
            css: [css],
            // The script toggles [hidden]; the page sets these attributes on <html>.
            safelist: { standard: [/^hidden$/], greedy: [/data-theme/, /data-material/] },
          });
          await writeFile(css, result.css);
          logger.info(`${css.slice(root.length)}: ${Math.round(before / 1024)} KB → ${Math.round(result.css.length / 1024)} KB`);
        }
      },
    },
  };
}

// https://astro.build/config
export default defineConfig({
  // Pages are written as named: en/index.astro → en/index.html, en/404.astro → en/404.html. Cloudflare Pages serves
  // the nearest 404.html, so the English one has to be a file, not en/404/index.html.
  build: { format: 'preserve' },
  integrations: [trimAppCss()],
});
