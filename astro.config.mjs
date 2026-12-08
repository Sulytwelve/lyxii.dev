import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://lyxii.dev',
  output: 'static',
  trailingSlash: 'ignore',
  compressHTML: true,
  build: {
    format: 'directory',
  },
});
