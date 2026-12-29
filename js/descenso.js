/* Recorrido de la calle a la roca: el avance de la página mueve la cámara del video. */
(() => {
  const s = $('.descenso'), v = $('video', s), P = $$('.paso', s), titulo = $('.titular', s), hondo = $('.hondo b', s), aguja = $('.hondo', s), CPS = 24;
  if (QUIETO) return;
  // profundidad que se ve en el centro de la imagen, por cuadro del video
  const Z = [[0, 4], [56, 2.1], [74, 0], [106, -.55], [137, -1.8], [193, -4.5], [236, -7.4], [264, -11.9]];
  const prof = f => { const i = Math.max(1, Z.findIndex(z => z[0] >= f)), [a, b] = [Z[i - 1], Z[i]]; return a[1] + (b[1] - a[1]) * entre(0, 1, (f - a[0]) / (b[0] - a[0])) };
  const parado = matchMedia('(max-aspect-ratio: 4/5)'); let act = 0, vivo = false, lista = false;
  const carga = () => { lista = false; v.src = parado.matches ? v.dataset.parado : v.dataset.ancho; v.load() };
  v.addEventListener('loadeddata', () => { lista = true; v.classList.add('listo'); v.play().then(() => v.pause()).catch(() => { }) });
  parado.addEventListener('change', carga); carga();
  const paso = () => {
    if (!vivo) return; requestAnimationFrame(paso);
    const r = s.getBoundingClientRect(), p = entre(0, 1, -r.top / (r.height - innerHeight)), meta = p * 264;
    act += (meta - act) * .16; if (Math.abs(meta - act) < .05) act = meta;
    if (lista && !v.seeking && Math.abs(v.currentTime - act / CPS) > .5 / CPS) v.currentTime = Math.min(act / CPS, v.duration - .03);
    titulo.classList.toggle('ido', act > 9); aguja.classList.toggle('ahora', act > 66);
    const z = prof(act); hondo.textContent = Math.max(0, -z).toFixed(1).replace('.', ',') + ' m'; aguja.style.setProperty('--z', entre(0, 1, -z / 12));
    for (const e of P) e.classList.toggle('ahora', act >= +e.dataset.de && act <= +e.dataset.a);
  };
  mira(s, si => { if (si && !vivo) { vivo = true; paso() } else if (!si) vivo = false });
})();
