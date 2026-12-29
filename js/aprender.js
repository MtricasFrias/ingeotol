/* Las lecciones, una a la vez. La dirección admite #leccion=nombre, y solo si existe. */
(() => {
  pinta($('#aula-p'), PERFILIO.svg({ cara: 'atento', pose: 'saluda', oscuro: true, ficha: ['MUESTRA', 'inalterada'] }, 'role="img" aria-label="Perfilio, un bloque de suelo con botas y guantes, saluda"'));
  const N = $('#capas'), A = $('#leccion'); let nivel = GUARDA.lee('nivel') === 'carrera' ? 'carrera' : 'todos', reloj;
  const B = LECCIONES.map((l, i) => { const b = nodo('button'); b.type = 'button'; b.id = 'l-' + l.id; b.setAttribute('role', 'tab'); b.setAttribute('aria-controls', 'leccion'); b.append(pinta(nodo('span', undefined, 'log-s'), `<svg width="100%" height="100%" aria-hidden="true"><rect width="100%" height="100%" fill="url(#t-${l.m})"/></svg>`), nodo('span', l.n)); b.addEventListener('click', () => abre(i)); N.append(b); return b });
  const abre = (i, foco) => { const l = LECCIONES[i]; SIMULA.alto(); B.forEach((b, j) => { b.setAttribute('aria-selected', j === i); b.tabIndex = j === i ? 0 : -1 }); if (foco) B[i].focus();
    const sim = nodo('div', undefined, 'sim'), L = nodo('div', undefined, 'sim-l'), M = nodo('div', undefined, 'sim-m'), T = nodo('div', undefined, 'lec-t'), V = nodo('div', undefined, 'lec-v'), fig = nodo('div', undefined, 'caso-p'), voz = nodo('p', '', 'globo-habla');
    voz.setAttribute('role', 'status'); sim.append(L, M); V.append(fig, voz);
    const di = (t, cara, pose) => { if (t === voz.textContent) return; voz.textContent = t; pinta(fig, PERFILIO.svg({ cara, pose }, 'aria-hidden="true"')); clearTimeout(reloj); if (!QUIETO) { fig.classList.add('habla'); reloj = setTimeout(() => fig.classList.remove('habla'), 1800) } };
    const P = nodo('p'), S = nodo('p', undefined, 'nota'), G = nodo('div', undefined, 'nivel-b'); G.setAttribute('role', 'group'); G.setAttribute('aria-label', 'Cómo quiere leerlo');
    const lee = () => { P.textContent = l[nivel]; S.textContent = 'Para seguir investigando: ' + l.buscar + '.'; S.hidden = nivel === 'todos'; [...G.children].forEach(b => b.setAttribute('aria-pressed', b.value === nivel)) };
    [['todos', 'Para todos'], ['carrera', 'Para la carrera']].forEach(([v, t]) => { const b = nodo('button', t, 'ficha-b'); b.type = 'button'; b.value = v; b.addEventListener('click', () => { nivel = v; GUARDA.pon('nivel', v); lee() }); G.append(b) });
    const C = nodo('p', l.caso[0] + ' '); if (l.caso[1]) { const a = nodo('a', 'Ver el caso'); a.href = 'proyectos.html#caso=' + l.caso[1]; C.append(a) }
    T.append(nodo('h2', l.t), G, P, S, nodo('h3', 'En el Tolima'), C, nodo('h3', 'Dato curioso'), nodo('p', l.dato)); lee();
    A.setAttribute('aria-labelledby', 'l-' + l.id); A.replaceChildren(sim, T, V); SIMULA[l.id](L, SIMULA.mandos(M), di) };
  N.addEventListener('keydown', e => { const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); abre((B.findIndex(b => b.tabIndex === 0) + d + B.length) % B.length, true) } });
  const lee = () => { const i = LECCIONES.findIndex(l => l.id === DIRECCION().leccion); if (i >= 0) { abre(i); $('#lecciones').scrollIntoView() } return i >= 0 };
  lee() || abre(0); addEventListener('hashchange', lee);
})();
