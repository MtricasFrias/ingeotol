/* Simulaciones: cada escena corre por tramos. Un toque la lleva hasta el siguiente corte; si nadie toca, arranca sola. */
$$('.escena').forEach(e => {
  const V = $$('video', e), boton = $('.accion', e), otra = $('.otra', e), etiqueta = $('span', boton); let v = V[0], i = 0, solo = 0, tocado = false;
  const cortes = v => v.dataset.cortes.split(' ').map(Number), frases = () => $$(`[data-t][data-v="${V.indexOf(v)}"]`, e);
  const dice = () => { const t = v.currentTime + .02; let ult = null; $$('[data-t]', e).forEach(f => f.classList.remove('ahora')); for (const f of frases()) if (t >= +f.dataset.t) ult = f; ult?.classList.add('ahora') };
  const estado = x => { e.dataset.estado = x; const C = cortes(v), fin = i >= C.length; boton.hidden = x === 'corre' && C.length === 1; etiqueta.textContent = fin ? 'Repetir' : boton.dataset.t; if (otra) otra.hidden = !(fin && x === 'fin' && v === V[0]) };
  const carga = v => { if (!v.src) { v.src = v.dataset.src; v.load() } };
  const cuida = () => { dice(); if (v.paused) return; const C = cortes(v); if (v.currentTime >= C[i - 1] - .02) { v.pause(); estado(i >= C.length ? 'fin' : 'pausa'); if (!tocado && i < C.length) solo = setTimeout(avanza, 1500); return } (v.requestVideoFrameCallback ? f => v.requestVideoFrameCallback(f) : requestAnimationFrame)(cuida) };
  const avanza = () => {
    clearTimeout(solo); carga(v); const C = cortes(v); if (i >= C.length) { i = 0; v.currentTime = 0 }
    if (QUIETO) { i = C.length; v.currentTime = C.at(-1) - .05; v.addEventListener('seeked', () => { dice(); estado('fin') }, { once: true }); return }
    i++; estado('corre'); v.play().then(cuida).catch(() => { i--; estado('pausa') });
  };
  boton.addEventListener('click', () => { tocado = true; if (v !== V[0] && i >= cortes(v).length) { cambia(V[0]); return avanza() } avanza() });
  const cambia = n => { v.pause(); v = n; carga(v); i = 0; v.currentTime = 0; V.forEach(x => x.classList.toggle('activo', x === n)) };
  otra?.addEventListener('click', () => { tocado = true; cambia(V[1]); avanza(); boton.focus() });
  mira(e, si => { if (si) V.forEach(carga) }, { rootMargin: '80%' });
  mira(e, si => { clearTimeout(solo); if (si && !tocado && !QUIETO && i < cortes(v).length) solo = setTimeout(avanza, i ? 700 : 2600); if (!si) { v.pause(); if (e.dataset.estado === 'corre') { i--; estado('pausa') } } }, { threshold: .6 });
  estado('inicio'); dice();
});
