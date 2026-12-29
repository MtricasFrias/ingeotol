/* Portada */
MAPA($('#mapa-inicio'), { clic: i => location.assign('proyectos.html#m=' + LLANO(DATOS.municipios[i].n)) });

/* El Nevado y el sondeo, a la misma escala vertical */
(() => {
  const K = ISO.COL, f = ISO.f, S = .125, G = 590, cima = G - 3930 * S, fondo = G + 4034 * S, W = 640;
  const onda = (y, a, l, q) => { const r = []; for (let x = 0; x <= W; x += 16) r.push(`${x} ${f(y + a * Math.sin(x / l + q))}`); return r };
  const capa = (y0, y1, t, i) => `<path d="M${onda(...y0).join('L')}L${onda(...y1).reverse().join('L')}Z" fill="url(#t-${t})"/>`;
  const C = [[G, 0, 60, 0], [G + 30, 4, 52, .4], [G + 122, 7, 70, 1.4], [G + 214, 8, 84, 2.6], [G + 316, 9, 66, .2], [G + 424, 8, 90, 3.1], [G + 560, 0, 60, 0]], T = ['pasto', 'limo', 'arena', 'arcilla', 'grava', 'roca'];
  const X = 176, cota = (x, a, b, c) => `<path d="M${x - 9} ${a + 1}h18M${x - 9} ${b - 1}h18M${x} ${a}V${b}" stroke="${c}" stroke-width="2.5" fill="none"/>`;
  pinta($('#nevado'), `<svg viewBox="0 0 ${W} ${G + 560}" role="img" aria-label="La cumbre del Nevado del Tolima está 3.930 metros por encima de Ibagué. Los metros perforados, sumados, son más de 4.000.">
    <path d="M0 ${G}V470L44 446 96 424 138 372 184 344 222 274 262 232 298 156 324 ${cima + 14} 348 ${cima} 378 ${cima + 6} 400 ${cima + 40} 430 218 470 274 500 350 540 404 580 452 640 492V${G}Z" fill="#6f98a6"/>
    <path d="M348 ${cima}L378 ${cima + 6} 400 ${cima + 40} 430 218 470 274 500 350 540 404 580 452 640 492V${G}H400L418 470 384 396 404 318 366 236 374 158Z" fill="#4f7b8b"/>
    <path d="M298 156L324 ${cima + 14} 348 ${cima} 374 158 358 190 338 172 322 204 304 178 286 198 279 190Z" fill="#fffdf8" stroke="#a9c0c6" stroke-width="1.5" stroke-linejoin="round"/><path d="M348 ${cima}L378 ${cima + 6} 400 ${cima + 40} 430 218 424 234 406 206 390 224 378 188 374 158Z" fill="#d3dfe0"/>
    <path d="M0 ${G}V520L70 486 132 506 200 452 268 494 330 462 402 512 470 470 548 508 640 474V${G}Z" fill="${K.verOsc}"/><path d="M0 ${G}V548L90 530 178 552 262 520 356 550 452 524 540 552 640 530V${G}Z" fill="${K.ver}"/>
    ${T.map((t, i) => capa(C[i], C[i + 1], t)).join('')}
    <g class="hoyo"><path d="M${X - 11} ${G}h22V${fondo}h-22Z" fill="${K.hon}"/><path d="M${X - 4} ${G}h8V${fondo - 16}h-8Z" fill="${K.con}"/><path d="M${X - 9} ${fondo - 16}h18l-3 14h-12Z" fill="${K.ama}"/></g>
    <path d="M${X - 26} ${G}L${X} ${G - 74} ${X + 26} ${G}M${X} ${G - 74}V${G}" fill="none" stroke="${K.hon}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
    ${cota(612, cima, G, K.pet)}${cota(612, G, fondo, K.pap)}<rect x="396" y="${G + 236}" width="204" height="48" rx="24" fill="${K.pap}"/>
    <text x="348" y="${cima - 20}" text-anchor="middle">Nevado del Tolima</text><text x="600" y="${cima + 52}" text-anchor="end">3.930 m</text><text x="498" y="${G + 268}" text-anchor="middle">más de 4.000 m</text><text x="${X + 40}" y="${G - 16}">Ibagué</text></svg>`);
})();

