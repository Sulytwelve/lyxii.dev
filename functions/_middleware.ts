import manifest from '../.astro/lyxii-page-policies.json';

const policies: Readonly<Partial<Record<string, string>>> = manifest.pages;
const lastModified = Date.parse(manifest.lastModified);

interface PagesContext {
  request: Request;
  env: { ASSETS: { fetch(request: Request): Promise<Response> } };
  next(): Promise<Response>;
}

function prefersMarkdown(accept: string): boolean {
  const qualities = new Map<string, number>();
  for (const range of accept.toLowerCase().split(',')) {
    const [type, ...parameters] = range.split(';').map(part => part.trim());
    const weight = parameters.find(parameter => /^q\s*=/.test(parameter));
    const quality = weight === undefined ? 1 : Number(weight.split('=', 2)[1]);
    if (quality >= 0 && quality <= 1) qualities.set(type, Math.max(quality, qualities.get(type) ?? 0));
  }
  const markdown = qualities.get('text/markdown') ?? 0;
  const html = qualities.get('text/html') ?? qualities.get('text/*') ?? qualities.get('*/*') ?? 0;
  return markdown > 0 && markdown >= html;
}

async function withDocumentHeaders(response: Response, varyByAccept: boolean, policy?: string, markdown = false, request?: Request): Promise<Response> {
  const headers = new Headers(response.headers);
  headers.delete('Access-Control-Allow-Origin');
  if (varyByAccept) {
    const varies = (headers.get('Vary') ?? '').toLowerCase().split(',').map(field => field.trim());
    if (!varies.includes('accept') && !varies.includes('*')) headers.append('Vary', 'Accept');
  }
  if (response.status === 404) headers.set('Cache-Control', 'no-store');
  else if (varyByAccept) headers.set('Cache-Control', 'public, max-age=0, must-revalidate');
  if (markdown) headers.set('Content-Type', 'text/markdown; charset=utf-8');
  if (policy) {
    headers.set('Content-Security-Policy', policy);
    headers.set('Cross-Origin-Opener-Policy', 'same-origin-allow-popups');
  }
  if (request && policy && (response.status === 304 || (response.status === 200 && headers.get('Content-Type')?.startsWith('text/html')))) {
    const path = new URL(request.url).pathname;
    const markdownPath = path === '/' ? '/markdown/index.md' : path === '/zh/' ? '/markdown/zh/index.md' : undefined;
    if (markdownPath) {
      headers.append('Link', '</llms.txt>; rel="describedby"');
      headers.append('Link', `<${markdownPath}>; rel="alternate"; type="text/markdown"`);
    }
    headers.set('Last-Modified', manifest.lastModified);
    const since = Date.parse(request.headers.get('If-Modified-Since') ?? '');
    if (response.status === 200 && !request.headers.has('If-None-Match') && since >= lastModified && since <= Date.now()) {
      await response.body?.cancel();
      headers.delete('Content-Length');
      headers.delete('Content-Encoding');
      return new Response(null, { status: 304, headers });
    }
  }
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}

export async function onRequest({ request, env, next }: PagesContext): Promise<Response> {
  if (request.method !== 'GET' && request.method !== 'HEAD') return next();

  const url = new URL(request.url);
  const negotiable = !/\.[^/]+$/.test(url.pathname);
  const route = url.pathname.replace(/\/?$/, '/');
  const policy = route === '/404/' ? policies['/404.html'] : policies[route];

  if (negotiable && policy && route !== '/404/' && prefersMarkdown(request.headers.get('Accept') ?? '')) {
    url.pathname = '/markdown' + route + 'index.md';
    url.search = '';
    const asset = await env.ASSETS.fetch(new Request(url, request));
    const type = asset.headers.get('Content-Type') ?? '';
    if (asset.status === 304 || (asset.ok && /^text\/markdown(?:;|$)/i.test(type))) {
      return withDocumentHeaders(asset, true, undefined, true);
    }
    await asset.body?.cancel();
  }

  const response = await next();
  if (response.status === 404) return withDocumentHeaders(response, negotiable, policies['/404.html']);
  if (!negotiable || (!policy && !response.headers.get('Content-Type')?.startsWith('text/html'))) return response;
  return withDocumentHeaders(response, true, policy, false, request);
}
