document.addEventListener('DOMContentLoaded',()=>{
  const loader=document.querySelector('.loader');
  const reveal=()=>document.querySelectorAll('.reveal').forEach(el=>el.classList.add('visible'));
  if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.08});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el))}else reveal();
  setTimeout(()=>loader?.classList.add('hide'),250);
});
window.addEventListener('load',()=>document.querySelector('.loader')?.classList.add('hide'));