/* Seis áreas */
(() => {
  const A = {
    suelos: ['Geotecnia y suelos', 'Sondeos, ensayos y cimentaciones', '¿Aguanta el terreno lo que quiero construir?', ['Perforación y apiques', 'Ondas sísmicas para ver sin excavar', 'Tipo y profundidad de la cimentación', 'Estabilidad de laderas']],
    estructuras: ['Estructuras', 'Evaluación, diseño y refuerzo', '¿Mi estructura está bien como está?', ['Revisión de estructuras existentes', 'Núcleos y pruebas al concreto', 'Diseño y refuerzo', 'Muros de contención']],
    vias: ['Vías y pavimentos', 'Suelos, diseño y control de calidad', '¿Cuánto va a durar esta vía?', ['Resistencia del suelo bajo la vía', 'Conteo de tránsito', 'Espesor de cada capa', 'Compactación en obra']],
    agua: ['Agua y saneamiento', 'Acueducto, alcantarillado y PTAR', '¿Por dónde va a correr el agua?', ['Suelo bajo tanques y plantas', 'Zanjas y redes', 'Canales de riego', 'Drenaje de taludes']],
    sig: ['Topografía y SIG', 'Dron, ortofotos y cartografía', '¿Cómo es de verdad mi terreno?', ['Vuelo de dron', 'Ortofoto y curvas de nivel', 'Levantamiento topográfico', 'Mapas de amenaza']],
    laboratorio: ['Laboratorio', 'Suelos, concretos y materiales', '¿De qué está hecho este suelo?', ['Clasificación de suelos', 'Resistencia al corte y a la compresión', 'Cilindros y núcleos de concreto', 'Materiales para vías']]
  }, L = $('.areas-l'), E = $('#escena'), D = $('#detalle'), k = Object.keys(A);
  k.forEach((c, i) => { const b = document.createElement('button'); Object.assign(b, { type: 'button', id: 'a-' + c, textContent: A[c][0] }); b.setAttribute('role', 'tab'); b.setAttribute('aria-controls', 'detalle'); b.addEventListener('click', () => pon(i)); L.append(b) });
  const pon = (i, foco) => { const c = k[i], [t, s, q, l] = A[c];
    [...L.children].forEach((b, j) => { b.setAttribute('aria-selected', j === i); b.tabIndex = j === i ? 0 : -1 }); if (foco) L.children[i].focus();
    D.setAttribute('aria-labelledby', 'a-' + c); pinta(E, ESCENAS.svg(c, 'class="escena"'));
    const h = document.createElement('h3'), p = document.createElement('p'), u = document.createElement('ul'); h.textContent = q; p.textContent = s; l.forEach(x => { const e = document.createElement('li'); e.textContent = x; u.append(e) }); D.replaceChildren(h, p, u) };
  L.addEventListener('keydown', e => { const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); pon((k.findIndex((_, j) => L.children[j].tabIndex === 0) + d + 6) % 6, true) } });
  pon(0);
})();

/* Perfilio contesta */
(() => {
  const P = [
    ['¿Para qué un estudio si el lote se ve firme?', 'Eso por encima se ve bonito. ¿Y por debajo? En un mismo lote de Ibagué, un sondeo rebotó a los 2 metros y otro encontró suelo flojo a los 6.', { cara: 'ironico', pose: 'piensa', ficha: null }],
    ['¿Por qué se agrieta mi casa en verano?', 'Puede ser arcilla expansiva: se hincha con la lluvia y se encoge con el sol. La casa sube y baja con ella, y las paredes son las primeras en avisar.', { cara: 'explica', pose: 'explica' }],
    ['¿La arena se puede volver líquida?', 'Sí, si está suelta, llena de agua y la sacude un sismo fuerte. Por eso hay puentes que se apoyan mucho más abajo de lo que uno creería.', { cara: 'asombro', pose: 'explica' }],
    ['¿Qué le hace el agua a una ladera?', 'La vuelve más pesada y le quita agarre. Primero se le da salida al agua y después se construye. En ese orden.', { cara: 'serio', pose: 'senala' }]
  ], F = $('#perfilio-figura'), R = $('#respuesta'), Q = $('#preguntas'); let reloj;
  const di = i => { const [, t, o] = P[i]; [...Q.children].forEach((b, j) => b.setAttribute('aria-pressed', j === i)); R.textContent = t; pinta(F, PERFILIO.svg({ ficha: ['MUESTRA', 'inalterada'], ...o }, 'role="img" aria-label="Perfilio, un bloque de suelo con botas y guantes"'));
    clearTimeout(reloj); if (!QUIETO) { F.classList.add('habla'); reloj = setTimeout(() => F.classList.remove('habla'), 2600) } };
  P.forEach(([q], i) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = q; b.addEventListener('click', () => di(i)); Q.append(b) }); di(0);
})();

