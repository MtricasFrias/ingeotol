/* El Tolima en relieve: la película gira sola o con el dedo, y cada estudio se dibuja encima con la misma cámara con la que se hizo. */
(() => {
  const M = $('.mapa'); if (!M || typeof RELIEVE === 'undefined') return;
  const { cam: K, mun, est, tipos } = RELIEVE, caja = $('.relieve', M), V = $('video', M), C = $('canvas', M), g = C.getContext('2d'), lista = $('select', M), D = $('.mapa-d', M), FPS = 24, POR = 3, G = Math.PI / 180, ca = Math.cos(K.alt * G), sa = Math.sin(K.alt * G), F = K.lente / 36, m = K.mira;
  const de = mun.map((_, i) => est.filter(e => e[0] === i)), orden = mun.map((_, i) => i).filter(i => de[i].length).sort((a, b) => de[b].length - de[a].length);
  let act = orden[0], antes = act, desde = 0, vivo = false, bucle = false, lleva = null, sigue = 0, paso = 0, turno = 0, W = 0, H = 0;
  const angulo = () => { const n = (V.duration || (K.n - 1) * POR * 2 / FPS) * FPS / 2, f = V.currentTime * FPS; return (K.a0 + K.paso / POR * (f <= n ? f : 2 * n - f)) * G };
  let c = 1, s = 0; const P = (x, y, z) => { const u = (x * c - y * s) / 1000 - m[0], v = (x * s + y * c) / 1000 - m[1], w = z / 1000 - m[2], d = K.dist + v * ca - w * sa; return [(.5 + F * u / d) * W, H / 2 - F * (v * sa + w * ca) / d * W, d] };
  const borde = (i, z) => { const q = mun[i][1]; g.beginPath(); for (let k = 0; k < q.length; k += 3) { const [x, y] = P(q[k], q[k + 1], q[k + 2] + z); g.lineTo(x, y) } g.closePath() };
  const pinta = () => {
    const r = caja.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2), a = angulo(), t = performance.now(); W = r.width; H = r.height; c = Math.cos(a); s = Math.sin(a); if (C.width !== Math.round(W * d)) { C.width = Math.round(W * d); C.height = Math.round(H * d) } g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, W, H);
    const k = entre(0, 1, (t - desde) / 700), e = 1 - (1 - k) ** 4, u = entre(.6, 1.15, W / 1100); g.lineJoin = g.lineCap = 'round'; borde(act, 12); g.fillStyle = `rgb(190 232 138 / ${.42 * e})`; g.fill(); g.lineWidth = 2.2 * u; g.strokeStyle = `rgb(255 255 255 / ${.95 * e})`; g.stroke();
    est.map((q, n) => [q, n, P(q[3], q[4], q[5])]).sort((a, b) => b[2][2] - a[2][2]).forEach(([q, n, b]) => { const si = q[0] === act, no = q[0] === antes && !si, n0 = si ? de[act].indexOf(q) : 0, k2 = si ? 1 - (1 - entre(0, 1, (t - desde - n0 * 26) / 650)) ** 3 : no ? 1 - e : 0, [x, y] = P(q[3], q[4], q[5] + 110 + 620 * k2); g.beginPath(); g.moveTo(b[0], b[1]); g.lineTo(x, y); g.lineWidth = (si ? 2.4 : 1.3) * u; g.strokeStyle = si ? '#f8faf9' : 'rgb(248 250 249 / .75)'; g.stroke(); g.beginPath(); g.arc(x, y, (si ? 5.6 : 2.9) * u, 0, 7); g.fillStyle = si ? '#74a83f' : '#f8faf9'; g.fill(); g.lineWidth = 1.4 * u; g.strokeStyle = '#0f262e'; g.stroke() });
  };
  const elige = (i, suyo) => {
    if (i !== act || !desde) { antes = act; act = i; desde = performance.now() } if (suyo) turno = performance.now() + 14000; lista.value = i; const L = de[i], T = tipos.map((n, k) => [L.filter(e => e[2] === k).length, n]).filter(x => x[0]).sort((a, b) => b[0] - a[0]).slice(0, 4);
    $('h3', D).textContent = mun[i][0]; $('b', D).textContent = L.length; $('span', D).textContent = L.length === 1 ? 'estudio' : 'estudios'; $('ul', D).replaceChildren(...T.map(([n, x]) => { const l = document.createElement('li'), b = document.createElement('b'); b.textContent = n; l.append(b, ' ' + x); return l })); if (QUIETO) pinta();
  };
  const late = t => { if (!vivo) { bucle = false; return } requestAnimationFrame(late); if (t > turno) { paso = (paso + 1) % Math.min(14, orden.length); elige(orden[paso]); turno = t + 4600 } if (!lleva && t > sigue && V.paused) V.play().catch(() => { }); pinta() };
  orden.slice().sort((a, b) => mun[a][0].localeCompare(mun[b][0], 'es')).forEach(i => lista.add(new Option(mun[i][0], i))); lista.addEventListener('change', () => elige(+lista.value, true));
  // con el dedo o el ratón se gira; un toque corto escoge el municipio más cercano
  caja.addEventListener('pointerdown', e => { lleva = { x: e.clientX, y: e.clientY, t: V.currentTime * FPS, va: false } });
  addEventListener('pointermove', e => { if (!lleva) return; const n = V.duration * FPS / 2, dx = e.clientX - lleva.x; if (!lleva.va && Math.abs(dx) < 6) return; if (!lleva.va) { lleva.va = true; lleva.t = lleva.t <= n ? lleva.t : 2 * n - lleva.t; V.pause() } if (!V.seeking) V.currentTime = entre(0, n - 1, lleva.t + dx / W * n * .9) / FPS });
  addEventListener('pointerup', e => { if (!lleva) return; if (!lleva.va) { const r = caja.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, q = est.map(q => { const [a, b] = P(q[3], q[4], q[5] + 110); return [Math.hypot(a - x, b - y), q[0]] }).sort((a, b) => a[0] - b[0])[0]; if (q[0] < 44) elige(q[1], true) } else sigue = performance.now() + 2500; lleva = null }); addEventListener('pointercancel', () => { lleva = null });
  let puesto = false; mira(caja, si => { if (si && !puesto) { puesto = true; V.src = `video/relieve${matchMedia('(max-width: 760px)').matches ? '-m' : ''}.mp4`; V.load() } }, { rootMargin: '700px 0px' });
  elige(act); mira(caja, si => { vivo = si && !QUIETO; if (!si) V.pause(); else if (QUIETO) pinta(); else if (!bucle) { bucle = true; turno = performance.now() + 4600; requestAnimationFrame(late) } }, { threshold: .2 });
})();
