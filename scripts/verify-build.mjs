import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const root=path.resolve('dist');
const all=fs.readdirSync(root,{recursive:true,withFileTypes:true});
const pages=all.filter(e=>e.isFile()&&e.name==='index.html').map(e=>path.join(e.parentPath||e.path,e.name));
const urlFor=(file)=>'/'+path.relative(root,file).replaceAll('\\','/').replace(/index\.html$/,'');
function resolved(uri){
  const url=new URL(uri,'https://lyxii.dev');
  if(url.origin!=='https://lyxii.dev')return true;
  const p=path.join(root,decodeURIComponent(url.pathname));
  return (fs.existsSync(p)&&fs.statSync(p).isFile())||fs.existsSync(path.join(p,'index.html'));
}
const routes=pages.map(urlFor);
const routeSet=new Set(routes);
for(const route of ['/','/lyxii/','/notes/','/zh/','/zh/lyxii/','/zh/notes/']){
  assert.ok(routeSet.has(route),'Missing required page: '+route);
}
const notFound=fs.readFileSync(path.join(root,'404.html'),'utf8');
assert.match(notFound,/<meta name="robots" content="noindex">/);
assert.doesNotMatch(notFound,/rel="canonical"/);
assert.match(notFound,/<a\b[^>]*href="\/zh\/"[^>]*data-choose-language="zh"/,'404 language switch should lead to the Chinese homepage');
for(const [,uri] of notFound.matchAll(/\bhref="([^"]+)"/g)){
  if(uri.startsWith('/')||uri.startsWith('https://lyxii.dev/')) assert.ok(resolved(uri),'404 broken link: '+uri);
}
const agentIndex=fs.readFileSync(path.join(root,'llms.txt'),'utf8');
const expectedHreflang=new Map();
const expectedSitemapImages=new Map();
let refs=0,scripts=0;
for(const page of pages){
  const html=fs.readFileSync(page,'utf8'),route=urlFor(page)||'/';
  const chinese=/^\/zh(?:\/|$)/.test(route);
  assert.ok(html.includes('lang="'+(chinese?'zh-CN':'en')+'"'),page);
  assert.ok(html.includes('rel="canonical" href="https://lyxii.dev'+route+'"'),page+' incorrect canonical URL');
  assert.doesNotMatch(html,/<meta name="robots" content="noindex">/,page+' is unexpectedly excluded from indexing');
  const mirror='markdown'+route+'index.md';
  assert.ok(html.includes('rel="alternate" type="text/markdown" href="/'+mirror+'"'),page+' missing Markdown alternate');
  const markdown=fs.readFileSync(path.join(root,mirror),'utf8');
  assert.ok(markdown.startsWith('Source: <https://lyxii.dev'+route+'>\n\n'),mirror+' incorrect source');
  assert.ok(markdown.replace(/^Source:[^\n]*\s*/, '').length>0,mirror+' has no content');
  assert.ok(agentIndex.includes('(https://lyxii.dev/'+mirror+')'),mirror+' missing from llms.txt');
  assert.ok(!html.includes('/images/lyxii/'),page+' references obsolete assets');
  for(const m of html.matchAll(/\b(?:href|src|data-src)="([^"]+)"/g)){
    const uri=m[1];
    if(uri.startsWith('/')||uri.startsWith('https://lyxii.dev/')){
      assert.ok(resolved(uri),page+' broken link: '+uri);refs++;
    }
  }
  for(const m of html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)){
    if(!m[1].includes('application/ld+json')){new vm.Script(m[2]);scripts++;}
    else JSON.parse(m[2]);
  }
  const alternate=chinese?(route.replace(/^\/zh/,'')||'/'):route==='/'?'/zh/':'/zh'+route;
  assert.ok(routeSet.has(alternate),page+' missing translated route '+alternate);
  assert.ok(html.includes('href="'+alternate+'"'),page+' missing locale switch to '+alternate);
  const opposite=chinese?'en':'zh-CN';
  const own=chinese?'zh-CN':'en';
  const origin='https://lyxii.dev';
  const expectedAlternates={ [own]:origin+route, [opposite]:origin+alternate, 'x-default':origin+(chinese?alternate:route) };
  for(const [lang,target] of Object.entries(expectedAlternates)){
    assert.ok(html.includes('<link rel="alternate" hreflang="'+lang+'" href="'+target+'"'),page+' incorrect hreflang for '+lang);
  }
  expectedHreflang.set(origin+route,expectedAlternates);
  if (route==='/'||route==='/zh/'){
    const figures=[...html.matchAll(/<figure class="project-architecture">([\s\S]*?)<\/figure>/g)];
    const images=figures.map(([,body])=>{
      const src=body.match(/<img\b[^>]*\bsrc="([^"]+)"/)?.[1];
      const href=body.match(/<a\b[^>]*\bhref="([^"]+)"/)?.[1];
      assert.ok(src&&src===href&&resolved(src),route+' diagram must render and link to the same SVG');
      return new URL(src,origin).href;
    });
    assert.ok(images.some(src=>/^\/_astro\/lyxii-adb-architecture\.[a-zA-Z0-9_-]+\.svg$/.test(new URL(src).pathname)),route+' is missing the Lyxii ADB diagram');
    assert.ok(images.some(src=>/^\/_astro\/lily-nest-architecture\.[a-zA-Z0-9_-]+\.svg$/.test(new URL(src).pathname)),route+' is missing the Lily Nest diagram');
    assert.ok(images.some(src=>/^\/_astro\/logweave-architecture\.[a-zA-Z0-9_-]+\.svg$/.test(new URL(src).pathname)),route+' is missing the LogWeave diagram');
    expectedSitemapImages.set(origin+route,images);
  }
}
const zh=fs.readFileSync(path.join(root,'zh/index.html'),'utf8');
assert.ok(zh.includes('约会大作战'));assert.ok(zh.includes('超时空辉夜姬'));assert.ok(zh.includes('Vercel'));assert.ok(zh.includes('纯 AI 创作'));
const sitemap=fs.readFileSync(path.join(root,'sitemap.xml'),'utf8');
const locations=[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match=>match[1]);
assert.deepEqual(locations.sort(),pages.map(page=>new URL(urlFor(page),'https://lyxii.dev').href).sort());
for(const [,entry] of sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)){
  const loc=entry.match(/<loc>([^<]+)<\/loc>/)?.[1];
  const alternates=[...entry.matchAll(/<xhtml:link rel="alternate" hreflang="([^"]+)" href="([^"]+)"\s*\/>/g)];
  assert.equal(alternates.length,3,loc+' must have three sitemap alternates');
  const actual=Object.fromEntries(alternates.map(([,lang,target])=>[lang,target]));
  assert.deepEqual(actual,expectedHreflang.get(loc),loc+' sitemap alternates differ from HTML');
  const images=[...entry.matchAll(/<image:loc>([^<]+)<\/image:loc>/g)].map(([,src])=>src);
  assert.deepEqual(images.sort(),(expectedSitemapImages.get(loc)??[]).sort(),loc+' sitemap diagrams differ from HTML');
}
for(const [feed,prefix] of [['rss.xml','/notes/'],['zh/rss.xml','/zh/notes/']]){
  const rss=fs.readFileSync(path.join(root,feed),'utf8');
  const items=[...rss.matchAll(/<item>([\s\S]*?)<\/item>/g)].map(([,body])=>{
    const link=body.match(/<link>([^<]+)<\/link>/)?.[1];
    assert.ok(link,feed+' has an item without a link');
    assert.ok(resolved(link),feed+' has a broken item link: '+link);
    return link;
  });
  const expected=routes.filter(route=>route.startsWith(prefix)&&route!==prefix).map(route=>new URL(route,'https://lyxii.dev').href);
  assert.deepEqual(items.sort(),expected.sort(),feed+' does not match its published note routes');
}
console.log('Verified '+pages.length+' static pages, '+refs+' local links/assets, '+scripts+' inline scripts, '+locations.length+' sitemap entries, and 2 RSS feeds.');

