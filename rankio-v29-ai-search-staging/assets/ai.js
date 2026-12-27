(()=>{const s=document.querySelector('.aiq span');if(!s||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
const l=[s.textContent,'Who can fix a leaking roof this week?','What is the best skincare store for oily skin?'];let i=0;
setInterval(()=>{s.classList.add('out');setTimeout(()=>{s.textContent=l[++i%l.length];s.classList.remove('out')},500)},3200)})();
