/* Seis escenas sobre el mismo bloque de terreno, una por área de trabajo. */
const ESCENAS = (() => {
  const { p, f, pts, poli, lin, caja, aro, cil, terreno, arbol, COL: K } = ISO, H = 62;
  const con = [K.con, K.conOsc, K.griOsc], gris = [K.gri, K.griOsc, K.rocOsc], pet = ['#2b5a6d', K.pet, K.hon];
  const der = (a, b, c, d, z) => poli([p(a, 0, c), p(b, 0, c), p(b, 0, d), p(a, 0, d)], z), izq = (a, b, c, d, z) => poli([p(0, a, c), p(0, b, c), p(0, b, d), p(0, a, d)], z);
  const sube = (s, i = 0) => `<g class="sube s${i}">${s}</g>`;
  const cara = (cx, cz, r, c, n = 32) => poli(Array.from({ length: n }, (_, k) => p(cx + r * Math.cos(k / n * 6.2832), 0, cz + r * Math.sin(k / n * 6.2832))), c);
  const freatico = (y, z) => izq(y - 5, y + 5, z, z, 'none') + poli([p(0, y - 5, z + 8), p(0, y + 5, z + 8), p(0, y, z + 1)], K.pap) + lin([p(0, y - 6, z - 2), p(0, y + 6, z - 2)], K.pap, 1.4) + lin([p(0, y - 3.4, z - 5), p(0, y + 3.4, z - 5)], K.pap, 1.4);
  const E = {};
  E.suelos = () => { const ap = p(50, 0, H + 78), hoyo = p(50, 0, H); let r = '';
    for (let z = 52; z > 10; z -= 10) r += lin([p(57, 0, z), p(z % 20 == 2 ? 64 : 61, 0, z)], K.pap, 1.3);
    return arbol(82, 84, H, 1.1) + arbol(66, 90, H, .85) + arbol(20, 88, H, .95) + der(45.5, 54.5, 12, 62, K.hon) + r
      + sube(der(48.4, 51.6, 20, 62, K.gri) + der(47.2, 52.8, 12, 26, K.con) + der(47.2, 52.8, 12, 15, K.griOsc), 1) + freatico(62, 24)
      + sube(lin([p(50, 34, H), ap], K.pet, 3.4) + lin([hoyo, [ap[0], ap[1] + 14]], K.gri, 3) + `<rect x="${ap[0] - 6.5}" y="${f(ap[1] + 20)}" width="13" height="16" rx="2" fill="${K.ama}"/><rect x="${ap[0] - 6.5}" y="${f(ap[1] + 31)}" width="13" height="5" fill="${K.areOsc}"/>` + lin([p(28, 6, H), ap], K.pet, 3.8) + lin([p(74, 6, H), ap], K.pet, 3.8) + `<circle cx="${ap[0]}" cy="${ap[1]}" r="3.6" fill="${K.ama}"/>`, 2) };
  E.estructuras = () => { let s = ''; const X = [14, 40, 66], F = 19;
    let c = X.map(x => der(x + 1.5, x + 7.5, 40, 62, K.con) + der(x - 5, x + 14, 35, 41, K.conOsc)).join('') + der(67.5, 73.5, 8, 35, K.con) + der(41.5, 47.5, 8, 35, K.con) + der(15.5, 21.5, 8, 35, K.con);
    for (let n = 0; n < 3; n++) { const z = H + n * F; s += sube([...X].reverse().map(x => caja(x, 48, z, 9, 7, F - 3, con)).join('') + (n == 1 ? '' : caja(41, 50, z, 28, 2, F - 3, [K.cafCla, K.cafCla, K.caf])) + [...X].reverse().map(x => caja(x, 1, z, 9, 7, F - 3, con)).join('') + caja(9, -1, z + F - 3, 71, 60, 3, ['#e2e3dc', K.conOsc, K.gri]), n + 1) }
    return arbol(88, 88, H, 1) + arbol(22, 86, H, .9) + c + s };
  E.vias = () => { const a = 26, b = 66, w = 100, q = (y0, y1, z) => [p(0, y0, z), p(w, y0, z), p(w, y1, z), p(0, y1, z)]; let r = '';
    for (let x = 4; x < 96; x += 16) r += lin([p(x, 46, H + .2), p(x + 8, 46, H + .2)], K.pap, 2);
    return arbol(84, 84, H, 1.05) + arbol(46, 88, H, .85) + izq(a - 5, b + 5, 40, 48, K.are) + izq(a - 2, b + 2, 48, 56, K.gri) + izq(a, b, 56, 62, K.hon) + poli(q(a, b, H), K.rocOsc) + lin([p(1, a + 2, H), p(w - 1, a + 2, H)], K.pap, 1.3) + lin([p(1, b - 2, H), p(w - 1, b - 2, H)], K.pap, 1.3) + r
      + sube([46, 58, 82].map(x => caja(x, 29.6, H, 6, 2, 5, [K.hon, K.hon, K.hon])).join('') + caja(42, 30, H + 4, 50, 13, 19, pet) + caja(26, 30, H + 3, 14, 13, 14, [K.cafCla, K.ama, K.areOsc]) + poli([p(26, 32, H + 9), p(26, 41, H + 9), p(26, 41, H + 15), p(26, 32, H + 15)], K.hon) + [28, 34].map(x => caja(x, 29.6, H, 5, 2, 5, [K.hon, K.hon, K.hon])).join(''), 1) + arbol(16, 10, H, .8) + arbol(80, 9, H, .7) };
  E.agua = () => arbol(24, 88, H, 1) + arbol(90, 40, H, .8) + der(12, 46, 26, 62, K.cafCla) + der(12, 46, 26, 32, K.are) + cara(29, 42, 11.5, K.con) + cara(29, 42, 9, K.hon) + (() => { const n = 32, a = []; for (let k = 0; k <= n; k++) { const t = Math.PI + .2 + (Math.PI - .4) * k / n; a.push(p(29 + 9 * Math.cos(t), 0, 42 + 9 * Math.sin(t))) } return poli(a, K.agu) + lin([a[0], a[n]], K.pap, 1.2) })()
      + sube(cil(60, 56, H, 25, 34, [K.con, K.con, K.conOsc]) + aro(60, 56, H + 34, 22, `fill="${K.griOsc}"`) + aro(60, 56, H + 31, 20.6, `fill="${K.agu}"`) + (() => { const a = p(38, 40, H), b = p(38, 40, H + 40); return lin([a, b], K.pet, 1.6) + lin([[a[0] + 6, a[1] + 2], [b[0] + 6, b[1] + 2]], K.pet, 1.6) + [6, 13, 20, 27, 34].map(z => lin([[a[0], a[1] - z], [a[0] + 6, a[1] + 2 - z]], K.pet, 1.4)).join('') })(), 1) + sube(caja(14, 14, H, 14, 14, 7, con) + aro(21, 21, H + 7, 4.2, `fill="${K.pet}"`), 2) + freatico(68, 25);
  E.sig = () => { let s = ''; const g = (k, z, c, c2) => { const N = 60, a = []; for (let i = 0; i < N; i++) { const t = i / N * 6.2832, r = k * (1 + .13 * Math.sin(2 * t + .6) + .07 * Math.sin(3 * t + k)); a.push([54 + r * Math.cos(t), 54 + r * .92 * Math.sin(t)]) }
      const T = a.map(([x, y]) => p(x, y, z + 7)), B = a.map(([x, y]) => p(x, y, z)); let fal = ''; for (let i = 0; i < N; i++) { const j = (i + 1) % N; if (T[j][0] !== T[i][0]) fal += poli([T[i], T[j], B[j], B[i]], c2) } return fal + poli(T, c) + `<path d="M${pts(T)}Z" fill="none" stroke="${K.pap}" stroke-width="1.1"/>` };
    [[40, K.verCla, K.verOsc], [30, K.are, K.areOsc], [20, K.cafCla, K.caf], [10, K.caf, K.cafOsc]].forEach(([k, c, c2], i) => s += sube(g(k, H + 7 * i, c, c2), i));
    const [X, Y] = p(54, 54, H + 92), rot = (x, y) => `<path d="M${X}${f(Y)}L${f(X + x)} ${f(Y + y)}" stroke="${K.pet}" stroke-width="3"/><ellipse class="helice" cx="${f(X + x)}" cy="${f(Y + y - 3)}" rx="12" ry="3.6" fill="${K.gri}" opacity=".8"/><circle cx="${f(X + x)}" cy="${f(Y + y - 2)}" r="2.2" fill="${K.hon}"/>`.replace(`M${X}${f(Y)}`, `M${X} ${f(Y)}`);
    return s + `<path d="M${X} ${Y + 6}L${pts([p(26, 26, H + 12), p(82, 26, H + 12), p(82, 82, H + 12), p(26, 82, H + 12)])}Z" fill="${K.ama}" opacity=".16"/>` + `<g class="vuela">${rot(-22, -9)}${rot(22, -9)}${rot(-22, 9)}${rot(22, 9)}<path d="M${X - 9} ${Y - 4}H${X + 9}L${X + 6} ${Y + 6}H${X - 6}Z" fill="${K.pap}" stroke="${K.pet}" stroke-width="1.6"/><circle cx="${X}" cy="${Y + 7}" r="3.4" fill="${K.hon}"/></g>`
      + [[4, 4, 0], [11, 4, 1], [4, 11, 1], [11, 11, 0]].map(([x, y, n]) => poli([p(x, y, H), p(x + 7, y, H), p(x + 7, y + 7, H), p(x, y + 7, H)], n ? K.ama : K.hon)).join('') };
  E.laboratorio = () => { const c = 50, r = 17, tr = (z, h, a, b) => cil(c, c, z, r, h, [a, a, b]);
    return arbol(88, 86, H, .9) + arbol(12, 90, H, .85) + aro(c, c, H, r + 2.6, `fill="${K.verOsc}"`) + aro(c, c, H, r, `fill="${K.hon}"`)
      + sube(cil(c + 28, c + 28, H, 4, 90, gris) + cil(c - 28, c + 28, H, 4, 90, gris), 0)
      + sube(cil(c, c, H + 12, r + 7, 6, gris) + tr(H + 18, 16, K.agu, K.aguOsc) + tr(H + 34, 21, K.caf, K.cafOsc) + tr(H + 55, 8, K.ver, K.verOsc), 1) + sube(cil(c, c, H + 63, r + 7, 6, gris) + cil(c, c, H + 69, 7, 16, pet), 2)
      + sube(cil(c + 28, c - 28, H, 4, 90, gris) + cil(c - 28, c - 28, H, 4, 90, gris) + caja(c - 34, c - 34, H + 84, 68, 68, 8, pet), 0) };
  return { svg: (k, x = '') => `<svg viewBox="-92 -240 184 246" ${x} aria-hidden="true">${terreno(100, 100, H)}${E[k]()}</svg>`, claves: Object.keys(E) };
})();
