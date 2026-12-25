// Draws a sample plan. Used by build.mjs for the first view and by the page when a choice changes.
const ICON={
 gel:'<g transform="rotate(14 12 12)"><path d="M7 1h10v3.500H7z"/><path d="M7 6h10v17H7z"/></g>',
 bottle:'<path d="M10 2h4v3h1.200l1.300 3v3l-1 1.500 1 1.500V21a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1v-7l1-1.500-1-1.500V8l1.300-3H10z"/>',
 bar:'<path d="M2 8l2 1.300L2 11l2 1.300L2 14l2 1.300L2 17h20l-2-1.700 2-1.300-2-1.700 2-1.300-2-1.700L22 8z"/>',
 banana:'<path d="M17 2.500l2.500.800-.400 3c1.600 6.500-3.600 14-12.100 14.700-2.200.200-3.800-.300-4.500-1.400l.500-1.300C10 17.800 15 13 16.600 6z"/>'};
const icon=k=>`<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" fill="currentColor">${ICON[k]}</svg>`;
export const clock=m=>Math.floor(m/60)+':'+String(m%60).padStart(2,'0');
const g=n=>(Number.isInteger(n)?n:n.toFixed(1))+' g';
export function sentence(p){return `<b>${p.carbs} g</b> of carbohydrate over ${p.minutes/60} hours, about <b>${p.rate} g an hour</b>. ${p.fluid?`The bottles add ${p.fluid/1000}&nbsp;${p.fluid===1000?'litre':'litres'} of fluid.`:'No sports drink needed: carry water.'}`}
export function tape(p){
 let lane=0;
 const li=p.items.map(i=>{const at=(i.t/p.minutes*100).toFixed(2);
  if(i.to)return `<li class="b" style="--a:${at}%;--w:${((i.to-i.t)/p.minutes*100).toFixed(2)}%"><span class="t">${clock(i.t)}</span>${icon(i.k)}<span class="n">${i.n}<small> sip until ${clock(i.to)}</small></span><span class="g">${g(i.g)}</span></li>`;
  return `<li class="f l${lane++%2}" style="--a:${at}%"><span class="t">${clock(i.t)}</span>${icon(i.k)}<span class="n">${i.n}</span><span class="g">${g(i.g)}</span></li>`}).join('');
 let ticks='';for(let m=0;m<=p.minutes;m+=60)ticks+=`<i style="--a:${m/p.minutes*100}%">${clock(m)}</i>`;
 return `<ol class="tape">${li}</ol><div class="axis" aria-hidden="true">${ticks}</div>`;
}
if(typeof document!=='undefined'){
 const box=document.querySelector('#plan'),form=document.querySelector('#choose'),plans=JSON.parse(document.querySelector('#plans').textContent);
 form.hidden=false;
 form.addEventListener('change',()=>{const v=new FormData(form),p=plans[v.get('h')+v.get('e')];box.querySelector('.tapebox').innerHTML=tape(p);document.querySelector('#says').innerHTML=sentence(p)});
 form.dispatchEvent(new Event('change'));
}
