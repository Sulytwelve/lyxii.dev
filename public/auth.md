# auth.md

You are an agent. This service supports **no-auth read-only access**:
there is no registration, no token exchange, and no revocation.

## Step 1 — Discover
Not applicable. lyxii.dev never returns 401 and publishes no
`WWW-Authenticate` / PRM header. No protected resource metadata exists.

## Step 2 — Register
Not applicable. No accounts, no credentials, no register endpoint.

## Step 3 — Call the API
All endpoints accept unauthenticated requests:
- MCP server: https://lyxii.dev/mcp (tool: get_site_info)
- Site search: https://lyxii.dev/.well-known/search?q={query}

## Step 4 — Revocation
Not applicable. Nothing was ever issued.
