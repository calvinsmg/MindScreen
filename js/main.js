document.addEventListener('DOMContentLoaded',()=>{
  const nav=document.querySelector('.nav-wrap'), menu=document.querySelector('.menu-toggle'), links=document.querySelector('.nav-links'), top=document.querySelector('.to-top');
  const year=document.querySelector('#year'); if(year) year.textContent=new Date().getFullYear();
  menu?.addEventListener('click',()=>{const open=links.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));document.body.classList.toggle('no-scroll',open)});
  links?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{links.classList.remove('open');document.body.classList.remove('no-scroll')}));
  addEventListener('scroll',()=>{const max=document.documentElement.scrollHeight-innerHeight;const progress=document.querySelector('.progress');if(progress)progress.style.width=(max?scrollY/max*100:0)+'%';nav?.classList.toggle('scrolled',scrollY>8);top?.classList.toggle('visible',scrollY>550)},{passive:true});
  top?.addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));
  if(matchMedia('(pointer:fine)').matches&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const glow=document.createElement('div');glow.className='mouse-glow';document.body.append(glow);addEventListener('pointermove',e=>{glow.style.left=e.clientX+'px';glow.style.top=e.clientY+'px';glow.classList.add('active')},{passive:true});}
  const hero=document.querySelector('.hero');if(hero&&!matchMedia('(prefers-reduced-motion: reduce)').matches)addEventListener('scroll',()=>{const amount=Math.min(scrollY,700)*.045;hero.querySelectorAll('.hero-copy,.hero-visual').forEach((el,i)=>el.style.transform=`translateY(${amount*(i?-.6:.35)}px)`)},{passive:true});
});
