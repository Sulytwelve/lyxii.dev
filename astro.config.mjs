import { defineConfig } from 'astro/config';
import markdownMirrors from './scripts/markdown-mirrors.mjs';

const site = 'https://lyxii.dev';

export default defineConfig({
  site,
  integrations: [markdownMirrors(site)],
  output: 'static',
  trailingSlash: 'ignore',
  compressHTML: true,
  build: {
    format: 'directory',
  },
});
