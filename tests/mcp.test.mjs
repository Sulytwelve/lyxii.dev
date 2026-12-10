import assert from 'node:assert/strict';
import test from 'node:test';
import { onRequest } from '../functions/mcp/index.ts';
import { serverCard } from '../functions/_mcp.ts';

const url = 'https://lyxii.dev/mcp';
const latest = '2025-11-25';
const unadvertised = '2026-07-28';
const advertised = (await serverCard({request: new Request(url)}).json()).remotes[0].supportedProtocolVersions;
const env = { ASSETS: { fetch: async () => new Response('Public index') } };

function post(body, version) {
  const headers = { 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream' };
  if (version) headers['MCP-Protocol-Version'] = version;
  return onRequest({ env, request: new Request(url, { method: 'POST', headers, body: JSON.stringify(body) }) });
}
function initialize(version) {
  return { jsonrpc: '2.0', id: 1, method: 'initialize', params: {
    protocolVersion: version, capabilities: {}, clientInfo: { name: 'compat-test', version: '1' },
  } };
}

test('legacy initialize negotiates an unfamiliar version instead of rejecting the request', async () => {
  assert.ok(advertised.includes(latest));
  for (const headerVersion of [undefined, unadvertised]) {
    const response = await post(initialize(unadvertised), headerVersion);
    assert.equal(response.status, 200);
    assert.equal((await response.json()).result.protocolVersion, latest);
  }
});

test('each advertised HTTP version handshakes and can use the public tool', async () => {
  for (const version of advertised) {
    const init = await post(initialize(version), version);
    assert.equal((await init.json()).result.protocolVersion, version);
    const ack = await post({ jsonrpc: '2.0', method: 'notifications/initialized' }, version);
    assert.equal(ack.status, 202);
    const call = await post({ jsonrpc: '2.0', id: 2, method: 'tools/call',
      params: { name: 'get_site_info', arguments: {} } }, version);
    assert.equal(call.status, 200);
    assert.equal((await call.json()).result.content[0].text, 'Public index');
  }
});

test('an unsupported version on a subsequent request returns a JSON-RPC error', async () => {
  const response = await post({ jsonrpc: '2.0', id: 3, method: 'tools/list', params: {} }, unadvertised);
  assert.equal(response.status, 400);
  const error = await response.json();
  assert.equal(error.jsonrpc, '2.0');
  assert.equal(typeof error.error.code, 'number');
});
