/* Dibujo isométrico de INGEOTOL: el mismo ángulo del logo para el logo, los servicios y Perfilio. Solo devuelve SVG. */
/* Único punto por donde entra SVG a la página. Solo recibe dibujos de estos archivos; todo texto de una persona va por textContent. */
const PINTOR = globalThis.trustedTypes ? trustedTypes.createPolicy('ingeotol', { createHTML: s => s }) : { createHTML: s => s };
const pinta = (el, s) => { el.innerHTML = PINTOR.createHTML(s); return el };
const ISO = (() => {
  const f = v => +(+v).toFixed(2), C = .866;
  const COL = { ver: '#74a83f', verOsc: '#5f8f31', verCla: '#93c25c', caf: '#9a5f34', cafOsc: '#7f4c28', cafCla: '#b87a48', agu: '#2479a0', aguOsc: '#1b6386', pet: '#183b4a', hon: '#0e2730', pap: '#f6efe3', are: '#dcb878', areOsc: '#c49c57', gri: '#8d9a9c', griOsc: '#6d7a7d', con: '#cfd3cd', conOsc: '#aeb6b1', ama: '#e0a52b', roj: '#c4472f', roc: '#55656b', rocOsc: '#43525a' };
  const p = (x, y, z = 0) => [f(C * (x - y)), f(-.5 * (x + y) - z)];
  const pts = a => a.map(q => q.join(' ')).join('L');
  const poli = (a, c, x = '') => `<path d="M${pts(a)}Z" fill="${c}"${x}/>`;
  const lin = (a, c, w = 1.4, x = '') => `<path d="M${pts(a)}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${x}/>`;
  // caras: der (plano y constante), izq (plano x constante), tapa
  const caja = (x, y, z, w, d, h, [t, r, l]) => poli([p(x, y, z + h), p(x + w, y, z + h), p(x + w, y + d, z + h), p(x, y + d, z + h)], t)
    + poli([p(x, y, z), p(x + w, y, z), p(x + w, y, z + h), p(x, y, z + h)], r) + poli([p(x, y, z), p(x, y + d, z), p(x, y + d, z + h), p(x, y, z + h)], l);
  const aro = (cx, cy, z, r, x) => { const [a, b] = p(cx, cy, z); return `<ellipse cx="${a}" cy="${b}" rx="${f(1.2247 * r)}" ry="${f(.7071 * r)}" ${x}/>` };
  const cil = (cx, cy, z, r, h, [t, a, b]) => { const [X, Y] = p(cx, cy, z), R = f(1.2247 * r), S = f(.7071 * r), u = f(Y - h);
    return `<path d="M${f(X - R)} ${u}V${Y}A${R} ${S} 0 0 0 ${f(X + R)} ${Y}V${u}Z" fill="${a}"/><path d="M${f(X + R * .18)} ${u}V${f(Y + S * .98)}A${R} ${S} 0 0 0 ${f(X + R)} ${Y}V${u}Z" fill="${b}"/>` + aro(cx, cy, z + h, r, `fill="${t}"`) };
  const onda = (a, l, q) => s => a * Math.sin(s / l + q);
  /* franja de estrato que da la vuelta a la esquina: zb y zt son funciones de s (0 en la arista) */
  const franja = (w, d, zb, zt, cr, cl, cls = '') => { const N = 24, R = [], L = [], R2 = [], L2 = [];
    for (let i = 0; i <= N; i++) { const a = w * i / N, b = d * i / N; R.push(p(a, 0, zt(a))); R2.unshift(p(a, 0, zb(a))); L.push(p(0, b, zt(-b))); L2.unshift(p(0, b, zb(-b))) }
    return `<g${cls ? ` class="${cls}"` : ''}>` + poli([...R, ...R2], cr) + poli([...L, ...L2], cl) + '</g>' };
  const tapa = (w, d, z, c) => poli([p(0, 0, z), p(w, 0, z), p(w, d, z), p(0, d, z)], c);
  const arista = (w, d, z0, z, c, g = 1.6) => lin([p(w, 0, z), p(0, 0, z), p(0, d, z)], c, g) + lin([p(0, 0, z0), p(0, 0, z)], c, g);
  /* bloque de terreno de los servicios: tres estratos y tapa */
  const terreno = (w = 100, d = 100, h = 62, borde = COL.pap) => {
    const z = [() => 0, s => h * .4 + 2.6 * Math.sin(s / 15 + .5), s => h * .8 + 1.4 * Math.sin(s / 11 + 1), () => h];
    return franja(w, d, z[0], z[1], COL.agu, COL.aguOsc, 'e1') + franja(w, d, z[1], z[2], COL.caf, COL.cafOsc, 'e2') + franja(w, d, z[2], z[3], COL.ver, COL.verOsc, 'e3') + tapa(w, d, h, COL.ver) + arista(w, d, 0, h, borde) };
  const arbol = (x, y, z, k = 1) => lin([p(x, y, z), p(x, y, z + 7 * k)], COL.cafOsc, 1.8 * k) + (([a, b]) => `<circle cx="${a}" cy="${f(b - 11 * k)}" r="${f(6 * k)}" fill="${COL.verOsc}"/><circle cx="${f(a + 1.6 * k)}" cy="${f(b - 12.4 * k)}" r="${f(4.2 * k)}" fill="${COL.verCla}" opacity=".55"/>`)(p(x, y, z));
  return { f, p, pts, poli, lin, caja, aro, cil, onda, franja, tapa, arista, terreno, arbol, COL };
})();

