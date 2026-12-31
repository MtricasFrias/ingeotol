/* Proyectos: cada bloque de terreno se cuenta solo en tres tiempos. Se puede tocar un tiempo, una capa o la pausa. */
$$('.proy').forEach(p => {
  const v = $('video', p), D = BLOQUES[p.id], F = D.paradas.map(n => n / D.v), li = $$('.tiempos li', p), rot = $$('.rotulo', p), boton = $('.proy-pausa', p), capas = $$('[data-capa]', $('.capa-d', p)); let i = 0, reloj = 0, dentro = false, alto = false, fin = false;
  const cuadro = () => Math.min(v.currentTime * D.v, D.n - 1), pinta = () => {
    const n = cuadro(), k = Math.min(n / 4, D.m[rot[0].dataset.m].p.length / 2 - 1.001), a = Math.floor(k), w = v.clientWidth, h = v.clientHeight;
    const puestos = []; [...rot].sort((a, b) => b.matches('.capa') - a.matches('.capa') || D.m[b.dataset.m].p[2 * Math.floor(k) + 1] - D.m[a.dataset.m].p[2 * Math.floor(k) + 1]).forEach(r => { const m = D.m[r.dataset.m], si = n >= m.de - .5 && n <= m.a + .5 && (i === 1 || !r.matches('.capa')); r.classList.toggle('ve-r', si); if (!si) return; const corte = Math.hypot(m.p[2 * a + 2] - m.p[2 * a], m.p[2 * a + 3] - m.p[2 * a + 1]) > 6, f = corte ? +(n > D.paradas[0] + .5) : k - a, q = j => m.p[2 * a + j] + (m.p[2 * a + 2 + j] - m.p[2 * a + j]) * f, x = q(0), an = r.ancho ||= r.offsetWidth, al = r.alto ||= r.offsetHeight, vira = !r.matches('.capa') && x * w / 100 + an + 30 > w, x0 = entre(3, Math.max(3, w - an - 3), x * w / 100 + (r.matches('.capa') ? 0 : vira ? -an - 24 : 24)), yb = q(1) * h / 100 - al / 2, choca = y => puestos.some(c => x0 < c[2] + 4 && x0 + an > c[0] - 4 && y < c[3] + 3 && y + al > c[1] - 3), y0 = Math.max(2, yb + (al + 4) * ([0, -.5, -1, -1.5, -2, -3, .5, 1, 1.5, 2].find(k => !choca(yb + (al + 4) * k)) ?? 0)); puestos.push([x0, y0, x0 + an, y0 + al]); r.classList.toggle('vira', vira); r.style.transform = `translate(${x0 - (r.matches('.capa') ? 0 : vira ? -24 : 24)}px, ${y0}px)` });
    const t0 = i ? F[i - 1] : 0; li.forEach((l, j) => l.style.setProperty('--av', j < i ? 1 : j > i ? 0 : entre(0, 1, (v.currentTime - t0) / (F[i] - t0))));
  };
  const estado = x => { boton.dataset.e = x; boton.setAttribute('aria-label', { corre: 'Pausar', pausa: 'Continuar', fin: 'Repetir' }[x]) };
  const marca = () => li.forEach((l, j) => { l.classList.toggle('ahora', j === i); $('button', l).setAttribute('aria-expanded', j === i) });
  const carga = () => { if (!v.src) { v.src = 'chico' in v.dataset && innerWidth < 760 ? v.dataset.src.replace('.mp4', '-m.mp4') : v.dataset.src; v.load() } };
  const lee = () => 1400 + 300 * $('p', li[i]).textContent.split(' ').length;
  const llega = () => { if (v.paused || v.currentTime < F[i] - .03) return; v.pause(); if (v.currentTime > F[i] + .15) v.currentTime = F[i]; if (i > 1) { fin = true; p.classList.add('fin'); estado('fin') } else if (!alto) reloj = setTimeout(() => va(i + 1), lee()) };
  const cuida = () => { pinta(); llega(); if (!v.paused) (v.requestVideoFrameCallback ? f => v.requestVideoFrameCallback(f) : requestAnimationFrame)(cuida) }; v.addEventListener('timeupdate', () => { if (!v.paused) { pinta(); llega() } });
  const corre = () => { clearTimeout(reloj); carga(); estado('corre'); v.play().then(cuida).catch(() => estado('pausa')) };
  const va = (k, tocado) => {
    clearTimeout(reloj); carga(); i = k; fin = false; if (tocado) alto = false; marca(); if (k !== 1) capa('');
    if (QUIETO) { v.currentTime = F[k]; v.addEventListener('seeked', pinta, { once: true }); p.classList.toggle('fin', k > 1); return }
    const t = k ? F[k - 1] + .02 : 0; if (Math.abs(v.currentTime - t) > .12) v.currentTime = t; corre();
  };
  const capa = k => { capas.forEach(c => c.hidden = c.dataset.capa !== k); rot.forEach(r => r.matches('.capa') && r.setAttribute('aria-pressed', r.dataset.m === k)) };
  li.forEach((l, j) => $('button', l).addEventListener('click', () => va(j, true)));
  rot.forEach(r => r.matches('.capa') && r.addEventListener('click', () => { alto = true; clearTimeout(reloj); if (i !== 1) { i = 1; marca() } capa(r.dataset.m); if (v.paused) estado('pausa') }));
  boton.addEventListener('click', () => { if (fin) return va(0, true); if (!v.paused) { v.pause(); alto = true; return estado('pausa') } alto = false; clearTimeout(reloj); v.currentTime >= F[i] - .05 ? va(Math.min(i + 1, 2), true) : corre() });
  mira(p, si => si && carga(), { rootMargin: '70%' });
  mira($('.proy-v', p), si => { dentro = si; clearTimeout(reloj); if (!si) { v.pause(); return } if (fin || alto) return; if (QUIETO) return pinta(); v.currentTime >= F[i] - .05 ? reloj = setTimeout(() => va(Math.min(i + 1, 2)), 900) : corre() }, { threshold: .55 });
  addEventListener('resize', () => { rot.forEach(r => r.ancho = r.alto = 0); pinta() }); v.addEventListener('loadeddata', pinta); estado(QUIETO ? 'pausa' : 'corre');
});
