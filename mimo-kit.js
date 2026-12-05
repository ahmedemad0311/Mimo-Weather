window.$=(s,r)=>(r||document).querySelector(s);window.$$=(s,r)=>[...(r||document).querySelectorAll(s)];
window.store={get(k,d){try{const v=localStorage.getItem('mimo:'+location.pathname+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem('mimo:'+location.pathname+k,JSON.stringify(v))}catch(e){}}};
window.toast=function(m){let t=$('#toasts');if(!t){t=document.createElement('div');t.id='toasts';document.body.appendChild(t)}const e=document.createElement('div');e.className='toast';e.textContent=m;t.appendChild(e);setTimeout(()=>{e.classList.add('out');setTimeout(()=>e.remove(),300)},2200)};
window.openModal=id=>$('#'+id).classList.add('open');window.closeModal=id=>$('#'+id).classList.remove('open');
document.addEventListener('click',e=>{if(e.target.classList&&e.target.classList.contains('modal'))e.target.classList.remove('open')});
window.rand=(a,b)=>Math.floor(Math.random()*(b-a+1))+a;window.fmt=n=>n.toLocaleString('en-US');
window.reveal=function(){const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.1});$$('.rev:not(.in)').forEach(e=>io.observe(e))};
window.countUp=function(el,to,ms=1200,pre='',suf=''){const t0=performance.now();(function f(t){const p=Math.min(1,(t-t0)/ms);el.textContent=pre+fmt(Math.round(to*(1-Math.pow(1-p,3))))+suf;if(p<1)requestAnimationFrame(f)})(t0)};
document.addEventListener('DOMContentLoaded',()=>{reveal();const g=document.createElement('div');g.className='glow';g.style.cssText='top:-160px;right:-120px';document.body.appendChild(g)});
