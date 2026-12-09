import pages from '../../.astro/lyxii-search-index.json';

function escapeMarkdown(text: string): string {
  return text.replace(/[\\`*_{}\[\]<>#!|~]/g, '\\$&');
}

export function onRequest({ request }: { request: Request }): Response {
  const headers = {
    'Content-Type': 'text/markdown; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Expose-Headers': 'Accept-Query',
    'Accept-Query': 'q',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
  };
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return new Response(null, { status: 405, headers: { ...headers, Allow: 'GET, HEAD' } });
  }

  const query = new URL(request.url).searchParams.get('q')?.trim();
  if (!query || query.length > 120) {
    return new Response(request.method === 'HEAD' ? null : 'Supply a keyword in `q` (1–120 characters).\n', {
      status: 400,
      headers,
    });
  }
  if (request.method === 'HEAD') return new Response(null, { headers });

  const needle = query.toLowerCase();
  const results = pages.map(page => ({
    ...page,
    titleMatch: page.title.toLowerCase().includes(needle),
    position: page.content.toLowerCase().indexOf(needle),
  })).filter(page => page.titleMatch || page.position >= 0)
    .sort((a, b) => Number(b.titleMatch) - Number(a.titleMatch)
      || Number(b.kind === 'note') - Number(a.kind === 'note'))
    .slice(0, 10)
    .map(page => {
      const start = Math.max(0, page.position - 70);
      const excerpt = page.content.slice(start, start + 220).trim();
      return `- [${escapeMarkdown(page.title)}](<${page.url}>)\n  > ${start ? '…' : ''}${escapeMarkdown(excerpt)}${start + 220 < page.content.length ? '…' : ''}`;
    });

  return new Response('# lyxii.dev search\n\n' + (results.join('\n\n') || 'No matching pages.') + '\n', { headers });
}
