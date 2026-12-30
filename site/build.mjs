// Run node site/build.mjs [output-directory] from the repository root.
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
const dest=path.resolve(process.argv[2]||'dist');
fs.mkdirSync(dest,{recursive:true});
const save=(name,text)=>fs.writeFileSync(path.join(dest,name),text);
const read=f=>fs.readFileSync(f,'utf8').replaceAll('\r','').trim();
const version=s=>createHash('sha256').update(s).digest('hex').slice(0,10);
save('.nojekyll','');
const styleCss=read('site/style.css'),uiJs=read('site/ui.js');
save('style.css',styleCss);
save('ui.js',uiJs);
save('orbit.svg',read('site/orbit.svg'));
const cssVersion=version(styleCss),jsVersion=version(uiJs);
fs.mkdirSync(path.join(dest,'assets'),{recursive:true});
const profile='https://github.com/Astro-P00L';
const base='https://astro-p00l.github.io/Portfolio---Renan-Oliveira/';
const pageNames=['index','about','skills','mission-possible','rf-board','test-data','lunar-rover','elara','vertical-farm','ladder-sensors','psiu'];
const canonicalFor=(id,pt)=>base+((id==='index'&&!pt)?'':id+(pt?'-pt':'')+'.html');
const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const summarise=s=>{
const clean=s.replaceAll('*','').replace(/\s+/g,' ').trim();
if(clean.length<=240) return clean;
const cut=clean.slice(0,240),sentence=Math.max(cut.lastIndexOf('. '),cut.lastIndexOf('; '));
if(sentence>=140) return cut.slice(0,sentence+1);
return cut.slice(0,cut.lastIndexOf(' ')).replace(/[,;:]$/,'')+'…';
};
const art=(id)=>'<svg viewBox="0 0 600 330" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><pattern id="g'+id+'" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M30 0H0V30" fill="none" stroke="#bfeaeb" opacity=".18"/></pattern></defs><path fill="url(#g'+id+')" d="M0 0H600V330H0Z"/><g fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round">'+({
'elara':'<g transform="rotate(34 300 165)"><path d="M275 246V98Q279 55 300 28Q321 55 325 98V246ZM275 98H325M275 210H325M275 178L243 222V250L275 232M325 178L357 222V250L325 232M286 247L280 265H320L314 247M300 278V305M286 277V291M314 277V291"/><circle cx="300" cy="141" r="11"/></g><path opacity=".5" d="M128 220Q130 96 250 83M470 105Q480 235 346 256" stroke-dasharray="6 7"/>',
})[id]+'</g></svg>';
for(const pt of [false,true]){
const t=(a,b)=>pt?b:a;
const suffix=t('','.pt-BR'),md='README'+suffix+'.md';
const intro=read(md),groups=[t('Aerospace & robotics','Aeroespacial e robótica'),t('Electronics & instrumentation','Eletrônica e instrumentação'),t('Product development','Desenvolvimento de produto')];
const list=[...intro.matchAll(/^\| \[(.*?)\]\((projects\/[^)]+)\) \| (.*) \|$/gm)].map(([,name,file,summary])=>{
const [,group,id]=file.split('/');
return {name,file,summary,id,g:['aerospace','electronics','product'].indexOf(group)};
});
if(!list.length)throw Error('Expected projects in '+md);
const skills=t('Skills','Competências'),projects=t('Projects','Projetos'),all=t('All','Todos');
const url=(id='index',lang=pt)=>id+(lang?'-pt':'')+'.html';
const inline=s=>escape(s).replaceAll('&lt;br>','<br>').replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/\*(.+?)\*/g,'<em>$1</em>').replace(/\[(.+?)\]\((.*?)\)/g,(_,label,href)=>{
if(!/^https?:\/\//.test(href)&&!href.includes('.html')) href=url(href.split('/').at(-2));
return '<a href="'+href+'">'+label+'</a>';
});
const imgs={'mission-possible':'2601','test-data':'13','lunar-rover':'0972','rf-board':'6290','ladder-sensors':'16','vertical-farm':'6387','about':'portrait'};
function jpegSize(file){
const data=fs.readFileSync(file);let i=2;
while(i<data.length){
if(data[i]!==0xFF){i++;continue}
while(data[i]===0xFF)i++;
const marker=data[i++];
if(marker>=0xC0&&marker<=0xCF&&![0xC4,0xC8,0xCC].includes(marker)) return {height:data.readUInt16BE(i+3),width:data.readUInt16BE(i+5)};
if(marker===0xD8||marker===0xD9||marker===0x01||(marker>=0xD0&&marker<=0xD7)) continue;
const length=data.readUInt16BE(i);if(length<2) break;i+=length;
}
throw new Error('Could not read JPEG dimensions: '+file);
}
const image=(n,alt,lazy=true,priority=false)=>{
const f='assets/'+n+'.jpg',target=path.join(dest,f);fs.copyFileSync(f,target);
const {width,height}=jpegSize(target);
return '<img width="'+width+'" height="'+height+'" src="'+f+'" alt="'+escape(alt)+'" '+(lazy?'loading="lazy" ':'')+'decoding="async"'+(priority?' fetchpriority="high"':'')+'>';
};

const email='renan.mco@icloud.com',linkedin='https://www.linkedin.com/in/renanmellocoliveira/',cv='Renan-Oliveira-CV.pdf';
fs.cpSync('site/fonts',path.join(dest,'fonts'),{recursive:true});
fs.copyFileSync('site/'+cv,path.join(dest,cv));
const exp=t('Experience','Experiência'),contact=t('Contact','Contato');
const link=(anchor,label)=>`<a href="${url()}#${anchor}">${label}</a>`;
const dl=`<a class="download" download href="${cv}">${t('Download CV','Baixar CV')} <small>${t('PDF','EN')}</small> ↓</a>`;
const nav=id=>`<header id="top"><div class="wrap bar"><a class="brand" href="${url()}"><img src="orbit.svg" width="38" height="38" alt="">Renan Oliveira</a><nav>${link('projects',projects)}${link('experience',exp)}<a href="${url('about')}"${id==='about'?' aria-current="page"':''}>${t('About','Sobre')}</a><a href="${url('skills')}"${id==='skills'?' aria-current="page"':''}>${skills}</a><a href="#contact">${contact}</a></nav><div class="languages">${[false,true].map(l=>`<a lang="${l?'pt-BR':'en'}" ${pt===l?'aria-current="page"':''} href="${url(id,l)}">${l?'PT':'EN'}</a>`).join('')}</div>${dl}</div></header>`;
const foot=`<footer id="contact"><div class="wrap"><div class="eyebrow">${contact} / São Paulo, ${t('Brazil','Brasil')}</div><h2>${t('Let’s talk engineering.','Vamos falar de engenharia?')}</h2><p>${t('I’m interested in spacecraft integration, hardware development and test engineering.','Tenho interesse em integração aeroespacial, desenvolvimento de hardware e engenharia de testes.')}</p><div class="actions"><a class="cta" href="mailto:${email}">${email} ↗</a><a href="${linkedin}">LinkedIn ↗</a><a href="${profile}">GitHub ↗</a>${dl}</div><div class="bottom"><span>Renan Mello Candido de Oliveira</span><a href="#top">${t('Back to top','Voltar ao topo')} ↑</a></div></div></footer>`;
function page(id,title,content,description){
const label=escape(title)+' · Renan Oliveira';
const canonical=canonicalFor(id,pt);
save(url(id),`<!doctype html>
<html lang="${t('en','pt-BR')}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#080e18"><meta name="author" content="Renan Oliveira">
<title>${label}</title><meta name="description" content="${escape(description)}">
<link rel="canonical" href="${canonical}">
<meta property="og:title" content="${label}"><meta property="og:url" content="${canonical}">
<meta property="og:type" content="website"><meta property="og:description" content="${escape(description)}">
<meta property="og:image" content="${base}assets/${imgs[id]||'11'}.jpg"><meta property="og:site_name" content="Renan Oliveira"><meta property="og:locale" content="${pt?'pt_BR':'en_US'}"><meta name="twitter:card" content="summary_large_image">
<link rel="alternate" hreflang="en" href="${canonicalFor(id,false)}"><link rel="alternate" hreflang="pt-BR" href="${canonicalFor(id,true)}"><link rel="alternate" hreflang="x-default" href="${canonicalFor(id,false)}">
<link rel="icon" href="orbit.svg"><link rel="stylesheet" href="style.css?v=${cssVersion}"><script src="ui.js?v=${jsVersion}" defer></script>
</head><body><a class="skip" href="#main">${t('Skip to content','Pular para o conteúdo')}</a>${nav(id)}<main id="main" class="wrap">${content}</main>${foot}
<dialog aria-label="${t('Photo gallery','Galeria de fotos')}"><button class="close" aria-label="${t('Close','Fechar')}">×</button><img alt=""><div><button aria-label="${t('Previous','Anterior')}">←</button><span aria-live="polite"></span><button aria-label="${t('Next','Próxima')}">→</button></div></dialog></body></html>`);
}
const desc=t('I helped integrate propulsion hardware at The Exploration Company, built Python tools to review ground test data and designed RF electronics at the Technical University of Munich.','Trabalhei na integração de hardware de propulsão na The Exploration Company, desenvolvi ferramentas em Python para analisar ensaios em solo e projetei circuitos de RF na Universidade Técnica de Munique.');
const slides=[['11','mission-possible',t('Mission Possible · Ground integration','Mission Possible · Integração em solo')],['6338','rf-board',t('TUM · RF measurements','TUM · Medições de RF')],['2683','lunar-rover',t('WARR · Space robotics','WARR · Robótica espacial')]];
const hero=`<section class="hero"><div><div class="eyebrow"><i></i>${t('Electrical engineer','Engenheiro eletricista')}</div><h1>Renan Oliveira<span>.</span></h1><h2>${t('Spacecraft integration, electronics & testing','Integração aeroespacial, eletrônica e testes')}</h2><p>${desc}</p><div class="actions"><a class="cta" href="#projects">${t('Explore projects','Ver projetos')} ↓</a><a href="#contact">${t('Get in touch','Fale comigo')} ↗</a></div></div>
<div class="gallery"><div aria-live="polite">${slides.map(([n,id,c],i)=>`<a class="slide" ${i?'hidden':''} href="${url(id)}">${image(n,c,!!i,i===0)}<span><b>0${i+1} / 03</b> ${c}</span></a>`).join('')}</div><div class="controls"><button aria-label="${t('Previous photo','Foto anterior')}">←</button><button aria-label="${t('Next photo','Próxima foto')}">→</button></div></div></section>`;
const metrics=rows=>`<dl class="metrics">${rows.map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
const stats=metrics([['150+ h',t('Ground test data analyzed','Dados de ensaios analisados')],['15+',t('Procedures and reports','Procedimentos e relatórios')],['9',t('Sensor arrays selectable','Conjuntos de sensores selecionáveis')],['≈ 40%',t('Workflow time reduced at EY','Tempo de processo reduzido na EY')]]);
const timeline=(rows)=>rows.map(([dates,org,role,what,id])=>`<div class="entry"><small>${dates}</small><div><h3>${id?`<a href="${url(id)}">${org} ↗</a>`:org}</h3><strong>${role}</strong><p>${what}</p></div></div>`).join('');
const career=timeline([
[t('Apr 2026 – present','Abr 2026 – atual'),'Tron Controles Elétricos',t('Technical Applications Engineer · Variable frequency drives','Engenheiro de aplicações técnicas · Inversores de frequência'),t('I bench-test drives against supplier specifications, document issues and develop test procedures and training.','Testo inversores em bancada, comparo resultados com as especificações do fornecedor e elaboro procedimentos e treinamentos.')],
[t('Jan – Dec 2024','Jan – dez 2024'),'The Exploration Company',t('Working Student · Propulsion assembly, integration & test','Estudante contratado · Montagem, integração e testes de propulsão'),t('I supported flight hardware verification and analyzed five months of ground test data in Python.','Participei da verificação do hardware de voo e analisei em Python cinco meses de dados de ensaios em solo.'),'mission-possible'],
[t('Sep 2022 – Oct 2023','Set 2022 – out 2023'),'EY · Ernst & Young',t('Working Student · Technology risk & financial audit IT','Estudante contratado · Riscos de tecnologia e auditoria financeira de TI'),t('I developed Python pipelines for analysis and reporting that reduced workflow time by approximately 40%.','Desenvolvi rotinas em Python para análise e geração de relatórios que reduziram em cerca de 40% o tempo do processo.')]])
const education=timeline([
[t('Jan 2026 – present','Jan 2026 – atual'),'Insper',t('Master’s program in Business Management','Mestrado em Gestão de Negócios'),t('Entrepreneurship and innovation · São Paulo, Brazil','Empreendedorismo e inovação · São Paulo, Brasil'),'psiu'],
[t('Oct 2020 – Aug 2025','Out 2020 – ago 2025'),t('Technical University of Munich','Universidade Técnica de Munique'),t('B.Sc. in Electrical and Computer Engineering','Bacharelado em Engenharia Elétrica e de Computação'),t('Nano & Quantum Sensors · Thesis grade 1.7 on the German scale','Nano & Quantum Sensors · Nota 1,7 no TCC na escala alemã'),'rf-board']]);
const languages=t('Portuguese · native / English · professional (C1 coursework) / German · professional (DSD II, C1) / Spanish · intermediate (B2.1 coursework) / French · basic','Português · nativo / Inglês · profissional (curso C1) / Alemão · profissional (DSD II, C1) / Espanhol · intermediário (curso B2.1) / Francês · básico');
const about=`<section class="history" id="experience"><div><div class="eyebrow">01 / ${t('Career','Carreira')}</div><h2>${exp}</h2></div><div>${career}</div></section><section class="history"><div><div class="eyebrow">02 / ${t('Background','Formação')}</div><h2>${t('Education','Educação')}</h2></div><div>${education}<a class="more" href="${url('skills')}">${t('Technical skills and languages','Competências técnicas e idiomas')} →</a></div></section>`;
const demo=`<div class="mock"><div><mark>Psiu</mark> &nbsp; ${t('Today','Hoje')}</div><p>● WhatsApp &nbsp; · &nbsp; 09:30</p><strong>${t('Review new request','Revisar novo pedido')}</strong><span>${t('Create task','Criar ação')} &nbsp; →</span></div>`;
const order=['mission-possible','rf-board','test-data','lunar-rover','elara','vertical-farm','ladder-sensors','psiu'];
list.sort((a,b)=>order.indexOf(a.id)-order.indexOf(b.id));
const metas={
'mission-possible':t('The Exploration Company · Working Student · 2024','The Exploration Company · Estudante contratado · 2024'),
'rf-board':t('Technical University of Munich · Bachelor’s thesis · 2025','Universidade Técnica de Munique · TCC · 2025'),
'test-data':t('The Exploration Company · Mission Possible · 2024','The Exploration Company · Mission Possible · 2024'),
'lunar-rover':'WARR · TUM · 2021–2022',
'elara':t('TUM student team · 2025','Equipe estudantil da TUM · 2025'),
'vertical-farm':'Hackathon · 2025',
'ladder-sensors':'Hackathon · 2023',
'psiu':t('Insper · Graduate project','Insper · Projeto de pós-graduação')
};
const cards=list.map(({id,g,name,summary})=>{
if(id==='lunar-rover')summary=t('Designed control and communications boards and supported drive system testing.',summary);
if(id==='elara')summary=t('Designed ground and flight communications and reviewed electrical interfaces.','Projetei a comunicação em solo e em voo e revisei interfaces elétricas.');
if(id==='test-data')name=t('Python for propulsion tests','Python para testes de propulsão');
if(id==='rf-board')name=t('RF switching for nanosensors','Comutação de RF para nanossensores');
if(id==='mission-possible')summary=t('Helped integrate propulsion hardware for an orbital capsule and helped prepare structural tests in Toulouse.','Ajudei a integrar componentes de propulsão de uma cápsula orbital e ajudei a preparar ensaios estruturais em Toulouse.');
return `<a class="card" data-topic="${g}" href="${url(id)}"><div class="cover">${id==='psiu'?demo:imgs[id]?image(imgs[id],''):art(id)}</div><div class="category">${escape(groups[g])}</div><div class="card-meta">${metas[id]}</div><h3>${escape(name)} <span>↗</span></h3><p>${inline(summary)}</p></a>`;
}).join('');
const filters=[all,t('Aerospace','Aeroespacial'),t('Electronics','Eletrônica'),t('Product','Produto')].map((v,i)=>`<button data-group="${i-1}" aria-pressed="${!i}">${v}</button>`).join('');
page('index',t('Spacecraft integration & electronics','Integração aeroespacial e eletrônica'),hero+stats+`<section id="projects"><div class="row"><h2>${projects} <sup aria-live="polite">08</sup></h2><div class="filters">${filters}</div></div><div class="cards">${cards}</div></section>`+about,desc);

const extras={
'mission-possible':[[2601,'Capsule exterior during integration','Vista externa da cápsula na integração'],[2961,'Heat shield in the cleanroom','Escudo térmico na sala limpa']],
'rf-board':[[6290,'Board connections during assembly','Conexões da placa na montagem'],[6317,'Prototype and measurement setup','Protótipo e montagem de medição'],[6338,'RF instruments on the bench','Instrumentos de RF na bancada'],[6346,'Connections under magnification','Conexões sob ampliação'],[3006,'Instrument trace during lab work','Traço do instrumento no laboratório']],
'lunar-rover':[['2683','WARR exhibition stand','Estande da WARR'],['0922','Control electronics','Eletrônica de controle'],['0972','Motor test bench','Bancada de testes do motor']],
'ladder-sensors':[['0852','Inside the enclosure','Interior do invólucro'],['0880','Ladder and sensor assembly','Escada e montagem dos sensores']],
'vertical-farm':[['6387','Robot and growing stations','Robô e estações de cultivo'],['6389','Tray layout','Disposição das bandejas'],['0901','Team at Robo.Innovate','Equipe no Robo.Innovate']]
};
const specs={
'mission-possible':[['2024',t('Propulsion AIT','AIT de propulsão')],['16',t('RCS thrusters','Propulsores do RCS')],['15+',t('Procedures & reports','Procedimentos e relatórios')]],
'rf-board':[['50 Ω',t('Design impedance','Impedância de projeto')],['16:1',t('Multiplexer','Multiplexador')],['9 × 14',t('Sensor arrays × sensors','Grupos × sensores')],['MHz',t('Routing demonstrated','Comutação demonstrada')]],
'test-data':[['Python',t('Processing','Processamento')],['150+ h',t('Data reviewed','Dados analisados')],['30 h',t('Longest run','Ensaio mais longo')]],
'elara':[['2025',t('Team entry','Entrada na equipe')],['12 m',t('Rocket design','Projeto do foguete')],['6 m',t('Hopper demonstrator','Demonstrador Hopper')]],
'psiu':[['Insper',t('Graduate project','Pós-graduação')],['6',t('Professionals interviewed','Profissionais ouvidos')],['MVP',t('Product stage','Estágio do produto')]]
};
const chart=`<figure class="plot"><div class="eyebrow">${t('Illustration · synthetic signal','Ilustração · sinal sintético')}</div><svg viewBox="0 0 600 190" role="img" aria-label="${t('Example trace with a highlighted change','Sinal de exemplo com mudança destacada')}"><path d="M0 40H600M0 95H600M0 150H600" stroke="#334965"/><rect x="345" width="83" height="165" fill="#55e0ee" opacity=".12"/><path stroke="#65deff" stroke-width="2" fill="none" d="M${Array.from({length:300},(_,i)=>[2*i,Math.round(105+6*Math.sin(i*.3)+4*Math.cos(i*1.58)-60*Math.exp(-(((i-193)/10)**2)))]).join(' L')}"/><g fill="white" font-size="14"><text y="185">0 h</text><text x="555" y="185">30 h</text><text x="345" y="22">${t('Review interval','Trecho a revisar')}</text></g></svg><figcaption>${t('Illustrative workflow only. No spacecraft measurements are shown.','Exemplo do processo de análise com dados fictícios. Nenhuma medição da cápsula é exibida.')}</figcaption></figure>`;
const psiu=`<div class="product"><mark>Psiu</mark><div class="tabs">${[t('Triage','Triagem'),t('Today','Ações de hoje'),t('Review','Revisar')].map((s,i)=>`<button aria-pressed="${i===0}">${s}</button>`).join('')}</div>
<div class="panel"><small>${t('NEW CONTACT','NOVO CONTATO')}</small><h3>${t('Contact 01 · WhatsApp','Contato 01 · WhatsApp')}</h3><span>${t('Assign to an advisor','Atribuir a um assessor')}</span> ${t('Not a client','Não é cliente')}</div>
<div class="panel" hidden><small>${t('DUE TODAY · 15:00','VENCE HOJE · 15H')}</small><h3>${t('Send the monthly statement','Enviar o extrato mensal')}</h3>${t('Contact 01 · Voice note · 09:30','Contato 01 · Áudio · 9h30')}</div>
<div class="panel" hidden><small>${t('AI UNCERTAIN','A IA TEVE DÚVIDA')}</small><h3>${t('“Could we move that to Friday?”','“Podemos deixar para sexta?”')}</h3><span>${t('Create task','Criar ação')}</span> ${t('Not a task','Não é ação')}</div></div><figcaption>${t('Interface study based on the prototype. Select a view to explore fictional examples.','Reprodução da interface do protótipo com exemplos fictícios. Selecione uma aba para explorar.')}</figcaption>`;
function galleryItem(n,c){return `<figure><a href="assets/${n}.jpg">${image(n,c)}</a><figcaption>${escape(c)}</figcaption></figure>`}


for(const item of [...list,{id:'skills',file:'skills/'+md},{id:'about',file:'about/'+md}]){
let {file,id,g,summary}=item;
let raw=read(file).split('\n---')[0].replace(/\n!\[/g,'\n\n![').replace(/\n{3,}/g,'\n\n');
if(!pt)raw=raw.replace('I tested and supported the electronics  team analyzing the drive system.','I tested the drive system and helped the electronics team analyze its performance.').replace('I also designed the communications system, ground and flight, so that the team could follow-through with negotiations and rocket assembly.','I also designed the ground and flight communications system so the team could proceed with supplier negotiations and rocket assembly.').replace('in the current system and later in the new design before assembly','in both the original manual setup and the new design before assembly').replace('of the readout circuit of original system of manual assembly','of the original manually connected readout circuit').replace('(50 Ohms)','(50 Ω)').replace('Rover motor test fixture','Rover drive system tests');
let [heading,navLine,...blocks]=raw.trim().split('\n\n'),title=heading.slice(2);
title=title.replace(' | ',' · ');
const back=id==='about'?url():url()+'#projects',crumb=id==='about'?t('Home','Início'):projects,eyebrow=id==='about'?t('Profile','Perfil'):escape(groups[g]||t('Background','Formação'));
let content='<article><a class="back" href="'+back+'">← '+crumb+'</a><div class="eyebrow">'+eyebrow+'</div>';
let startBlock=0;
if(id==='about'){
const portrait=image('portrait',t('Portrait of Renan Oliveira','Retrato de Renan Oliveira'),false,true);
content+='<div class="about-hero"><div><h1>'+escape(title)+'</h1><p>'+inline(blocks[0])+'</p><p>'+inline(blocks[1])+'</p></div><figure class="about-portrait">'+portrait+'</figure></div>';
startBlock=2;
}else content+='<h1>'+escape(title)+'</h1>';
if(id==='skills')content+='<p>'+inline(intro.split('\n\n').find(l=>l.startsWith('**')&&l.includes('(TUM)')))+'</p>';
let firstPhoto=true;
for(let j=startBlock;j<blocks.length;j++){
if(j===2){
if(specs[id])content+=metrics(specs[id]);
if(id==='test-data')content+=chart;
if(id==='psiu')content+=psiu;
if(id==='rf-board')content+='<p class="thesis">'+inline(blocks.find(x=>x.includes('drive.google.com'))||'')+' ↗</p>';
}
let b=blocks[j].trim(),m=b.match(/^!\[(.*?)\]\(.*?assets\/(\d+)\.jpg\)$/);
if(b.includes('drive.google.com')&&id==='rf-board')continue;
if(m){let caption=blocks[++j].trim().slice(1,-1);content+='<figure><a href="assets/'+m[2]+'.jpg">'+image(m[2],m[1],!firstPhoto)+'</a><figcaption>'+inline(caption)+'</figcaption></figure>';firstPhoto=false;continue}
if(b.startsWith('## '))content+='<h2>'+escape(b.slice(3))+'</h2>';
else if(b.startsWith('- '))content+='<ul>'+b.split('\n').map(l=>'<li>'+inline(l.slice(2))+'</li>').join('')+'</ul>';
else content+='<p>'+inline(b)+'</p>';
}
if(extras[id])content+='<h2>'+t('Project gallery','Galeria do projeto')+'</h2><div class="photos">'+extras[id].map(([n,a,b])=>galleryItem(n,t(a,b))).join('')+'</div>';
if(id==='skills')content+='<h2>'+t('Engineering interests','Interesses em engenharia')+'</h2><p>'+t('I want to develop hardware that helps robots and astronauts work on the Moon and in space.','Quero desenvolver equipamentos para robôs e astronautas que trabalham na Lua e no espaço.')+'</p>';
if(id==='skills')content+='<h2>'+t('Languages','Idiomas')+'</h2><p>'+languages+'</p>';
if(id==='elara')content+='<div class="diagram">'+t('Ground station ⇄ RF link ⇄ Flight computer','Estação em solo ⇄ Enlace de RF ⇄ Computador de voo')+'</div>';
if(id==='rf-board')content+='<h2>'+t('Findings for the next revision','Pontos para a próxima revisão')+'</h2><p>'+t('I demonstrated channel selection and MHz-range signal routing. I documented grounding, selector drive, leakage and impedance findings for the next board revision.','Demonstrei a seleção de canais e o roteamento de sinais na faixa de MHz. Registrei observações sobre aterramento, acionamento do seletor, fugas e impedância para a próxima revisão da placa.')+'</p>';
if(id!=='about'){
const next=list[(list.indexOf(item)+1)%list.length];
content+='<a class="next" href="'+url(next.id)+'">'+t('Next project','Próximo projeto')+' &nbsp; → &nbsp; '+escape(next.name)+'</a>';
}
content+='</article>';
content=content.replace(/(?:<figure><a[^<]*<img[^>]+><\/a><figcaption>[^<]*<\/figcaption><\/figure>){2,}/g,match=>'<div class="photos">'+match+'</div>');
const pageDescription=id==='about'?t('Electrical engineer with experience across spacecraft integration, electronics and testing. Based in São Paulo, Brazil.','Engenheiro eletricista com experiência em integração aeroespacial, eletrônica e testes. Baseado em São Paulo, Brasil.'):summarise(blocks[1]);
page(id,title,content,pageDescription);
}
}

let sitemap='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n';
for(const id of pageNames)for(const pt of [false,true])sitemap+='  <url>\n    <loc>'+canonicalFor(id,pt)+'</loc>\n    <xhtml:link rel="alternate" hreflang="en" href="'+canonicalFor(id,false)+'"/>\n    <xhtml:link rel="alternate" hreflang="pt-BR" href="'+canonicalFor(id,true)+'"/>\n    <xhtml:link rel="alternate" hreflang="x-default" href="'+canonicalFor(id,false)+'"/>\n  </url>\n';
sitemap+='</urlset>\n';
save('sitemap.xml',sitemap);
save('robots.txt','User-agent: *\nAllow: /\nSitemap: '+base+'sitemap.xml\n');
