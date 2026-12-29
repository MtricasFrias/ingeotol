/* Mapa con filtros y casos. La dirección admite #m=municipio y #caso=nombre, y solo si existen en los datos. */
(() => {
  const { municipios: M, estudios: E, tipos: T, servicios: V, fuera } = DATOS, f = { t: -1, s: -1, a: -1 }; let sel = -1;
  const pasa = (e, sin) => (sin === 't' || f.t < 0 || e[2] === f.t) && (sin === 's' || f.s < 0 || e[3].includes(f.s)) && (sin === 'a' || f.a < 0 || (f.a ? e[1] === f.a : e[1] < 2021));
  const plural = (n, a, b = a + 's') => `${n} ${n === 1 ? a : b}`;
  const mapa = MAPA($('#mapa'), { clic: i => { sel = sel === i ? -1 : i; pinta_() } });
  const barras = T.map((t, i) => { const b = nodo('button'); b.type = 'button'; b.append(nodo('span', t), nodo('b'), nodo('i')); b.addEventListener('click', () => { f.t = f.t === i ? -1 : i; pinta_() }); $('#tipos').append(b); return b });
  V.forEach((s, i) => { const o = nodo('option', s); o.value = i; $('#serv').append(o) }); $('#serv').addEventListener('change', e => { f.s = e.target.value === '' ? -1 : +e.target.value; pinta_() });
  const A = [0, 2021, 2022, 2023, 2024, 2025, 2026], anios = A.map(a => { const b = nodo('button', a || 'Antes', 'ficha-b'); b.type = 'button'; if (!a) b.title = 'Archivo anterior a 2021, casi todo sin sumar todavía'; b.addEventListener('click', () => { f.a = f.a === a ? -1 : a; pinta_() }); $('#anios').append(b); return b });
  const frecuentes = L => { const c = {}; L.forEach(e => c[e[2]] = (c[e[2]] || 0) + 1); return Object.entries(c).sort((a, b) => b[1] - a[1]) };
  function pinta_() {
    const tot = T.map((_, i) => E.filter(e => pasa(e, 't') && e[2] === i).length), mx = Math.max(...tot, 1);
    barras.forEach((b, i) => { b.children[1].textContent = tot[i]; b.children[2].style.width = tot[i] / mx * 100 + '%'; b.setAttribute('aria-pressed', f.t === i) });
    anios.forEach((b, i) => b.setAttribute('aria-pressed', f.a === A[i])); $('#serv').value = f.s < 0 ? '' : f.s;
    mapa.filtra(e => pasa(e)); mapa.fija(sel);
    const L = E.filter(e => pasa(e) && (sel < 0 || e[0] === sel)), F = $('#ficha'), hay = f.t >= 0 || f.s >= 0 || f.a >= 0 || sel >= 0; F.replaceChildren();
    if (!hay) return;
    F.append(nodo('h3', sel < 0 ? plural(L.length, 'estudio') : M[sel].n), nodo('p', sel < 0 ? `en ${plural(new Set(L.map(e => e[0])).size, 'municipio')}` : L.length ? plural(L.length, 'estudio') : 'Sin estudios con estos filtros'));
    if (sel >= 0 && L.length) { const u = nodo('ul'); frecuentes(L).slice(0, 4).forEach(([t, n]) => { const li = nodo('li', T[t]); li.append(nodo('b', n)); u.append(li) }); F.append(u) }
    const b = nodo('button', 'Quitar filtros', 'enlace-b'); b.type = 'button'; b.addEventListener('click', () => { f.t = f.s = f.a = sel = -1; pinta_() }); F.append(b);
  }
  $('#fuera').textContent = new Intl.ListFormat('es').format(fuera.departamentos);
  M.map((m, i) => [m, E.filter(e => e[0] === i)]).filter(x => x[1].length).sort((a, b) => b[1].length - a[1].length || a[0].n.localeCompare(b[0].n)).forEach(([m, L]) => { const r = nodo('tr'), h = nodo('th', m.n); h.scope = 'row'; r.append(h, nodo('td', L.length), nodo('td', T[frecuentes(L)[0][0]])); $('#tabla').append(r) });

  /* Casos */
  const l = $('#lista'), c = $('#caso');
  const botones = CASOS.map((k, i) => { const b = nodo('button'); b.type = 'button'; b.id = 'c-' + k.id; b.setAttribute('role', 'tab'); b.setAttribute('aria-controls', 'caso'); b.append(nodo('span', k.t), nodo('small', k.l)); b.addEventListener('click', () => caso(i)); l.append(b); return b });
  const caso = (i, foco) => { const k = CASOS[i]; botones.forEach((b, j) => { b.setAttribute('aria-selected', j === i); b.tabIndex = j === i ? 0 : -1 }); if (foco) botones[i].focus();
    const log = nodo('div', undefined, 'log'), tx = nodo('div', undefined, 'caso-t'), d = nodo('dl'), v = nodo('div', undefined, 'caso-v'), fig = nodo('div', undefined, 'caso-p');
    k.c.forEach(([m, h, t]) => { const r = nodo('div', undefined, 'log-c'); r.style.flexGrow = h; r.append(pinta(nodo('div', undefined, 'log-s'), `<svg width="100%" height="100%"><rect width="100%" height="100%" fill="url(#t-${m})"/></svg>`), nodo('span', t)); log.append(r) });
    [['Sondeo más hondo', k.hondo], ['Agua', k.agua]].forEach(([a, b]) => { if (b) { const g = nodo('div'); g.append(nodo('dt', a), nodo('dd', b)); d.append(g) } });
    tx.append(nodo('h3', k.t), nodo('p', k.l, 'caso-l'), nodo('h4', 'El reto'), nodo('p', k.reto), nodo('h4', 'La respuesta'), nodo('p', k.idea), nodo('h4', 'Dato curioso'), nodo('p', k.dato), d);
    pinta(fig, PERFILIO.svg({ cara: k.cara[0], pose: k.cara[1], estratos: [...k.c].reverse().map(([m, h]) => ({ h: Math.max(h, 2), c: LITO.color(m), c2: LITO.color(m) })) }, 'aria-hidden="true"')); v.append(fig, nodo('p', k.voz, 'globo-habla'));
    c.setAttribute('aria-labelledby', 'c-' + k.id); c.replaceChildren(log, tx, v) };
  l.addEventListener('keydown', e => { const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); caso((botones.findIndex(b => b.tabIndex === 0) + d + CASOS.length) % CASOS.length, true) } });
  const lee = () => { const d = DIRECCION(), i = CASOS.findIndex(k => k.id === d.caso), m = M.findIndex(x => LLANO(x.n) === d.m); if (i >= 0) { caso(i); $('#casos').scrollIntoView() } if (m >= 0) { sel = m; pinta_() } };
  caso(0); pinta_(); lee(); addEventListener('hashchange', lee);
})();
