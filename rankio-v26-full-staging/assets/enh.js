(()=>{
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const io=new IntersectionObserver(es=>es.forEach(({isIntersecting,target:t})=>{if(!isIntersecting)return;io.unobserve(t);t.classList.add('on');
if(!calm){const i=[...t.parentNode.children].indexOf(t);t.animate([{opacity:0,transform:'translateY(30px)'},{opacity:1,transform:'none'}],{duration:750,delay:Math.min(i,5)*90,easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards'})}}));
document.querySelectorAll('main :is(h1,h2,h3,p,li,details,form,.kc,.ks)').forEach(e=>{if(!e.closest('.ghero,details p,form p,form li'))io.observe(e)});
})();
