/* Perfilio: un monolito de suelo con carácter. Su cuerpo es el perfil del terreno y su boca es el contacto entre dos estratos. */
const PERFILIO = (() => {
  const { f, p, pts, poli, lin, franja, tapa, COL, aro } = ISO, W = 44; let n = 0;
  const CARAS = {
    sereno: { par: [.44, .44], inc: -.12, pup: [0, -.6], cej: [-.1, -.1, 0, 0], risa: 0 },
    atento: { par: [.3, .24], inc: -.04, pup: [.5, 0], cej: [-.06, .1, 1, 4], risa: 1.2 },
    ironico: { par: [.58, .36], inc: -.06, pup: [1.8, -.6], cej: [-.02, .2, -2, 5], risa: 2.4, lado: 1 },
    asombro: { par: [.02, .02], inc: 0, pup: [0, 0], cej: [-.2, -.2, 7, 7], risa: -1, boca: 8 },
    serio: { par: [.42, .42], inc: .2, pup: [0, -.4], cej: [.34, .34, -2, -2], risa: -1.6 },
    contento: { par: [.5, .5], inc: -.28, pup: [0, .4], cej: [-.24, -.24, 4, 4], risa: 4.4 },
    explica: { par: [.3, .3], inc: -.08, pup: [.4, 0], cej: [-.12, .04, 2, 4], risa: 1.4, boca: 5 }
  };
  const mano = (x, y, g = 0, s = 1) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${g}) scale(${s} 1)"><path d="M-4.6-3.2L4.6-3.2 5.2 4C5.2 8.4 2.8 10.6 0 10.6S-5.2 8.4-5.2 4Z" fill="${COL.are}"/><path d="M4.4.2C7.6-.2 9.4 2 8.4 4.4 7.8 5.8 6 6 4.6 5Z" fill="${COL.are}"/><path d="M-5-3.4H5V-.6H-5Z" fill="${COL.areOsc}"/><path d="M-1.7 5.4V9.6M1.7 5.4V9.6" stroke="${COL.areOsc}" stroke-width=".9" stroke-linecap="round"/></g>`;
  const brazo = (d, t) => `<path d="${d}" fill="none" stroke="${t}" stroke-width="5.6" stroke-linecap="round" stroke-linejoin="round"/>`;
  /* poses: [brazo izquierdo, mano, brazo derecho, mano] en coordenadas de pantalla */
  const POSES = {
    quieto: ['M-37-72C-46-66-49-56-48-44', [-48, -41, 6, -1], 'M37-72C46-66 49-56 48-44', [48, -41, -6, 1]],
    senala: ['M-37-72C-46-66-49-56-48-44', [-48, -41, 6, -1], 'M37-76C48-74 58-84 66-96', [68, -99, 218, 1]],
    explica: ['M-37-74C-48-70-57-74-62-84', [-64, -87, 150, 1], 'M37-74C48-70 57-74 62-84', [64, -87, 210, -1]],
    piensa: ['M-37-72C-46-66-49-56-48-44', [-48, -41, 6, -1], 'M38-68C55-65 60-47 48-41S33-43 28-49', [26, -52, 152, 1]],
    saluda: ['M-37-72C-46-66-49-56-48-44', [-48, -41, 6, -1], 'M37-78C50-80 57-92 58-106', [58, -109, 184, -1]]
  };
  const flor = k => `<g class="pf-flor"><path d="M0 0C1-5-1-9 1.5-15" stroke="${COL.verOsc}" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M.4-6C5-9 8-7.5 9-5 6-3.4 2.6-3.6.4-6Z" fill="${COL.verOsc}"/><g transform="translate(2-19) scale(${k})">${[0, 72, 144, 216, 288].map(a => `<path transform="rotate(${a})" d="M0 0C-4.4-3-4.8-8.4 0-9.4 4.8-8.4 4.4-3 0 0Z" fill="${a % 144 ? '#d987ab' : '#e29dbc'}"/>`).join('')}<circle r="2.3" fill="${COL.ama}"/></g></g>`;
  /* o: cara, pose, flor, estratos:[{h,c,c2}] de abajo hacia arriba para el cuerpo, ficha:['línea 1','línea 2'], agua: cota */
  return function perfilio(o = {}) {
    const c = { ...CARAS.sereno, ...CARAS[o.cara || 'sereno'] }, id = 'pf' + ++n, boca = o.boca ?? c.boca ?? 0, Z0 = 42, H = 116, po = POSES[o.pose || 'quieto'], tubo = o.oscuro ? '#5b8ba0' : COL.pet;
    // la línea de la boca: en el centro obedece al gesto y hacia los lados vuelve a ser contacto entre estratos
    const m = s => { const a = Math.abs(s), t = Math.min(1, a / 26), e = 1 - t * t * (3 - 2 * t); return Z0 + (1.5 * Math.sin(s / 7 + .8)) * (1 - e) + (5.6 - .5 * a + c.risa * (a / 18) * (c.lado ? (s > 0 ? 1.5 : .1) : 1)) * Math.max(0, 1 - Math.max(0, a - 18) / 24) ** 1.4 };
    const cuerpo = o.estratos || [{ h: 42, c: COL.agu, c2: COL.aguOsc }];
    let z = 0, B = ''; const tot = cuerpo.reduce((a, e) => a + e.h, 0);
    cuerpo.forEach((e, i) => { const a = z / tot * Z0, b = (z + e.h) / tot * Z0, q = i, ult = i === cuerpo.length - 1; z += e.h;
      B += franja(W, W, i ? s => a + 1.1 * Math.sin(s / 6 + q) : () => 0, ult ? m : s => b + 1.1 * Math.sin(s / 6 + q + 1), e.c, e.c2 || e.c) });
    const pasto = s => H - 12 - 3.2 * Math.abs(Math.sin(s / 4.6 + .7)) - 1.6 * Math.sin(s / 9);
    const ojo = (lado, i) => { const q = (s, zz) => lado > 0 ? p(s, 0, zz) : p(0, s, zz), S = 14.4, Zo = 77, rx = 7.4, rz = 7.8, cir = (a, b, r, r2 = r, N = 28) => Array.from({ length: N }, (_, k) => q(a + r * Math.cos(k / N * 6.2832), b + r2 * Math.sin(k / N * 6.2832)));
      const dx = c.pup[0] * lado, zl = Zo + rz - 2 * rz * c.par[i], inc = (c.inc - .5) * 12, cj = (c.cej[i] - .5) * 6.6, cz = Zo + rz + 4 + c.cej[i + 2];
      return `<clipPath id="${id}o${i}"><path d="M${pts(cir(S, Zo, rx, rz))}Z"/></clipPath>` + poli(cir(S, Zo, rx + 1.5, rz + 1.5), lado > 0 ? COL.cafOsc : '#6b3f20')
        + poli(cir(S, Zo, rx, rz), COL.pap) + `<g clip-path="url(#${id}o${i})"><g class="pf-pupila">${poli(cir(S + dx, Zo - 1.4 + c.pup[1], 3.5), COL.hon)}${poli(cir(S + dx + 1.1 * lado, Zo + .2 + c.pup[1], 1), COL.pap)}</g>`
        + `<g class="pf-parpado">${poli([q(S - 12, zl - inc), q(S + 12, zl + inc), q(S + 12, Zo + 14), q(S - 12, Zo + 14)], lado > 0 ? COL.cafCla : COL.caf)}${lin([q(S - 12, zl - inc), q(S + 12, zl + inc)], COL.hon, 1.5)}</g></g>`
        + lin([q(S - 6.6, cz - cj), q(S + 6.6, cz + cj)], COL.verOsc, 3.6, ' class="pf-ceja"') };
    const linea = (a, b, dz) => { const r = []; for (let s = a; s <= b; s += 2) r.push(s >= 0 ? p(s, 0, m(s) + dz) : p(0, -s, m(s) + dz)); return r };
    const bota = (x, k) => `<path d="M${x}-3V7" stroke="${tubo}" stroke-width="7"/><path d="M${x - 4.6} 4H${x + 4.6}V13H${x - 4.6}Z" fill="${COL.ama}"/><path d="M${x - 4.6} 12C${x - 4.6 - 5 * (k < 0)} 12 ${x - 5 - 5 * (k < 0)} 18 ${x - 5 - 5 * (k < 0)} 19H${x + 5 + 5 * (k > 0)}C${x + 5 + 5 * (k > 0)} 18 ${x + 4.6 + 5 * (k > 0)} 12 ${x + 4.6} 12Z" fill="${COL.ama}"/><path d="M${x - 5.6 - 5 * (k < 0)} 18.4H${x + 5.6 + 5 * (k > 0)}V21H${x - 5.6 - 5 * (k < 0)}Z" fill="${COL.hon}"/>`;
    const fi = o.ficha, ficha = fi ? `<g class="pf-ficha">${lin([p(30, 0, 33), p(30, 0, 25)], COL.pap, 1)}${poli([p(17, 0, 5), p(42, 0, 5), p(42, 0, 25), p(17, 0, 25)], COL.pap)}<g transform="matrix(.866 -.5 0 1 ${p(19, 0, 16).join(' ')})" font-family="IBM Plex Sans,Segoe UI,sans-serif" font-size="4.6" font-weight="600" fill="${COL.pet}"><text>${fi[0]}</text><text y="6.4">${fi[1]}</text></g></g>` : '';
    const sup = `<g class="pf-cabeza"${boca ? ` transform="translate(0 ${-boca})"` : ''}>` + franja(W, W, m, pasto, COL.caf, COL.cafOsc) + franja(W, W, pasto, () => H, COL.ver, COL.verOsc) + tapa(W, W, H, COL.ver)
      + aro(W / 2, W / 2, H, 14.6, `fill="none" stroke="${COL.pap}" stroke-width="1.9"`) + aro(W / 2, W / 2, H, 8, `fill="none" stroke="${COL.pap}" stroke-width="1.9"`) + aro(W / 2, W / 2, H, 2.6, `fill="${COL.caf}"`)
      + lin([p(W - .8, 0, H), p(0, 0, H), p(0, W - .8, H)], COL.pap, 1.5) + lin([p(0, 0, H), p(0, 0, 64)], COL.pap, 1.5) + ojo(-1, 0) + ojo(1, 1)
      + lin(linea(-21, 21, 0), COL.hon, 2.2, ' class="pf-labio"') + (o.flor === false ? '' : `<g transform="translate(${p(W / 2, W / 2, H).join(' ')})">${flor(1)}</g>`) + '</g>';
    const hueco = poli([...linea(-42, 42, -.4), ...linea(-42, 42, Math.max(boca, 5) + 1).reverse()], COL.hon); // la tapa el bloque de arriba cuando la boca está cerrada
    return `<g class="pf pf-${o.pose || 'quieto'}">${bota(-13, -1)}${bota(13, 1)}<g class="pf-bi">${brazo(po[0], tubo)}${mano(...po[1])}</g>${o.pose === 'piensa' ? '' : `<g class="pf-bd">${brazo(po[2], tubo)}${mano(...po[3])}</g>`}${B}${lin([p(0, 0, 1), p(0, 0, m(0) - 3)], COL.pap, 1.3, ' opacity=".55"')}${hueco}${sup}${ficha}${o.pose === 'piensa' ? `<g class="pf-bd">${brazo(po[2], tubo)}${mano(...po[3])}</g>` : ''}</g>`;
  };
})();
PERFILIO.svg = (o = {}, x = '') => `<svg viewBox="-84 -190 168 218" xmlns="http://www.w3.org/2000/svg" ${x}><ellipse cx="0" cy="20" rx="44" ry="5" fill="${ISO.COL.hon}" opacity=".16"/>${PERFILIO(o)}</svg>`;
if (typeof module !== 'undefined') module.exports = { PERFILIO };
