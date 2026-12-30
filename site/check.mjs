// Run node site/check.mjs [output-directory] from the repository root.
import fs from 'node:fs';
import path from 'node:path';

const root=path.resolve(process.argv[2]||'dist');
const base='https://astro-p00l.github.io/Portfolio---Renan-Oliveira/';
const pageIds=['index','about','skills','mission-possible','rf-board','test-data','lunar-rover','elara','vertical-farm','ladder-sensors','psiu'];
const pageFile=(id,pt)=>id+(pt?'-pt':'')+'.html';
const expectedPages=pageIds.flatMap(id=>[pageFile(id,false),pageFile(id,true)]);
const errors=[];
const fail=message=>errors.push(message);
const walk=dir=>fs.readdirSync(dir,{withFileTypes:true}).flatMap(entry=>entry.isDirectory()?walk(path.join(dir,entry.name)):[path.join(dir,entry.name)]);

if(!fs.existsSync(root)) throw Error('Build output not found: '+root);
const files=walk(root);
const htmlFiles=files.filter(file=>file.endsWith('.html'));
const htmlCount=new Map();
const idCache=new Map();

function idsOf(file){
  if(!idCache.has(file)){
    const html=fs.readFileSync(file,'utf8');
    const ids=[...html.matchAll(/\sid="([^"]+)"/g)].map(match=>match[1]);
    const seen=new Set(),duplicates=new Set();
    for(const id of ids){if(seen.has(id))duplicates.add(id);seen.add(id);}
    idCache.set(file,{ids:seen,duplicates});
  }
  return idCache.get(file);
}

for(const required of ['.nojekyll','style.css','ui.js','orbit.svg','Renan-Oliveira-CV.pdf','fonts/inter.woff2','fonts/space-grotesk.woff2','sitemap.xml','robots.txt']){
  if(!fs.existsSync(path.join(root,required))) fail('Missing required build file: '+required);
}
for(const page of expectedPages){
  if(!fs.existsSync(path.join(root,page))) fail('Missing required page: '+page);
}
if(htmlFiles.length!==expectedPages.length) fail(`Expected ${expectedPages.length} HTML pages, found ${htmlFiles.length}`);
const stylesheet=fs.existsSync(path.join(root,'style.css'))?fs.readFileSync(path.join(root,'style.css'),'utf8'):'';
if(/figure img\{[^}]*max-height/.test(stylesheet)) fail('style.css: figure images must not be height-capped');
if(!/\.cover\{[^}]*aspect-ratio:1\/1/.test(stylesheet)) fail('style.css: front-page project covers must be square');
if(!/\.cover>img\{[^}]*object-fit:cover/.test(stylesheet)) fail('style.css: front-page project photos must fill their square covers');
for(const match of stylesheet.matchAll(/url\(([^)]+)\)/g)){
  const target=match[1].trim().replace(/^['"]|['"]$/g,'').split(/[?#]/)[0];
  if(!target||/^(?:data:|https?:)/i.test(target)) continue;
  if(!fs.existsSync(path.resolve(root,decodeURIComponent(target)))) fail('style.css: missing dependency '+target);
}

let referenceCount=0,imageCount=0;
const requiredMarkup=[
  ['doctype',/^<!doctype html>/i],
  ['document language',/<html lang="(?:en|pt-BR)">/],
  ['viewport',/<meta name="viewport" content="width=device-width,initial-scale=1">/],
  ['title',/<title>[^<]+<\/title>/],
  ['meta description',/<meta name="description" content="[^"]+">/],
  ['canonical URL',new RegExp('<link rel="canonical" href="'+base.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?:[^"]*)">')],
  ['skip link',/<a class="skip" href="#main">/],
  ['main landmark',/<main id="main" class="wrap">/],
  ['stylesheet',/<link rel="stylesheet" href="style\.css\?v=[0-9a-f]+">/],
  ['script',/<script src="ui\.js\?v=[0-9a-f]+" defer><\/script>/]
];

for(const file of htmlFiles){
  const rel=path.relative(root,file).replaceAll('\\','/');
  const html=fs.readFileSync(file,'utf8');
  const ids=idsOf(file).ids;
  for(const [label,pattern] of requiredMarkup) if(!pattern.test(html)) fail(`${rel}: missing ${label}`);
  if(idsOf(file).duplicates.size) fail(`${rel}: duplicate ids: ${[...idsOf(file).duplicates].join(', ')}`);
  if(/undefined|\[object Object\]/.test(html)) fail(`${rel}: contains an unresolved template value`);
  if(/<script[^>]+src="https?:|<link[^>]+href="https?:[^"]+\.css/.test(html)) fail(`${rel}: loads an external CSS or JavaScript dependency`);

  for(const match of html.matchAll(/\b(?:href|src)="([^"]*)"/g)){
    const reference=match[1];
    if(!reference||/^(?:[a-z]+:)?\/\//i.test(reference)||/^(?:mailto:|tel:|data:)/i.test(reference)) continue;
    referenceCount++;
    const hashAt=reference.indexOf('#');
    const rawTarget=hashAt>=0?reference.slice(0,hashAt):reference;
    const rawHash=hashAt>=0?reference.slice(hashAt+1):'';
    if(!rawTarget){
      if(rawHash&&!ids.has(rawHash)) fail(`${rel}: missing same-page anchor #${rawHash}`);
      continue;
    }
    let target;
    try{target=decodeURIComponent(rawTarget.split('?')[0]);}catch{fail(`${rel}: invalid URL encoding in ${reference}`);continue;}
    const resolved=path.resolve(path.dirname(file),target);
    if(!fs.existsSync(resolved)){
      fail(`${rel}: missing local target ${reference}`);
      continue;
    }
    if(rawHash&&resolved.endsWith('.html')&&!idsOf(resolved).ids.has(rawHash)) fail(`${rel}: missing anchor #${rawHash} in ${target}`);
  }

  for(const tag of html.match(/<img\b[^>]*>/g)||[]){
    imageCount++;
    if(!/\salt="[^"]*"/.test(tag)) fail(`${rel}: image without an alt attribute`);
  }
  htmlCount.set(rel,html.length);
}

const sitemap=fs.existsSync(path.join(root,'sitemap.xml'))?fs.readFileSync(path.join(root,'sitemap.xml'),'utf8'):'';
const sitemapLocations=new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match=>match[1]));
for(const id of pageIds){
  for(const pt of [false,true]){
    const location=base+((id==='index'&&!pt)?'':pageFile(id,pt));
    if(!sitemapLocations.has(location)) fail('Sitemap is missing: '+location);
  }
}
if(sitemapLocations.size!==expectedPages.length) fail(`Sitemap should contain ${expectedPages.length} URLs, found ${sitemapLocations.size}`);
const robots=fs.existsSync(path.join(root,'robots.txt'))?fs.readFileSync(path.join(root,'robots.txt'),'utf8'):'';
if(!robots.includes('Sitemap: '+base+'sitemap.xml')) fail('robots.txt does not point to sitemap.xml');

if(errors.length){
  console.error(`Portfolio checks failed (${errors.length}):`);
  for(const error of errors) console.error(' - '+error);
  process.exit(1);
}
console.log(`Portfolio checks passed: ${htmlFiles.length} HTML pages, ${referenceCount} local references, ${imageCount} images.`);
