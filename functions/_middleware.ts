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

function negotiated(response: Response, contentType?: string): Response {
  const headers = new Headers(response.headers);
  const varies = (headers.get('Vary') ?? '').toLowerCase().split(',').map(field => field.trim());
  if (!varies.includes('accept') && !varies.includes('*')) headers.append('Vary', 'Accept');
  if (contentType) headers.set('Content-Type', contentType);
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}

export async function onRequest({ request, env, next }: PagesContext): Promise<Response> {
  const url = new URL(request.url);
  if ((request.method !== 'GET' && request.method !== 'HEAD') || /\.[^/]+$/.test(url.pathname)) return next();

  if (prefersMarkdown(request.headers.get('Accept') ?? '')) {
    const route = url.pathname.endsWith('/') ? url.pathname : url.pathname + '/';
    url.pathname = '/markdown' + route + 'index.md';
    url.search = '';
    const asset = await env.ASSETS.fetch(new Request(url, request));
    const type = asset.headers.get('Content-Type') ?? '';
    if (asset.status === 304 || (asset.ok && /^text\/markdown(?:;|$)/i.test(type))) {
      return negotiated(asset, 'text/markdown; charset=utf-8');
    }
    await asset.body?.cancel();
  }

  return negotiated(await next());
}
