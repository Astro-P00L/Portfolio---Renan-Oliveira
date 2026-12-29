const slides=[...document.querySelectorAll('.slide')];
let pos=0;
document.querySelectorAll('.controls button').forEach((el,i)=>el.onclick=()=>{
  slides[pos].hidden=true;
  pos=(pos+(i?1:-1)+slides.length)%slides.length;
  slides[pos].hidden=false;
});
const filters=[...document.querySelectorAll('[data-group]')];
for(const btn of filters)btn.onclick=()=>{
  filters.forEach(el=>el.setAttribute('aria-pressed',String(el===btn)));
  const g=btn.dataset.group;
  let count=0;
  document.querySelectorAll('.card').forEach(el=>{
    el.hidden=g!=='-1'&&el.dataset.topic!==g;
    if(!el.hidden)count++;
  });
  document.querySelector('sup').textContent=String(count).padStart(2,'0');
};
const cards=document.querySelector('.cards');
filters.forEach(btn=>btn.addEventListener('click',()=>cards.classList.toggle('filtered',btn.dataset.group!=='-1')));
const gallery=[...document.querySelectorAll('figure a')],dialog=document.querySelector('dialog');
let current=0;
function show(index){
 current=(index+gallery.length)%gallery.length;
 const a=gallery[current],photo=dialog.querySelector('img');
 photo.src=a.href;photo.alt=a.querySelector('img').alt;
 dialog.querySelector('span').textContent=(current+1)+' / '+gallery.length+' · '+a.nextElementSibling.textContent;
}
gallery.forEach((a,i)=>a.onclick=e=>{e.preventDefault();show(i);dialog.showModal()});
dialog.querySelector('.close').onclick=()=>dialog.close();
dialog.querySelectorAll('div button').forEach((b,i)=>b.onclick=()=>show(current+(i?1:-1)));
dialog.onkeydown=e=>{if(e.key==='ArrowLeft')show(current-1);if(e.key==='ArrowRight')show(current+1)};
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
const tabs=[...document.querySelectorAll('.tabs button')];
tabs.forEach((tab,i)=>tab.onclick=()=>{
 tabs.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
 document.querySelectorAll('.panel').forEach((p,j)=>p.hidden=i!==j);
});
