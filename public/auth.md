# auth.md

You are an agent. This service supports **no-auth read-only access**: there is no
agentic registration, no claim ceremony, no assertion exchange, and no access_token.

## Step 1 — Discover
Not applicable. lyxii.dev never returns 401 and publishes no
`WWW-Authenticate` / PRM header. No protected resource metadata exists.

## Step 2 — Pick a method
Not applicable. There is no auth service and no method to pick; every endpoint is public.

## Step 3 — Register
Not applicable. No accounts, no credentials, no register endpoint.

## Step 4 — Claim ceremony
Not applicable. No claims are issued or verified.

## Step 5 — Exchange the assertion
Not applicable. There is no assertion to exchange.

## Step 6 — Use the access_token
Not applicable. No access_token is required. Call any endpoint directly without auth headers:
- MCP server: https://lyxii.dev/mcp (tool: get_site_info)
- Site search: https://lyxii.dev/.well-known/search?q={query}

## Errors
No auth errors exist — there is no auth layer. Ordinary 404s apply to unknown paths only.

## Revocation
Not applicable. Nothing was ever issued.
