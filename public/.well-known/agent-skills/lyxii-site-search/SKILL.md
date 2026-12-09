---
name: lyxii-site-search
description: Find public English and Chinese technical notes, project information, and the Lyxii character dossier on lyxii.dev.
---

# Find information on lyxii.dev

lyxii.dev is the personal site of Lyxii, who publishes engineering work as Sulytwelve and also goes by Suly.

1. Start with the [public site index](https://lyxii.dev/llms.txt) when you need an overview.
2. For a specific topic, send a GET request to `https://lyxii.dev/.well-known/search` with a URL-encoded `q` parameter. Use one keyword or a short phrase, such as [ROCm](https://lyxii.dev/.well-known/search?q=ROCm) or [嵌入式](https://lyxii.dev/.well-known/search?q=%E5%B5%8C%E5%85%A5%E5%BC%8F). The response is Markdown with up to ten excerpts and links to the original pages.
3. Follow the matching page link for full context. Send `Accept: text/markdown` to receive its Markdown edition.
4. In an MCP client, connect to `https://lyxii.dev/mcp` using Streamable HTTP and call `get_site_info` with empty arguments to read the same public index.

Both APIs are public and read-only. They require no account, token, or registration.
