import { defineConfig } from 'astro/config';
import contentSecurityPolicy from './scripts/content-security-policy.mjs';
import markdownMirrors from './scripts/markdown-mirrors.mjs';

const site = 'https://lyxii.dev';

export default defineConfig({
  site,
  integrations: [markdownMirrors(site), contentSecurityPolicy()],
  output: 'static',
  trailingSlash: 'ignore',
  compressHTML: true,
  markdown: {
    syntaxHighlight: 'prism',
  },
  build: {
    format: 'directory',
    inlineStylesheets: 'never',
  },
});
