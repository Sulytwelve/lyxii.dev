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
assert.equal(pages.length,18);
const notFound=fs.readFileSync(path.join(root,'404.html'),'utf8');
assert.match(notFound,/<meta name="robots" content="noindex">/);
assert.doesNotMatch(notFound,/rel="canonical"/);
const agentIndex=fs.readFileSync(path.join(root,'llms.txt'),'utf8');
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
  assert.ok(html.includes('href="'+alternate+'"'),page+' missing locale switch to '+alternate);
  assert.ok(html.includes('hreflang="x-default"'),page);
}
const zh=fs.readFileSync(path.join(root,'zh/index.html'),'utf8');
assert.ok(zh.includes('约会大作战'));assert.ok(zh.includes('超时空辉夜姬'));assert.ok(zh.includes('Vercel'));assert.ok(zh.includes('纯 AI 创作'));
const sitemap=fs.readFileSync(path.join(root,'sitemap.xml'),'utf8');
const locations=[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match=>match[1]);
assert.deepEqual(locations.sort(),pages.map(page=>new URL(urlFor(page),'https://lyxii.dev').href).sort());
for(const feed of ['rss.xml','zh/rss.xml']){
  const rss=fs.readFileSync(path.join(root,feed),'utf8');
  assert.equal((rss.match(/<item>/g)||[]).length,6);
  for(const m of rss.matchAll(/<link>(https:\/\/lyxii\.dev[^<]*)<\/link>/g))assert.ok(resolved(m[1]),m[1]);
}
console.log('Verified '+pages.length+' static pages, '+refs+' local links/assets, '+scripts+' inline scripts, '+locations.length+' sitemap entries, and 2 RSS feeds.');

