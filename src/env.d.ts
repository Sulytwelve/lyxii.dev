/// <reference path="../.astro/types.d.ts" />

declare module '*lyxii-page-policies.json' {
  const manifest: { lastModified: string; pages: Record<string, string> };
  export default manifest;
}
