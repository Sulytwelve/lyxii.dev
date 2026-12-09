import { SUPPORTED_PROTOCOL_VERSIONS } from '@modelcontextprotocol/sdk/types.js';

export const siteServer = {
  name: 'dev.lyxii/site',
  title: 'lyxii.dev',
  version: '1.0.0',
  description: 'Read the public bilingual site index for Suly / Lyxii.',
};

export function serverCard({ request }: { request: Request }): Response {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, HEAD, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, If-None-Match',
    'Access-Control-Expose-Headers': 'ETag',
    'Cache-Control': 'public, max-age=3600',
    'Content-Type': 'application/mcp-server-card+json',
    'X-Content-Type-Options': 'nosniff',
  };
  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers });
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return new Response(null, { status: 405, headers: { ...headers, Allow: 'GET, HEAD, OPTIONS' } });
  }
  const card = {
    $schema: 'https://static.modelcontextprotocol.io/schemas/v1/server-card.schema.json',
    ...siteServer,
    remotes: [{
      type: 'streamable-http',
      url: 'https://lyxii.dev/mcp',
      supportedProtocolVersions: SUPPORTED_PROTOCOL_VERSIONS.filter(version => version >= '2025-03-26'),
    }],
  };
  return new Response(request.method === 'HEAD' ? null : JSON.stringify(card), { headers });
}
