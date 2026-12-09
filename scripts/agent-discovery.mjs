import { createHash } from 'node:crypto';
import { copyFile, readFile, writeFile } from 'node:fs/promises';

export default function agentDiscovery(siteUrl) {
  return {
    name: 'agent-discovery',
    hooks: {
      async 'astro:build:done'({ dir }) {
        const discovery = new URL('.well-known/', dir);
        await copyFile(new URL('ai-catalog.json', discovery), new URL('ard.json', discovery));

        const path = 'agent-skills/lyxii-site-search/SKILL.md';
        const bytes = await readFile(new URL(path, discovery));
        const index = {
          $schema: 'https://schemas.agentskills.io/discovery/0.2.0/schema.json',
          skills: [{
            name: 'lyxii-site-search',
            type: 'skill-md',
            description: 'Search public pages and technical notes on lyxii.dev.',
            url: new URL('/.well-known/' + path, siteUrl).href,
            digest: 'sha256:' + createHash('sha256').update(bytes).digest('hex'),
          }],
        };
        await writeFile(new URL('agent-skills/index.json', discovery), JSON.stringify(index, null, 2) + '\n');
      },
    },
  };
}
