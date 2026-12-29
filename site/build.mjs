// Run node site/build.mjs [output-directory] from the repository root.
import fs from 'node:fs';
import path from 'node:path';
const dest=path.resolve(process.argv[2]||'dist');
fs.mkdirSync(dest,{recursive:true});
const save=(name,text)=>fs.writeFileSync(path.join(dest,name),text);
const read=f=>fs.readFileSync(f,'utf8').replaceAll('\r','').trim();
save('.nojekyll','');
for(const f of ['style.css','ui.js','orbit.svg']) save(f,read('site/'+f));
fs.mkdirSync(path.join(dest,'assets'),{recursive:true});
const profile='https://github.com/Astro-P00L';
const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const art=(id)=>'<svg viewBox="0 0 600 330" aria-hidden="true"><defs><pattern id="g'+id+'" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M30 0H0V30" fill="none" stroke="#bfeaeb" opacity=".18"/></pattern></defs><path fill="url(#g'+id+')" d="M0 0H600V330H0Z"/><g fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round">'+({
'elara':'<g transform="rotate(34 300 165)"><path d="M275 246V98Q279 55 300 28Q321 55 325 98V246ZM275 98H325M275 210H325M275 178L243 222V250L275 232M325 178L357 222V250L325 232M286 247L280 265H320L314 247M300 278V305M286 277V291M314 277V291"/><circle cx="300" cy="141" r="11"/></g><path opacity=".5" d="M128 220Q130 96 250 83M470 105Q480 235 346 256" stroke-dasharray="6 7"/>',
'solar-pumping':'<path d="M142 221L212 104H449L379 221ZM177 162H414M272 104L202 221M332 104L262 221M392 104L322 221M280 221V257M310 221V257M228 257H362"/><circle cx="170" cy="87" r="24"/><path d="M170 47V29M128 87H110M139 56L126 43M139 118L126 131M201 56L214 43"/>',
'psiu':'<path d="M172 73H350Q370 73 370 93V186Q370 206 350 206H237L186 244V206H172Q152 206 152 186V93Q152 73 172 73ZM370 134H423Q444 134 444 155V237Q444 254 423 254H412V283L365 254H286Q265 254 265 232V206"/><path d="M186 117H326M186 149H279M381 190L395 204L425 167"/>'
})[id]+'</g></svg>';
for(const pt of [false,true]){
const t=(a,b)=>pt?b:a;
const suffix=t('','.pt-BR'),md='README'+suffix+'.md';
const intro=read(md),groups=[t('Aerospace & robotics','Aeroespacial e robótica'),t('Electronics & energy','Eletrônica e energia'),t('Product development','Desenvolvimento de produto')];
const list=[...intro.matchAll(/^\| \[(.*?)\]\((projects\/[^)]+)\) \| (.*) \|$/gm)].map(([,name,file,summary])=>{
const [,group,id]=file.split('/');
return {name,file,summary,id,g:['aerospace','electronics','product'].indexOf(group)};
});
if(list.length!==9)throw Error('Expected nine projects in '+md);
const skills=t('Skills','Competências'),projects=t('Projects','Projetos'),all=t('All','Todos');
const url=(id='index',lang=pt)=>id+(lang?'-pt':'')+'.html';
const inline=s=>escape(s).replaceAll('&lt;br>','<br>').replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/\*(.+?)\*/g,'<em>$1</em>').replace(/\[(.+?)\]\((.*?)\)/g,(_,label,href)=>{
if(!href.startsWith('https://')) href=url(href.split('/').at(-2));
return '<a href="'+href+'">'+label+'</a>';
});
const imgs={'mission-possible':'14','test-data':'13','lunar-rover':'04','rf-board':'10','ladder-sensors':'16','vertical-farm':'18'};
const image=(n,alt,lazy=true)=>{
const f='assets/'+n+'.jpg';fs.copyFileSync(f,path.join(dest,f));
return '<img '+(lazy?'loading="lazy" ':'')+'src="'+f+'" alt="'+escape(alt)+'">';
};
const nav=(id)=>'<header><div class="wrap bar"><a class="brand" href="'+url()+'"><img src="orbit.svg" alt="">Renan Oliveira</a><nav><a href="'+url()+'#projects">'+projects+'</a><a href="'+url('skills')+'">'+skills+'</a><a href="'+profile+'">GitHub ↗</a></nav><div class="languages">'+[false,true].map(l=>'<a lang="'+(l?'pt-BR':'en')+'" '+(pt===l?'aria-current="page" ':'')+'href="'+url(id,l)+'">'+(l?'PT':'EN')+'</a>').join('')+'</div></div></header>';
function page(id,title,content,description){
save(url(id),'<!doctype html><html lang="'+t('en','pt-BR')+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="'+escape(description)+'"><title>'+escape(title)+' · Renan Oliveira</title><link rel="alternate" hreflang="'+t('pt-BR','en')+'" href="'+url(id,!pt)+'"><link rel="icon" href="orbit.svg"><link rel="stylesheet" href="style.css"><script src="ui.js" defer></script></head><body>'+nav(id)+'<main class="wrap">'+content+'</main><footer class="wrap"><span>Renan M. C. de Oliveira</span><a href="'+profile+'">GitHub ↗</a><a href="#top">'+t('Back to top','Voltar ao topo')+' ↑</a></footer></body></html>');
}
const desc=t('I design electronics, integrate spacecraft hardware and develop software to analyze test data. My goal is to build equipment for robots and astronauts working on the Moon and in space.','Projeto circuitos, integro sistemas aeroespaciais e desenvolvo software para analisar ensaios. Quero criar equipamentos para robôs e astronautas que trabalham na Lua e no espaço.');
const slides=[['11','mission-possible',t('Mission Possible · Spacecraft integration','Mission Possible · Integração da cápsula')],['00','rf-board',t('TUM · RF measurement bench','TUM · Bancada de radiofrequência')],['04','lunar-rover',t('WARR · Lunar rover','WARR · Rover lunar')]];
const hero='<section class="hero"><div><div class="eyebrow"><i></i>'+t('Electrical engineer','Engenheiro eletricista')+'</div><h1>Renan<br>Oliveira<span>.</span></h1><p>'+desc+'</p><div class="actions"><a class="cta" href="#projects">'+t('Explore projects','Ver projetos')+' ↓</a><a href="'+url('skills')+'">'+t('Technical skills','Competências')+' ↗</a></div></div><div class="gallery"><div aria-live="polite">'+slides.map(([n,id,caption],i)=>'<a class="slide" '+(i?'hidden ':'')+'href="'+url(id)+'">'+image(n,caption,!!i)+'<span>0'+(i+1)+' / 03 &nbsp; · &nbsp; '+caption+' ↗</span></a>').join('')+'</div><div class="controls"><button aria-label="'+t('Previous photo','Foto anterior')+'">←</button><button aria-label="'+t('Next photo','Próxima foto')+'">→</button></div></div></section>';
const cards=list.map(({id,g,name,summary})=>{
if(id==='psiu'){name=t('Psiu · CRM for financial advisors','Psiu · CRM para assessores financeiros');summary=t('Built a WhatsApp-integrated CRM with my team and tested it with a sales team.',summary)}
if(id==='lunar-rover')summary=t('Designed control and communications boards and supported drive system testing.',summary);
return '<a class="card" data-topic="'+g+'" href="'+url(id)+'"><div class="cover">'+(imgs[id]?image(imgs[id],''):art(id))+'</div><div class="category">'+escape(groups[g])+'</div><h3>'+escape(name)+' <span>↗</span></h3><p>'+inline(summary)+'</p></a>';
}).join('');
const filters=[all,...groups].map((v,i)=>'<button data-group="'+(i-1)+'" aria-pressed="'+(!i)+'">'+escape(v)+'</button>').join('');
page('index',t('Electrical engineering','Engenharia elétrica'),hero+'<section id="projects"><div class="row"><h2>'+projects+' <sup>09</sup></h2><div class="filters">'+filters+'</div></div><div class="cards">'+cards+'</div></section>',desc);
for(const item of [...list,{id:'skills',file:'skills/'+md}]){
let {file,id,g,summary}=item;
let raw=read(file).split('\n---')[0].replace(/\n!\[/g,'\n\n![').replace(/\n{3,}/g,'\n\n');
if(!pt)raw=raw.replace('I tested and supported the electronics  team analyzing the drive system.','I tested the drive system and helped the electronics team analyze its performance.').replace('I also designed the communications system, ground and flight, so that the team could follow-through with negotiations and rocket assembly.','I also designed the ground and flight communications system so the team could proceed with supplier negotiations and rocket assembly.').replace('With this analysis, I could properly assess the propulsion system and guarantee the team and stakeholders that the system was flight ready.','I used the analysis to assess the propulsion system and confirm its flight readiness to the team and stakeholders.').replace('in the current system and later in the new design before assembly','in both the original manual setup and the new design before assembly').replace('of the readout circuit of original system of manual assembly','of the original manually connected readout circuit').replace('(50 Ohms)','(50 Ω)').replace('Rover motor test fixture','Rover drive system tests').replace(/One customer conversation.+/,'My team and I developed Psiu, a WhatsApp-integrated CRM that helps financial advisors turn client messages into tasks and plan daily follow-ups.\n\n## From interviews to a working prototype\n\nInterviews revealed demand among small and midsize advisory firms. Established CRMs offered similar features, but interviewees valued a more affordable option tailored to their day-to-day work. We built a minimum viable product and began sharing it with interested users for testing.').replace(/Considering that Altronic.+/,'Altronic’s sales team works differently from the financial advisors we designed Psiu for. We need to understand how differences between that workflow and the AI training examples affected the trial. Further testing includes a financial advisory firm.');
let [heading,navLine,...blocks]=raw.trim().split('\n\n'),title=heading.slice(2);
let content='<article><a class="back" href="'+url()+'#projects">← '+projects+'</a><div class="eyebrow">'+escape(groups[g]||t('Background','Formação'))+'</div><h1>'+escape(title)+'</h1>';
if(id==='skills')content+='<p>'+inline(intro.split('\n\n').find(l=>l.startsWith('**')&&l.includes('(TUM)')))+'</p>';
for(let j=0;j<blocks.length;j++){
let b=blocks[j].trim(),m=b.match(/^!\[(.*?)\]\(.*?assets\/(\d+)\.jpg\)$/);
if(m){let caption=blocks[++j].trim().slice(1,-1);content+='<figure><a href="assets/'+m[2]+'.jpg">'+image(m[2],m[1])+'</a><figcaption>'+inline(caption)+'</figcaption></figure>';continue}
if(b.startsWith('## '))content+='<h2>'+escape(b.slice(3))+'</h2>';
else if(b.startsWith('- '))content+='<ul>'+b.split('\n').map(l=>'<li>'+inline(l.slice(2))+'</li>').join('')+'</ul>';
else content+='<p>'+inline(b)+'</p>';
}
const next=list[(list.indexOf(item)+1)%list.length];
content+='<a class="next" href="'+url(next.id)+'">'+t('Next project','Próximo projeto')+' &nbsp; → &nbsp; '+escape(next.name)+'</a></article>';
page(id,title,content,blocks[1].replaceAll('*','').slice(0,240));
}
}