/* Cotizar: arma el mensaje y lo abre en WhatsApp o en el correo. Nada se guarda ni se envía desde aquí. */
(() => {
  const T = {
    'Vivienda': [['Tipo de suelo y a qué profundidad está el firme', 'Rellenos o arcillas que se hinchan', 'Por dónde corre el agua lluvia'], ['Ubicación del lote', 'Área y número de pisos', 'Planos, si ya los tiene']],
    'Edificio o conjunto': [['Carga del edificio y profundidad del firme', 'Excavación de sótanos y efecto en los vecinos', 'Respuesta del suelo ante un sismo'], ['Ubicación del lote', 'Número de pisos y de sótanos', 'Planos arquitectónicos o cargas']],
    'Vía o pavimento': [['Resistencia del suelo bajo la vía', 'Drenaje a los lados y por debajo', 'Vehículos que van a pasar'], ['Punto inicial y punto final', 'Longitud y ancho', 'Estado actual, con fotos']],
    'Puente': [['Suelo en cada orilla', 'Cuánto puede escarbar el río', 'Respuesta del suelo ante un sismo'], ['Ubicación del cruce', 'Largo aproximado', 'Estudio hidráulico, si existe']],
    'Acueducto o alcantarillado': [['Suelo bajo tanques, redes y plantas', 'Nivel del agua en el terreno', 'Estabilidad de zanjas y taludes'], ['Trazado o ubicación', 'Diámetros o volúmenes', 'Topografía, si existe']],
    'Ladera o muro': [['Por dónde entra y sale el agua', 'Qué capa se está moviendo', 'Qué obra la puede sostener'], ['Ubicación y fotos', 'Desde cuándo se mueve', 'Qué hay arriba y qué hay abajo']],
    'Ensayo de laboratorio': [['Qué ensayo responde su pregunta', 'Cuántas muestras hacen falta', 'Cómo tomarlas y entregarlas'], ['Tipo de material', 'Para qué obra es', 'Especificación del proyecto, si existe']],
    'Otra cosa': [['Qué decisión necesita tomar', 'Qué información ya existe', 'Qué falta medir'], ['Una descripción corta', 'Ubicación', 'Fecha en que lo necesita']]
  }, F = $('#cot'), G = $('#guia');
  const lista = (t, l) => { const d = document.createElement('div'), h = document.createElement('h3'), u = document.createElement('ul'); h.textContent = t; l.forEach(x => { const e = document.createElement('li'); e.textContent = x; u.append(e) }); d.append(h, u); return d };
  Object.keys(T).forEach((t, i) => { const l = document.createElement('label'), r = document.createElement('input'), s = document.createElement('span'); Object.assign(r, { type: 'radio', name: 'tipo', value: t, checked: !i }); s.textContent = t; l.append(r, s); $('#tipos').append(l) });
  const guia = () => { const [a, b] = T[F.elements.tipo.value]; G.replaceChildren(lista('Lo que solemos revisar', a), lista('Lo que conviene tener a la mano', b)) }; F.addEventListener('change', e => e.target.name === 'tipo' && guia()); guia();
  DATOS.municipios.forEach(m => { const o = document.createElement('option'); o.value = m.n; $('#municipios').append(o) });
  const falta = { nombre: 'Escriba su nombre para saber a quién responder.', lugar: 'Escriba el municipio donde queda la obra.', acepto: 'Marque la casilla para poder responderle.' };
  const revisa = c => { const mal = c.type === 'checkbox' ? !c.checked : !c.value.trim(); $('#e-' + c.id).textContent = mal ? falta[c.id] : ''; c.setAttribute('aria-invalid', mal); mal ? c.setAttribute('aria-describedby', 'e-' + c.id) : c.removeAttribute('aria-describedby'); return !mal };
  ['nombre', 'lugar'].forEach(k => F.elements[k].addEventListener('blur', e => e.target.value && revisa(e.target)));
  F.addEventListener('submit', e => { e.preventDefault(); const v = k => F.elements[k].value.trim(), mal = ['nombre', 'lugar', 'acepto'].filter(k => !revisa(F.elements[k])); if (mal.length) return F.elements[mal[0]].focus();
    const m = `Hola, INGEOTOL. Soy ${v('nombre')} (${v('quien').toLowerCase()}).\nQuiero cotizar: ${v('tipo').toLowerCase()}, en ${v('lugar')}.${v('cuento') ? '\n' + v('cuento') : ''}\nAutorizo el uso de mis datos para responder esta solicitud.`;
    if (e.submitter?.value === 'mail') location.href = `mailto:ingeotol@gmail.com?subject=${encodeURIComponent('Cotización: ' + v('tipo') + ' en ' + v('lugar'))}&body=${encodeURIComponent(m)}`;
    else open('https://wa.me/573043384240?text=' + encodeURIComponent(m), '_blank', 'noopener,noreferrer') });
})();
