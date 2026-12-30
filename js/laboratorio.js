/* El suelo por dentro: cada caso corre solo por capítulos, baja hasta los granos, dibuja encima las fuerzas que calculó la simulación
   y al final pregunta qué habría hecho el visitante. Los datos vienen de granos.js; los textos, del HTML. */
(() => {
  const L = $('.lab'); if (!L || typeof GRANOS === 'undefined') return;
  const CPS = 24, vista = $('.vista', L), base = $('.base', L), alt = $('.alt', L), lienzo = $('canvas', L), g = lienzo.getContext('2d'), nombre = $('.nombre', L), grano = $('.grano', L), escala = $('.escala', L), medida = $('.medida', L), corre = $('.corre', L), verF = $('.ver-fuerzas', L);
  const temas = $$('.temas button', L), casos = new Map(), chico = matchMedia('(max-width: 760px)'), ruta = v => `video/${v}${chico.matches ? '-m' : ''}.mp4`;
  let E, i = 0, desde = 0, modo = 'corre', vivo = false, quieto = QUIETO, fuerzas = false, brillo = 0, toque = null, solo = 0, cerca = false, bucle = false;
  const bytes = s => Uint8Array.from(atob(s), c => c.charCodeAt(0)), dos = s => new Uint16Array(bytes(s).buffer), mezcla = (a, b, t) => a + (b - a) * t;
  const prepara = id => {
    if (casos.has(id)) return casos.get(id);
    const guion = $('#guion-' + id), D = GRANOS[id], R = D.red, caps = $$(':scope > li', guion), golpes = caps.flatMap((c, n) => $$('[data-f]', c).map(p => ({ p, n, f: +p.dataset.f, lee: 500 + 48 * p.textContent.length })));
    const c = { ...D, id, guion, caps, golpes, R, pos: dos(R.pos), par: dos(R.par), fue: bytes(R.fue), rad: bytes(R.rad), nf: R.serie.length };
    caps.forEach((li, n) => $('button', li).addEventListener('click', () => capitulo(n)));
    $$('.salidas button', guion).forEach(b => b.addEventListener('click', () => elige(b)));
    $('[data-otra]', guion).addEventListener('click', pregunta); $('[data-leccion]', guion).addEventListener('click', leccion);
    $('[data-sigue]', guion)?.addEventListener('click', e => { cambia(e.target.dataset.sigue); $('.mesa', L).scrollIntoView({ behavior: QUIETO ? 'instant' : 'smooth', block: 'center' }) });
    casos.set(id, c); return c;
  };
  const cuadro = () => base.currentTime * CPS, va = f => { base.currentTime = (f + .4) / CPS };
  const abre = n => E.caps.forEach((c, k) => { c.classList.toggle('abierto', k === n); $('button', c).setAttribute('aria-expanded', k === n); if (k !== n) c.style.setProperty('--p', k < n ? 1 : 0) });
  const quita = () => { clearTimeout(solo); vista.classList.remove('nombra', 'con-alt'); L.classList.remove('pide'); alt.pause() };
  const dice = () => {
    const b = E.golpes[i], n = b.p.dataset.nombre; abre(b.n); E.golpes.forEach((x, k) => x.p.classList.toggle('ya', k === i || QUIETO));
    if (n) nombre.textContent = n; vista.classList.toggle('nombra', !!n); if ('fuerzas' in b.p.dataset) pon(true); desde = performance.now();
  };
  const pon = si => { fuerzas = si; verF.setAttribute('aria-pressed', si) };
  const carga = () => { const s = ruta('caso-' + E.id); if (cerca && !base.src.endsWith(s)) { base.src = s; base.setAttribute('aria-label', E.guion.dataset.desc); base.load() } };
  const estado = () => { corre.setAttribute('aria-pressed', quieto); corre.setAttribute('aria-label', quieto ? 'Seguir' : 'Pausar') };
  // capítulos: los de la película se corren; los dos últimos son la pregunta y la enseñanza
  const capitulo = n => {
    if (n === 3) return pregunta(); if (n === 4) return leccion();
    quita(); carga(); modo = 'corre'; toque = null; if (n < 1) pon(false); i = E.golpes.findIndex(b => b.n === n);
    if (QUIETO) { while (E.golpes[i + 1]?.n === n) i++; const s = E.golpes[i + 1]; va(s ? s.f - 1 : E.t.total - 2) } else { va(E.golpes[i].f); quieto = false; estado() }
    dice(); anda();
  };
  const cambia = id => {
    quita(); base.pause(); E = prepara(id); temas.forEach(t => t.setAttribute('aria-selected', t.id === id)); { const t = temas.find(t => t.id === id), f = t.parentElement; if (f.scrollWidth > f.clientWidth) f.scrollTo({ left: f.scrollLeft + t.getBoundingClientRect().left - f.getBoundingClientRect().left - 20, behavior: QUIETO ? 'auto' : 'smooth' }) } $$('.guion', L).forEach(x => x.hidden = x !== E.guion); $$('.res, .guion .botones', E.guion).forEach(x => x.hidden = true);
    medida.lastChild.textContent = E.guion.dataset.medida; carga(); capitulo(0);
  };
  const pregunta = () => {
    quita(); modo = 'pide'; base.pause(); abre(3); L.classList.add('pide'); $$('.res, .botones', E.guion).forEach(x => x.hidden = true); nombre.textContent = '';
    if (!QUIETO) solo = setTimeout(() => vivo && elige($('[data-bien]', E.guion), true), 22000);      // si nadie elige, se muestra la salida buena
  };
  const elige = (b, sola) => {
    clearTimeout(solo); const v = b.dataset.v, img = $('img', b); b.classList.add('visto');
    const pasa = () => { L.classList.remove('pide'); modo = 'sale'; E.sale = { b, sola, v: v ? alt : base }; if (v) { alt.src = ruta(v); alt.load(); vista.classList.add('con-alt') } else { vista.classList.remove('con-alt'); va(E.t.falla) } if (QUIETO && v) alt.addEventListener('loadedmetadata', () => { alt.currentTime = alt.duration - .1 }, { once: true }); else E.sale.v.play().catch(() => { }) };
    if (!document.startViewTransition || QUIETO) return pasa();
    img.style.viewTransitionName = 'salida'; document.startViewTransition(() => { img.style.viewTransitionName = ''; vista.style.viewTransitionName = 'salida'; pasa() }).finished.finally(() => { vista.style.viewTransitionName = '' });      // la foto elegida crece hasta volverse la película
  };
  const resultado = () => { const { b, sola } = E.sale; modo = 've'; $(`[data-r="${b.dataset.s}"]`, E.guion).hidden = false; $('.guion:not([hidden]) .botones', L).hidden = false; if (sola) solo = setTimeout(leccion, 9000) };
  const leccion = () => {
    quita(); modo = 'fin'; base.pause(); abre(4); const v = $('[data-bien]', E.guion).dataset.v; vista.classList.add('con-alt'); if (!alt.src.endsWith(ruta(v))) { alt.src = ruta(v); alt.load() }
    if (QUIETO) alt.addEventListener('loadedmetadata', () => { alt.currentTime = alt.duration - .1 }, { once: true }); else { if (alt.ended) alt.currentTime = 0; alt.play().catch(() => { }) }
  };
  // el reloj: la película avanza hasta la frase siguiente y espera a que se alcance a leer la anterior
  const late = () => {
    if (!vivo) { bucle = false; return } requestAnimationFrame(late); pinta();
    if (modo === 'sale') { const v = E.sale.v, a = v === base ? E.t.falla / CPS : 0, d = v === base ? (E.t.total - 2) / CPS : v.duration; if (!v.seeking && (QUIETO || v.ended || v.currentTime > a + (d - a) * .62)) resultado(); return }
    if (modo === 've' && E.sale.v === base && base.currentTime > (E.t.total - 2) / CPS) base.pause();
    if (modo !== 'corre' || quieto || base.seeking || base.readyState < 2) return;
    const f = cuadro(), b = E.golpes[i], s = E.golpes[i + 1], tope = s ? s.f : E.t.total - 2, falta = b.lee - (performance.now() - desde);
    if (f >= tope - 1.3) { if (falta > 0) return base.pause(); if (!s) return pregunta(); i++; dice() } else base.playbackRate = b.n === 1 ? 1 : entre(.55, 1, (tope - f) / CPS * 1000 / Math.max(falta, 1));
    if (base.paused) base.play().catch(() => { quieto = true; estado() });
  };
  const anda = () => { if (!bucle && vivo) { bucle = true; requestAnimationFrame(late) } };
  const pinta = () => {
    const f = cuadro(), T = E.t, R = E.R, w = vista.clientWidth, h = vista.clientHeight, d = Math.min(devicePixelRatio || 1, 2), s = Math.max(w / 1600, h / 900), ox = (w - 1600 * s) / 2, oy = (h - 900 * s) / 2;
    if (lienzo.width !== Math.round(w * d) || lienzo.height !== Math.round(h * d)) { lienzo.width = Math.round(w * d); lienzo.height = Math.round(h * d) }
    g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h); const peli = modo === 'corre', dentro = peli && f >= T.granos && f < T.sube - .5; vista.classList.toggle('dentro', dentro); vista.classList.toggle('peli', peli); verF.hidden = !dentro;
    if (peli) { const n = E.golpes[i].n, a = E.golpes.find(b => b.n === n).f, z = E.golpes.find(b => b.n === n + 1)?.f ?? T.total; E.caps[n].style.setProperty('--p', entre(0, 1, (f - a) / (z - a)).toFixed(3)) }
    // escala: una barra que siempre mide un número redondo
    const an = !peli ? 0 : f < T.baja ? E.real[0] : f < T.granos ? E.ancho[Math.min(E.ancho.length - 1, Math.floor(f - T.baja))] : f < T.sube ? E.real[1] : f < T.falla ? E.real[0] * (E.real[1] / E.real[0] || 1) ** (1 - (f - T.sube) / (T.falla - T.sube)) : E.real[0]; escala.classList.toggle('va', an > 0);
    if (an > 0) { const m = 130 * an / (1600 * s), p = 10 ** Math.floor(Math.log10(m)), n = [5, 2, 1].find(x => x * p <= m) * p; escala.firstChild.style.width = n / an * 1600 * s + 'px'; escala.lastChild.textContent = n >= .99 ? Math.round(n) + ' m' : n >= .0099 ? Math.round(n * 100) + ' cm' : Math.round(n * 1000) + ' mm' }
    brillo += ((dentro && fuerzas ? 1 : 0) - brillo) * .09; if (!dentro) { grano.hidden = true; toque = null; if (brillo < .02) return }
    const k = entre(0, (E.nf - 1.001) * R.pf, f - T.granos + T.g0 - R.g0), a = k / R.pf, a0 = Math.floor(a), am = a - a0, b = k / R.pp, b0 = Math.floor(b), bm = b - b0, b1 = Math.min(b0 + 1, E.pos.length / 2 / R.g - 1);
    const X = n => ox + (mezcla(E.pos[(b0 * R.g + n) * 2], E.pos[(b1 * R.g + n) * 2], bm) / 65535 * 1.2 - .1) * 1600 * s, Y = n => oy + (mezcla(E.pos[(b0 * R.g + n) * 2 + 1], E.pos[(b1 * R.g + n) * 2 + 1], bm) / 65535 * 1.2 - .1) * 900 * s, F = c => mezcla(E.fue[c * E.nf + a0], E.fue[c * E.nf + a0 + 1], am) / 255;
    if (brillo > .02) {      // la red de fuerzas: el grosor es la fuerza y los trazos bajan por donde baja el peso
      const G = [[], [], [], [], []]; for (let c = 0; c < R.c; c++) { const q = F(c); if (q > .1) G[Math.min(4, Math.floor(q * 5))].push(c) }
      g.lineCap = 'round'; const traza = (L, q) => { g.beginPath(); for (const c of L) { let p = E.par[c * 2], r = E.par[c * 2 + 1]; if (Y(p) > Y(r)) [p, r] = [r, p]; g.moveTo(X(p), Y(p)); g.lineTo(X(r), Y(r)) } g.lineWidth = q; g.stroke() }, u = Math.max(.6, s * 1.25);
      G.forEach((L, n) => { const q = (1 + n * 1.75) * u; g.globalAlpha = brillo * .5; g.strokeStyle = '#0b1d18'; traza(L, q + 2.4 * u); g.globalAlpha = brillo * (.55 + n * .1); g.strokeStyle = '#bfe88a'; traza(L, q) });
      g.setLineDash([5 * u, 16 * u]); g.lineDashOffset = -performance.now() / 34 * u; g.strokeStyle = '#fbfff2'; G.slice(2).forEach((L, n) => { g.globalAlpha = brillo * .95; traza(L, (1.6 + n * 1.2) * u) }); g.setLineDash([]); g.globalAlpha = 1;
    }
    if (toque) {
      if (toque.n === undefined) { let m = 1e9; for (let n = 0; n < R.g; n++) { const q = (X(n) - toque.x) ** 2 + (Y(n) - toque.y) ** 2; if (q < m) m = q, toque.n = n } if (m > (90 * s) ** 2) toque = null }
      if (toque) { const n = toque.n, x = X(n), y = Y(n), V = []; for (let c = 0; c < R.c; c++) if ((E.par[c * 2] === n || E.par[c * 2 + 1] === n) && F(c) > .12) V.push(E.par[c * 2] === n ? E.par[c * 2 + 1] : E.par[c * 2]);
        g.lineWidth = 3; g.strokeStyle = '#fff'; g.shadowColor = '#0b1d18'; g.shadowBlur = 8; g.beginPath(); g.arc(x, y, E.rad[n] / 255 * R.rmax * 1600 * s, 0, 7); g.stroke(); g.lineWidth = 2; for (const m of V) { g.beginPath(); g.arc(X(m), Y(m), 5, 0, 7); g.fillStyle = '#fff'; g.fill() } g.shadowBlur = 0;
        grano.hidden = false; grano.textContent = V.length ? `En contacto con ${V.length}` : 'Ya no toca a ninguno'; grano.style.transform = `translate(${entre(8, w - 210, x + 26).toFixed(0)}px, ${entre(8, h - 60, y - 58).toFixed(0)}px)` }
    } else grano.hidden = true;
    const S = R.serie, v = mezcla(S[a0], S[a0 + 1], am), gra = E.guion.dataset.unidad === '°'; medida.firstChild.textContent = gra ? v.toFixed(1).replace('.', ',') + '°' : Math.round(v) + ' %';
    const mx = medida.offsetLeft, my = medida.offsetTop - 12, mw = medida.offsetWidth, top = Math.max(...S), alto = 46; g.beginPath(); for (let n = 0; n <= a0 + 1; n++) { const q = Math.min(n, a); g.lineTo(mx + q / (E.nf - 1) * mw, my - (n > a ? v : S[n]) / top * alto) } g.lineWidth = 2.5; g.strokeStyle = '#f1f5f3'; g.shadowColor = '#0b1d18'; g.shadowBlur = 6; g.stroke(); g.beginPath(); g.arc(mx + a / (E.nf - 1) * mw, my - v / top * alto, 5, 0, 7); g.fillStyle = '#bfe88a'; g.fill(); g.shadowBlur = 0;
  };
  temas.forEach(t => t.addEventListener('click', () => cambia(t.id)));
  corre.addEventListener('click', () => { quieto = !quieto; estado(); if (quieto) base.pause(); else if (modo !== 'corre') capitulo(0) });
  verF.addEventListener('click', () => pon(!fuerzas));
  const toca = e => { if (!vista.classList.contains('dentro') || e.target.closest('button')) return; const r = vista.getBoundingClientRect(); toque = { x: e.clientX - r.left, y: e.clientY - r.top } };
  vista.addEventListener('pointerdown', toca); vista.addEventListener('pointermove', e => e.pointerType === 'mouse' && toca(e)); vista.addEventListener('pointerleave', () => { toque = null });
  const abierto = () => temas.find(t => t.id === location.hash.slice(1)); addEventListener('hashchange', () => { const t = abierto(); if (t) { cambia(t.id); $('.mesa', L).scrollIntoView({ block: 'center' }) } });
  E = prepara((abierto() || temas[0]).id); cambia(E.id); estado(); if (QUIETO) quieto = true;
  mira(vista, si => { if (si && !cerca) { cerca = true; cambia(E.id) } }, { rootMargin: '900px 0px' });
  mira(vista, si => { vivo = si; if (si) { if (modo === 'pide' && !QUIETO) pregunta(); anda() } else { base.pause(); alt.pause(); clearTimeout(solo) } }, { threshold: .35 });
})();
