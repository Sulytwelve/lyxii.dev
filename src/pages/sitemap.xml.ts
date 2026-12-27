import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE, siteData } from '@/data/site';
import { localPath, locales } from '@/data/i18n';

const languageTags = { en: 'en', zh: 'zh-CN' };

export const GET: APIRoute = async () => {
  const localized = await Promise.all(locales.map(async lang => {
    const notes = await getCollection(lang === 'zh' ? 'notesZh' : 'notes', ({ data }) => !data.draft);
    const latestNote = notes.map(({ data }) => data.updated ?? data.date).sort().at(-1);
    const pages = [
      // Update these dates when the main content of the static pages changes.
      { path: '/', lastmod: [latestNote, '2026-12-10T00:10:33Z'].filter(Boolean).sort().at(-1) },
      { path: '/lyxii', lastmod: '2026-12-09T23:39:06Z' },
      { path: '/notes', lastmod: latestNote },
      ...notes.map(({ slug, data }) => ({
        path: '/notes/' + encodeURIComponent(slug).replaceAll("'", '%27'),
        lastmod: data.updated ?? data.date,
      })),
    ];
    return pages.map(({ path, lastmod }) => ({
      path, lang, lastmod, url: new URL(localPath(path, lang), SITE.url).href,
      images: path === '/' ? siteData(lang).projects.flatMap(({ architecture }) =>
        architecture ? [new URL(architecture.src, SITE.url).href] : []
      ) : [],
    }));
  }));

  const pages = localized.flat();
  const entries = pages.map(page => {
    const variants = pages.filter(variant => variant.path === page.path);
    const defaultPage = variants.find(variant => variant.lang === 'en');
    return [
      '  <url>',
      `    <loc>${page.url}</loc>`,
      ...(page.lastmod ? [`    <lastmod>${page.lastmod}</lastmod>`] : []),
      ...variants.map(variant => `    <xhtml:link rel="alternate" hreflang="${languageTags[variant.lang]}" href="${variant.url}"/>`),
      ...page.images.map(image => `    <image:image><image:loc>${image}</image:loc></image:image>`),
      ...(defaultPage ? [`    <xhtml:link rel="alternate" hreflang="x-default" href="${defaultPage.url}"/>`] : []),
      '  </url>',
    ].join('\n');
  });

  return new Response([
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
    ...entries,
    '</urlset>',
    '',
  ].join('\n'), { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};

