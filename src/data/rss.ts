import {getCollection} from 'astro:content';
import {SITE,siteData} from './site';
import {localPath, type Locale} from './i18n';
const escapeXml=(str:string)=>str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&apos;');
export async function rss(lang:Locale) {
  const notes=(await getCollection(lang==='zh'?'notesZh':'notes',({data})=>!data.draft)).sort((a,b)=>b.data.date.localeCompare(a.data.date));
  const d=siteData(lang),home=SITE.url+localPath('/',lang),feed=SITE.url+(lang==='zh'?'/zh/rss.xml':'/rss.xml');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>
<title>${escapeXml(d.title)}</title><link>${home}</link><description>${escapeXml(d.description)}</description><language>${lang==='zh'?'zh-CN':'en'}</language>
<atom:link href="${feed}" rel="self" type="application/rss+xml"/>
${notes.map(note=>{
  const link=SITE.url+localPath('/notes/'+note.slug,lang),pubDate=new Date(note.data.date+'T00:00:00+08:00').toUTCString();
  const guid=link.slice(0,-1);
  return `<item><title>${escapeXml(note.data.title)}</title><link>${link}</link><guid isPermaLink="true">${guid}</guid><pubDate>${pubDate}</pubDate><category>${escapeXml(note.data.category)}</category><description>${escapeXml(note.data.summary)}</description></item>`;
}).join('\n')}
</channel></rss>`,{headers:{'Content-Type':'application/rss+xml; charset=utf-8'}});
}

