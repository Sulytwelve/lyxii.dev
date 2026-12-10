import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { WebStandardStreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js';
import { siteServer } from '../_mcp.ts';

interface Context {
  request: Request;
  env: { ASSETS: { fetch(request: Request): Promise<Response> } };
}

export async function onRequest({ request, env }: Context): Promise<Response> {
  const url = new URL(request.url);
  const origin = request.headers.get('Origin');
  if (origin !== null && origin !== url.origin) {
    return new Response(null, { status: 403, headers: { 'Cache-Control': 'no-store' } });
  }
  if (request.method !== 'POST') {
    return new Response(null, { status: 405, headers: { Allow: 'POST', 'Cache-Control': 'no-store' } });
  }

  const server = new McpServer(siteServer);
  server.registerTool('get_site_info', {
    description: 'Read the lyxii.dev bilingual site index (llms.txt) and find public notes, the character dossier, and Markdown editions.',
    annotations: { readOnlyHint: true, openWorldHint: false },
  }, async () => {
    const index = await env.ASSETS.fetch(new Request(new URL('/llms.txt', url)));
    if (!index.ok) {
      await index.body?.cancel();
      return { isError: true, content: [{ type: 'text', text: 'The site index is temporarily unavailable.' }] };
    }
    return { content: [{ type: 'text', text: await index.text() }] };
  });

  const transport = new WebStandardStreamableHTTPServerTransport({ enableJsonResponse: true });
  await server.connect(transport);
  try {
    const response = await transport.handleRequest(request);
    const headers = new Headers(response.headers);
    headers.set('Cache-Control', 'no-store');
    headers.set('X-Content-Type-Options', 'nosniff');
    return new Response(response.body, { status: response.status, headers });
  } finally {
    await server.close();
  }
}