/* Símbolo y palabra del logo, tal como quedaron en el video de la propuesta */
const LOGO = (() => {
  const { f } = ISO, PAL = { ver: '#74a83f', caf: '#9a5f34', agu: '#2479a0', bg: '#f6efe3' }, H = 30;
  const iso = (x, y, z) => [f(50 + .866 * (x - y)), f(92 - .5 * (x + y) - z)], P = a => a.join(' ');
  const face = (right, lo, hi) => { const Q = (s, z) => P(right ? iso(s, 0, z) : iso(0, s, z)), a = [], b = []; for (let s = 0; s <= 48; s += 2) { a.push(Q(s, hi(s))); b.unshift(Q(s, lo(s))) } return 'M' + a.concat(b).join('L') + 'Z' };
  const Z = [() => 0, s => 12 + 1.6 * Math.sin(s / 8 + .5), s => 24 + .8 * Math.sin(s / 6 + 1), () => H], cara = i => face(1, Z[i], Z[i + 1]) + face(0, Z[i], Z[i + 1]);
  const aro = (r, x, c) => { const [cx, cy] = iso(24, 24, H); return `<ellipse class="${c}" cx="${cx}" cy="${cy}" rx="${f(1.2247 * r)}" ry="${f(.7071 * r)}" ${x}/>` };
  const top = `M${P(iso(0, 0, H))}L${P(iso(48, 0, H))}L${P(iso(48, 48, H))}L${P(iso(0, 48, H))}Z`;
  const simbolo = (bg = PAL.bg) => `<path class="l-agu" d="${cara(0)}" fill="${PAL.agu}"/><path class="l-caf" d="${cara(1)}" fill="${PAL.caf}"/><g class="l-ver"><path d="${cara(2)}" fill="${PAL.ver}"/><path d="${top}" fill="${PAL.ver}"/></g>`
    + aro(16, `fill="none" stroke="${bg}" stroke-width="2.2"`, 'l-c1') + aro(8.85, `fill="none" stroke="${bg}" stroke-width="2.2"`, 'l-c2') + aro(2.6, `fill="${PAL.caf}"`, 'l-punto')
    + `<path class="l-arista" d="M${P(iso(47.1, 0, H))}L${P(iso(0, 0, H))}L${P(iso(0, 47.1, H))}M${P(iso(0, 0, .9))}L${P(iso(0, 0, H))}" fill="none" stroke="${bg}" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="butt"/>`;
  const SK = { I: [0, 'M0 0V100'], N: [72, 'M0 100V0L72 100V0'], G: [100, 'M85.36 14.64A50 50 0 1 0 100 50H58'], E: [58, 'M58 0H0V100H58M0 50H48'], O: [100, 'M50 0A50 50 0 1 0 50 100A50 50 0 1 0 50 0Z'], T: [70, 'M0 0H70M35 0V100'], L: [54, 'M0 0V100H54'] };
  const K = { NG: -4, GE: -2, EO: -4, OT: -10, TO: -10, OL: -2 }; let x = 0, v = '', L = '';
  for (const c of 'INGEOTOL') { if (v) x += 34 + (K[v + c] || 0); L += `<path transform="translate(${f(x)} 0)" d="${SK[c][1]}"/>`; x += SK[c][0]; v = c }
  return { simbolo, letras: t => `<g fill="none" stroke="${t}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round">${L}</g>`, ancho: f(x) };
})();
if (typeof module !== 'undefined') module.exports = { ISO, LOGO };
