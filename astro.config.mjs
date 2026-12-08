import { defineConfig } from 'astro/config';

export default defineConfig({
  site: process.env.DINAMICA_SITE_URL || undefined,
  output: 'static',
  trailingSlash: 'never',
});
