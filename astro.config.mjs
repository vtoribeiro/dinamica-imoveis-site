import { defineConfig } from 'astro/config';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { format } from 'prettier';

export default defineConfig({
  site: process.env.DINAMICA_SITE_URL || undefined,
  output: 'static',
  trailingSlash: 'never',
  compressHTML: false,
  integrations: [{
    name: 'formatar-html',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        const entries = await readdir(dir, { recursive: true, withFileTypes: true });
        const pages = entries.filter((entry) => entry.isFile() && entry.name.endsWith('.html'));
        await Promise.all(pages.map(async (entry) => {
          const path = join(entry.parentPath, entry.name);
          const html = await readFile(path, 'utf8');
          const formatted = await format(html, {
            parser: 'html',
            tabWidth: 2,
            embeddedLanguageFormatting: 'off',
          });
          await writeFile(path, formatted);
        }));
      },
    },
  }],
});
