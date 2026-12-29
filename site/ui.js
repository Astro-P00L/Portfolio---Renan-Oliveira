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
