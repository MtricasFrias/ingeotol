/* La prensa: tres muestras del mismo tamaño que fallan distinto. El número y la curva van pegados al cuadro del video. */
(() => {
  const S = $('#prensa'); if (!S) return;
  const B = $$('.muestras button', S), v = $('video', S), num = $('.fuerza b', S), c = $('.fuerza canvas', S), g = c.getContext('2d'), M = matchMedia('(max-width: 760px)').matches ? '-m' : '', FIN = 131, CPS = 24;
  // fuerza en kilos según el cuadro: la arcilla cede sin pico, la arena llega a un pico y pierde fuerza, la roca sube recta y se acaba
  const F = { arcilla: f => 11 * (1 - Math.exp(-Math.max(0, f - 12) / 26)), arena: f => f < 58 ? 96 * Math.sin(entre(0, 1, (f - 12) / 46) * Math.PI / 2) : 96 - 58 * entre(0, 1, (f - 58) / 16), roca: f => f < 86 ? 15000 * entre(0, 1, (f - 12) / 73) ** 1.12 : 0 }, TOPE = { arcilla: 11, arena: 96, roca: 15000 };
  let q = '', vivo = false, solo = true, reloj = 0, lazo = false;
  const pinta = f => {
    const w = c.clientWidth, h = c.clientHeight, d = Math.min(devicePixelRatio || 1, 2), x = f => 4 + f / FIN * (w - 16), y = k => h - 6 - k / TOPE[q] * (h - 20); if (c.width !== Math.round(w * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d) }
    g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h); g.strokeStyle = '#b9c6c3'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(2, h - 4); g.lineTo(w, h - 4); g.stroke();
    g.beginPath(); for (let k = 0; k <= f; k++) g.lineTo(x(k), y(F[q](k))); g.strokeStyle = '#183b4a'; g.lineWidth = 3.5; g.lineJoin = 'round'; g.stroke(); g.beginPath(); g.arc(x(f), y(F[q](f)), 6.5, 0, 7); g.fillStyle = '#74a83f'; g.fill();
    let k = 0; for (let i = 0; i <= f; i++) k = Math.max(k, F[q](i)); num.textContent = (k >= 1000 ? Math.round(k / 100) * 100 : Math.round(k)).toLocaleString('es-CO') + ' kg';
  };
  const late = () => { if (v.paused) { lazo = false; return } pinta(entre(0, FIN, v.currentTime * CPS)); requestAnimationFrame(late) };
  const anda = () => { if (!vivo || QUIETO) return; v.play().then(() => { if (!lazo) { lazo = true; requestAnimationFrame(late) } }).catch(() => { }) };
  const acaba = () => { pinta(FIN); const b = B.find(b => b.dataset.m === q); b.classList.add('visto'); clearTimeout(reloj); const s = B[B.indexOf(b) + 1]; if (solo && s && vivo) reloj = setTimeout(() => corre(s.dataset.m), 4200) };
  const corre = m => { clearTimeout(reloj); q = m; B.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.m === m))); v.pause(); v.poster = `img/prensa_${m}.webp`; v.src = `video/prensa_${m}${M}.mp4`; pinta(0); if (QUIETO) { v.addEventListener('loadeddata', () => { v.currentTime = v.duration - .05 }, { once: true }); v.load(); return acaba() } anda() };
  B.forEach(b => b.addEventListener('click', () => { solo = false; corre(b.dataset.m) })); v.addEventListener('ended', acaba);
  mira($('.banco', S), si => { vivo = si; if (!si) { v.pause(); clearTimeout(reloj) } else if (!q) corre('arcilla'); else if (v.ended) { if (solo) acaba() } else anda() }, { threshold: .35 });
})();
