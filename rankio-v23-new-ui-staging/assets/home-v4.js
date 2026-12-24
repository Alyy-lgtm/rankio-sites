(()=>{
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll('.up').forEach(n=>io.observe(n));
const hero=document.querySelector('.hero');
if(!still) hero.addEventListener('pointermove',e=>{const s=hero.querySelector('img').style;s.setProperty('--mx',(e.clientX/innerWidth-.5)*-18+'px');s.setProperty('--my',(e.clientY/innerHeight)*8+'px')});
const cards=[...document.querySelectorAll('.cards article')],hl=document.querySelector('.hl'); let i=0,hold=0;
function go(n){i=(n+3)%3;const col=matchMedia('(max-width:760px)').matches;hl.style.transform=col?`translateY(${i*100}%)`:`translateX(${i*100}%)`;cards.forEach((c,j)=>c.classList.toggle('sel',j===i))}
const pick=n=>{hold=Date.now()+8000;go(n)};
cards.forEach((c,j)=>c.addEventListener('click',()=>pick(j)));
document.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>pick(i+ +b.dataset.go)));
if(!still) setInterval(()=>{if(Date.now()>hold)go(i+1)},3200);
addEventListener('resize',()=>go(i)); go(0);
})();
