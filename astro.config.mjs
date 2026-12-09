import { defineConfig } from 'astro/config';
import contentSecurityPolicy from './scripts/content-security-policy.mjs';
import markdownMirrors from './scripts/markdown-mirrors.mjs';
import imageAliases from './scripts/image-aliases.mjs';
import agentDiscovery from './scripts/agent-discovery.mjs';

const site = 'https://lyxii.dev';

export default defineConfig({
  site,
  integrations: [markdownMirrors(site), contentSecurityPolicy(), imageAliases(), agentDiscovery(site)],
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
  vite: {
    build: {
      assetsInlineLimit: (file) => /[\\/]assets[\\/]site[\\/]/.test(file) ? false : undefined,
    },
  },
});
