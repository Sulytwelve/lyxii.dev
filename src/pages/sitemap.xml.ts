import type {APIRoute} from 'astro';
import {getCollection} from 'astro:content';
import {SITE} from '@/data/site';
import {localPath,locales} from '@/data/i18n';
export const GET:APIRoute=async()=>{
  const notes=await getCollection('notes',({data})=>!data.draft);
  const routes=['/','/lyxii','/notes',...notes.map(n=>'/notes/'+n.slug)];
  const urls=routes.flatMap(path=>locales.map(lang=>{
    const loc=SITE.url+localPath(path,lang);
    const links=locales.map(l=>`<xhtml:link rel="alternate" hreflang="${l==='zh'?'zh-CN':'en'}" href="${SITE.url+localPath(path,l)}"/>`).join('');
    return `<url><loc>${loc}</loc>${links}<xhtml:link rel="alternate" hreflang="x-default" href="${SITE.url+localPath(path,'en')}"/></url>`;
  })).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls}</urlset>`,{headers:{'Content-Type':'application/xml; charset=utf-8'}});
};

