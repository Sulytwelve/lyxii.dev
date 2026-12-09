import { createHash } from 'node:crypto';
import { readFile, readdir, writeFile } from 'node:fs/promises';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

export default function contentSecurityPolicy() {
  return {
    name: 'content-security-policy',
    hooks: {
      async 'astro:build:done'({ dir }) {
        const output = fileURLToPath(dir);
        const files = await readdir(output, { recursive: true, withFileTypes: true });
        const pages = {};

        for (const file of files) {
          if (!file.isFile() || !file.name.endsWith('.html')) continue;
          const path = join(file.parentPath, file.name);
          const html = await readFile(path, 'utf8');
          const route = '/' + relative(output, path).split(sep).join('/').replace(/index\.html$/, '');
          const hashes = new Set();
          // HTML normalizes line endings before the browser hashes inline scripts.
          for (const [, attributes, source] of html.replace(/\r\n?/g, '\n').matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
            if (!source || /(?:^|\s)src\s*=/i.test(attributes) || /\bapplication\/ld\+json\b/i.test(attributes)) continue;
            hashes.add("'sha256-" + createHash('sha256').update(source).digest('base64') + "'");
          }
          const frameSource = route === '/' || route === '/zh/' ? 'https://open.spotify.com' : "'none'";
          pages[route] = [
            "default-src 'self'",
            ["script-src 'self' https://static.cloudflareinsights.com", ...[...hashes].sort()].join(' '),
            "style-src 'self'",
            "style-src-attr 'none'",
            "connect-src 'self' https://cloudflareinsights.com",
            'frame-src ' + frameSource,
            "frame-ancestors 'none'",
            "object-src 'none'",
            "base-uri 'none'",
            "form-action 'self'",
          ].join('; ');
        }

        if (!pages['/404.html']) throw new Error('Missing CSP for the custom 404 page');
        const manifest = { lastModified: new Date().toUTCString(), pages };
        await writeFile(new URL('../.astro/lyxii-page-policies.json', import.meta.url), JSON.stringify(manifest, null, 2) + '\n');
      },
    },
  };
}
