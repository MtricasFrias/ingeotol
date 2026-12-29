/* El Tolima como bloque de terreno: tres estratos, 47 municipios y un punto por estudio. */
const LLANO = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-');
const MAPA = (caja, { clic, giro = 'estudios' } = {}) => {
  const { capas, municipios: M, estudios: E } = DATOS, K = ISO.COL, punto = e => `<circle cx="${e[4]}" cy="${e[5]}" r="2.35"/>`;
  pinta(caja, `<svg viewBox="-4 -16 506 636" role="img" aria-label="Mapa del Tolima con ${E.length} estudios repartidos en ${M.filter(m => m.k).length} municipios">
    <path class="c3" d="${capas[2]}" fill="${K.agu}"/><path class="c2" d="${capas[1]}" fill="${K.caf}"/><g class="c1"><path d="${capas[0]}" fill="${K.verOsc}"/><g class="tapa">${M.map((m, i) => `<path class="m${m.k ? '' : ' m0'}" data-i="${i}" d="${m.d}"/>`).join('')}</g></g>
    <g class="pts">${E.map(punto).join('')}</g><g class="alza"></g></svg><p class="globo" aria-hidden="true"></p>`);
  const svg = caja.firstElementChild, alza = svg.querySelector('.alza'), globo = caja.querySelector('.globo'), C = [...svg.querySelectorAll('.pts circle')];
  C.forEach((c, j) => c.style.setProperty('--d', 1100 + j * 4 + 'ms'));
  let fijo = -1, arriba = -1, pasa = () => true;
  const cuenta = i => E.reduce((a, e) => a + (e[0] === i && pasa(e)), 0);
  const alzar = i => { if (i === arriba) return; arriba = i; const m = M[i];
    pinta(alza, m ? `<g class="pieza"><path d="${m.w}" fill="${K.caf}"/><path class="t" d="${m.d}"/>${E.filter(e => e[0] === i && pasa(e)).map(punto).join('')}</g>` : '') };
  const suelta = () => { globo.classList.remove('ve'); alzar(fijo) };
  svg.addEventListener('pointermove', ev => { const i = ev.target.dataset?.i; if (i === undefined) return suelta();
    alzar(+i); const k = cuenta(+i), b = caja.getBoundingClientRect();
    globo.textContent = M[i].n + (k ? `: ${k} ${k === 1 ? giro.slice(0, -1) : giro}` : ': aún sin estudios en este archivo');
    globo.style.left = Math.min(Math.max(ev.clientX - b.left, 90), b.width - 90) + 'px'; globo.style.top = ev.clientY - b.top + 'px'; globo.classList.add('ve') });
  svg.addEventListener('pointerleave', suelta);
  svg.addEventListener('click', ev => { const i = ev.target.dataset?.i; if (i !== undefined) clic?.(+i) });
  return { cuenta, fija: i => { fijo = i; arriba = -2; alzar(i) }, filtra: f => { pasa = f; C.forEach((c, j) => c.classList.toggle('no', !f(E[j]))); const i = arriba; arriba = -2; alzar(i) } };
};
