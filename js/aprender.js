/* Aprender: una sola pantalla que muestra la película de la pregunta que se está leyendo. */
(() => {
  const P = $$('.pregunta'), M = $$('.pantalla-e > *'), pie = $('.pie-e'), ir = $('a', pie); let va = null, cerca = false;
  const corre = () => M.forEach(m => { if (!m.play) return; if (cerca && m.dataset.e === va) { if (!m.src) m.src = m.dataset.src; if (!QUIETO) m.play().catch(() => { }) } else m.pause() });
  const pon = p => { if (va === p.id) return; va = p.id; M.forEach(m => m.classList.toggle('activa', m.dataset.e === va)); P.forEach(q => q.classList.toggle('leyendo', q === p)); $('b', pie).textContent = p.dataset.nombre; ir.hidden = !p.dataset.ir; if (p.dataset.ir) { ir.href = p.dataset.ir; ir.textContent = p.dataset.ir.startsWith('index') ? 'Abrir la simulación' : 'Ver el proyecto' } corre() };
  const franja = matchMedia('(max-width: 860px)').matches ? '-64% 0px -34% 0px' : '-48% 0px -48% 0px';
  const ob = new IntersectionObserver(E => E.forEach(e => { if (e.isIntersecting) pon(e.target) }), { rootMargin: franja }); P.forEach(p => ob.observe(p));
  new IntersectionObserver(E => { cerca = E[0].isIntersecting; corre() }, { rootMargin: '160px' }).observe($('.lectura')); pon(P[0]);
})();
