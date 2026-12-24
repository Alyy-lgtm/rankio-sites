(()=>{const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{threshold:.2});
document.querySelectorAll('.up,.steps').forEach(n=>io.observe(n));
})();
