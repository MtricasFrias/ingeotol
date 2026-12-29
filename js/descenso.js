/* Recorrido de la calle a la roca: corre solo, se detiene en cada capa para dejar leer y vuelve a empezar. Cualquier parada se puede tocar. */
(() => {
  const s = $('.film'), v = $('video', s), P = $$('.paso', s), B = $$('.paradas button:not(.film-pausa)', s), boton = $('.film-pausa', s), CPS = 24;
  const F = [0, ...P.map(p => +p.dataset.f)], LEE = [4600, ...P.map(p => 2300 + 38 * p.textContent.trim().length)];
  let k = 0, reloj = 0, vivo = false, quieto = QUIETO, anda = false;
  const parado = matchMedia('(max-aspect-ratio: 4/5)'), carga = () => { v.src = parado.matches ? v.dataset.parado : v.dataset.ancho; v.load() };
  const texto = n => { $('.titular', s).classList.toggle('ido', n !== 0); P.forEach((p, i) => p.classList.toggle('ahora', i + 1 === n)) };
  const espera = () => { clearTimeout(reloj); if (vivo && !quieto) reloj = setTimeout(() => va((k + 1) % F.length), LEE[k]) };
  const llega = () => { anda = false; texto(k); s.classList.remove('corta'); s.classList.add('posa'); espera() };
  // salto con un fundido: para devolverse, o si el navegador no deja correr el video
  const salta = () => { s.classList.add('corta'); setTimeout(() => { const fin = () => { v.removeEventListener('seeked', fin); clearTimeout(tope); llega() }, tope = setTimeout(fin, 900); v.addEventListener('seeked', fin); v.currentTime = Math.min(F[k] / CPS, (v.duration || 99) - .02) }, 420) };
  const sigue = () => { if (!anda) return; if (v.currentTime >= Math.min(F[k] / CPS, v.duration - .06) - .01) { v.pause(); return llega() } requestAnimationFrame(sigue) };
  const va = n => {
    clearTimeout(reloj); const antes = k; k = n; s.classList.remove('posa'); texto(-1); B.forEach((b, i) => b.setAttribute('aria-current', i === n));
    if (n <= antes || QUIETO || v.readyState < 2) { anda = false; v.pause(); return salta() }
    v.playbackRate = Math.min(4, n - antes > 1 ? 1.5 * (n - antes) : 1); anda = true; v.play().then(sigue).catch(() => { anda = false; salta() });
  };
  B.forEach((b, i) => b.addEventListener('click', () => i !== k && va(i)));
  boton.addEventListener('click', () => { quieto = !quieto; boton.setAttribute('aria-pressed', quieto); boton.setAttribute('aria-label', quieto ? 'Seguir el recorrido' : 'Pausar el recorrido'); quieto ? clearTimeout(reloj) : anda || espera() });
  v.addEventListener('loadeddata', () => { s.classList.add('lista'); if (k) v.currentTime = F[k] / CPS });
  parado.addEventListener('change', carga); carga();
  if (QUIETO) boton.hidden = true;
  mira(s, si => { vivo = si; if (!si) { clearTimeout(reloj); if (anda) { v.pause(); anda = false; v.currentTime = F[k] / CPS; llega() } } else if (!anda) { s.classList.add('posa'); espera() } }, { threshold: .4 });
})();
