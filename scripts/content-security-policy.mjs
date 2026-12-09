import { createHash } from 'node:crypto';
import { readFile, readdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

export default function contentSecurityPolicy() {
  return {
    name: 'content-security-policy',
    hooks: {
      async 'astro:build:done'({ dir }) {
        const output = fileURLToPath(dir);
        const files = await readdir(output, { recursive: true, withFileTypes: true });
        const hashes = new Set();

        for (const file of files) {
          if (!file.isFile() || !file.name.endsWith('.html')) continue;
          const html = await readFile(join(file.parentPath, file.name), 'utf8');
          // HTML normalizes line endings before the browser hashes inline scripts.
          for (const [, attributes, source] of html.replace(/\r\n?/g, '\n').matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
            if (!source || /(?:^|\s)src\s*=/i.test(attributes) || /\bapplication\/ld\+json\b/i.test(attributes)) continue;
            hashes.add("'sha256-" + createHash('sha256').update(source).digest('base64') + "'");
          }
        }

        const filename = join(output, '_headers');
        const headers = await readFile(filename, 'utf8');
        const placeholder = '{{SCRIPT_HASHES}}';
        if (!headers.includes(placeholder)) throw new Error('Missing CSP hash placeholder in _headers');
        await writeFile(filename, headers.replace(placeholder, [...hashes].sort().join(' ')));
      },
    },
  };
}
