import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { dirname, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import TurndownService from 'turndown';

export default function markdownMirrors(siteUrl) {
  return {
    name: 'markdown-mirrors',
    hooks: {
      async 'astro:build:done'({ dir }) {
        const output = fileURLToPath(dir);
        const entries = await readdir(output, { recursive: true, withFileTypes: true });
        const pages = entries
          .filter(entry => entry.isFile() && entry.name === 'index.html')
          .map(entry => relative(output, join(entry.parentPath, entry.name)).split(sep).join('/'))
          .sort();
        const links = { en: [], zh: [] };
        const searchIndex = [];
        const searchConverter = new TurndownService();
        searchConverter.addRule('searchControls', {
          filter: node => ['BUTTON', 'IFRAME', 'SCRIPT', 'STYLE', 'NOSCRIPT'].includes(node.nodeName)
            || (node.getAttribute?.('class') ?? '').split(/\s+/).some(name => name === 'panel-bar' || name === 'notes-filter'),
          replacement: () => ' ',
        });
        searchConverter.addRule('searchLinkText', {
          filter: 'a',
          replacement: content => content,
        });

        for (const page of pages) {
          const html = await readFile(join(output, page), 'utf8');
          const main = html.match(/<main(?:\s[^>]*)?>([\s\S]*?)<\/main>/i)?.[1];
          if (!main) throw new Error('Missing main content for Markdown mirror: ' + page);

          const route = '/' + page.slice(0, -'index.html'.length);
          const original = new URL(route, siteUrl);
          const markdown = '/markdown' + route + 'index.md';
          const converter = new TurndownService({ headingStyle: 'atx', codeBlockStyle: 'fenced' });
          converter.remove(['script', 'style', 'iframe', 'noscript']);
          converter.addRule('canonicalLinks', {
            filter: node => node.nodeName === 'A' && node.hasAttribute('href'),
            replacement: (content, node) => content ? '[' + content + '](<' + new URL(node.getAttribute('href'), original).href + '>)' : '',
          });
          converter.addRule('profileTable', {
            filter: node => node.nodeName === 'TABLE' && Boolean(node.querySelector('th[scope="row"]')),
            replacement: (_content, table) => {
              const rows = Array.from(table.querySelectorAll('tr'), row =>
                '- ' + Array.from(row.children, cell => converter.turndown(cell.innerHTML)).join(' — '));
              return '\n\n' + rows.join('\n') + '\n\n';
            },
          });

          const title = converter.turndown(html.match(/<title>([^<]+)<\/title>/i)?.[1] ?? route);
          const destination = join(output, markdown.slice(1));
          await mkdir(dirname(destination), { recursive: true });
          const content = converter.turndown(main);
          const licenseNotice = route.startsWith('/zh/')
            ? '梨希 Lyxii 的原创正文采用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)；不包括图片、架构图、站点标识及第三方内容。'
            : 'Original prose by Lyxii is licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Images, diagrams, site marks, and third-party material are excluded.';
          await writeFile(destination, 'Source: <' + original.href + '>\n\n' + licenseNotice + '\n\n' + content + '\n');
          searchIndex.push({
            title,
            url: original.href,
            kind: /^\/(?:zh\/)?notes\/[^/]+\/$/.test(route) ? 'note' : 'page',
            content: searchConverter.turndown(main).replace(/\s+/g, ' ').trim(),
          });
          links[route.startsWith('/zh/') ? 'zh' : 'en'].push('- [' + title + '](' + new URL(markdown, siteUrl).href + ')');
        }

        await writeFile(join(output, 'llms.txt'), [
          '# lyxii.dev',
          '',
          '> Lyxii’s bilingual personal site (developer handle: Sulytwelve; alias: Suly), with project notes and the Lyxii character dossier.',
          '',
          '## English',
          ...links.en,
          '',
          '## 简体中文',
          ...links.zh,
          '',
        ].join('\n'));
        const searchIndexUrl = new URL('../.astro/lyxii-search-index.json', import.meta.url);
        await mkdir(dirname(fileURLToPath(searchIndexUrl)), { recursive: true });
        await writeFile(searchIndexUrl, JSON.stringify(searchIndex));
      },
    },
  };
}
