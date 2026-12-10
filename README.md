# lyxii.dev

Suly / Lyxii 的个人主页与原创角色档案 / Personal portal and character atelier.

- English: `/`, `/lyxii`, `/notes`
- 简体中文: `/zh/`, `/zh/lyxii`, `/zh/notes`
- Astro static HTML and lightweight vanilla JavaScript. Expanded Spotify players load near the viewport and playback starts with a click.
- `/llms.txt` lists Markdown editions of the public pages, generated from the same HTML on every build.
- lyxii.space: AI-created projects (Vercel); sulyhub.cn: hand-written engineering.

## 开发 / Development

Use Node.js 22.12+ (Node 24 recommended) and pnpm 12.28.0.

```bash
pnpm install --frozen-lockfile
pnpm check
pnpm dev
pnpm build
pnpm verify
pnpm preview
```

Only the named dependencies esbuild and sharp are allowed to run build scripts via `pnpm-workspace.yaml`.

## Cloudflare Pages

| Setting | Value |
|---|---|
| Framework | Astro |
| Build command | `pnpm build` |
| Build output | `dist` |
| Environment | `NODE_VERSION=24`, `PNPM_VERSION=12.28.0` |

The build produces static pages and a top-level `404.html`. A Pages Function serves the matching Markdown file when `Accept: text/markdown` is preferred and sets `Vary: Accept` on the response. Git-based Pages deployments bundle the root `functions/` directory alongside `dist`.

- `GET /.well-known/search?q=keyword` returns up to ten Markdown excerpts from the public English and Chinese pages. The search index is generated at build time.
- `/mcp` uses stateless Streamable HTTP and exposes one read-only tool, `get_site_info`, backed by `/llms.txt`. Discover it through `/.well-known/ai-catalog.json` and `/mcp/server-card`.

## Content / 内容维护

- Shared routes and layout: `src/components/`, `src/layouts/BaseLayout.astro`.
- Shared i18n helpers and bilingual content: `src/data/i18n.ts`, `src/data/site.ts`.
- Add matching note filenames in `src/content/notes/` (English) and `src/content/notesZh/` (中文), using the same frontmatter schema and slug.
- Locale-specific RSS: `/rss.xml`, `/zh/rss.xml`; bilingual sitemap: `/sitemap.xml`.
- Latest image assets: `public/images/lyxii-v2/`. All images are derived from the updated reference sheet. Use a new versioned directory for future artwork replacements because images are cached immutably.

## License / 许可

- **Site code / 站点代码:** [BSD-2-Clause](LICENSE) for original templates, styles, scripts, and Pages Functions.
- **Original written content / 原创正文:** [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) for Lyxii’s original Chinese and English site prose, including the notes and their Markdown mirrors. For attribution, credit Lyxii, link to the original page and license when practical, and indicate changes. 转载或改编请署名梨希 Lyxii，尽可能附上原文及许可链接，并注明改动。
- **Excluded / 不在上述许可范围:** Illustrations, architecture diagrams, Lyxii character artwork and reference sheets, and site marks. Third-party quotations, embeds, media, and dependencies retain their own terms. 插画、架构图、梨希的设定图和立绘、站点标识均不在上述许可范围；第三方引文、嵌入、媒体和依赖沿用原有条款。
