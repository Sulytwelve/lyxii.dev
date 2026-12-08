import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '@/data/site';
import { localPath, locales } from '@/data/i18n';

export const GET: APIRoute = async () => {
  const pages = ['/', '/lyxii', '/notes'];
  const entries = await Promise.all(locales.map(async lang => {
    const notes = await getCollection(lang === 'zh' ? 'notesZh' : 'notes', ({ data }) => !data.draft);
    const notePaths = notes.map(({ slug }) => '/notes/' + encodeURIComponent(slug).replaceAll("'", '%27'));
    return [...pages, ...notePaths].map(path => '  <url><loc>' + SITE.url + localPath(path, lang) + '</loc></url>');
  }));

  return new Response([
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries.flat(),
    '</urlset>',
    '',
  ].join('\n'), { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};

