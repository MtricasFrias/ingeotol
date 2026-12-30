/* Demostración de la zona de entregas. Todo pasa en esta página: no se envía ni se guarda nada. Las hojas son del puente de Flandes, sin nombres ni resultados. */
(() => {
  const EJEMPLO = { codigo: 'FLA7-K2M9', correo: 'cliente@ejemplo.co' }, z = $('.entrega'), v = $('.vitrina video'), ORDEN = ['entrar', 'verificar', 'revision', 'pago', 'libre'], CORTE = { entrar: 0, verificar: 0, revision: 46 / 24, pago: 46 / 24, libre: 150 / 24 };
  const codigo = $('#codigo'), correo = $('#correo-e'), clave = $('#clave'); let clavePaso = '', fallos = 0, quien = '', hasta = 0;
  // la vitrina corre hasta el punto que corresponde a cada paso
  const mueve = t => { hasta = t; if (QUIETO || t < v.currentTime - .03) { v.pause(); v.currentTime = t } else if (t > v.currentTime + .03) v.play().then(cuida).catch(() => { v.currentTime = hasta }) };
  const para = () => { if (!v.paused && v.currentTime >= hasta - .02) { v.pause(); if (v.currentTime > hasta + .15) v.currentTime = hasta } };
  const cuida = () => { para(); if (!v.paused) (v.requestVideoFrameCallback ? f => v.requestVideoFrameCallback(f) : requestAnimationFrame)(cuida) }; v.addEventListener('timeupdate', para);
  const va = (paso, foco = true) => {
    z.dataset.paso = paso; $$('.paso-e', z).forEach(p => p.hidden = p.dataset.e !== paso); const n = ORDEN.indexOf(paso);
    $$('.ruta li', z).forEach((l, i) => { l.classList.toggle('hecho', i < n || paso === 'libre'); i === n ? l.setAttribute('aria-current', 'step') : l.removeAttribute('aria-current') });
    mueve(CORTE[paso]); const h = $(`[data-e=${paso}] h2`, z); h.tabIndex = -1; if (foco) h.focus({ preventScroll: true }); if (foco && innerWidth < 981) $('.vitrina').scrollIntoView({ behavior: QUIETO ? 'auto' : 'smooth' });
  };
  const tiembla = e => { e.classList.remove('tiembla'); void e.offsetWidth; e.classList.add('tiembla') };
  codigo.addEventListener('input', () => { const t = codigo.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8); codigo.value = t.length > 4 ? t.slice(0, 4) + '-' + t.slice(4) : t });
  $('#ejemplo').addEventListener('click', () => { codigo.value = EJEMPLO.codigo; correo.value = EJEMPLO.correo; $('#mal-e').textContent = ''; $('[data-e=entrar] [type=submit]').focus() });
  $('[data-e=entrar]').addEventListener('submit', e => {
    e.preventDefault(); const mal = $('#mal-e');
    if (fallos > 4) { mal.textContent = 'Demasiados intentos. Por seguridad, el acceso queda en pausa unos minutos.'; return tiembla(e.target) }
    if (codigo.value !== EJEMPLO.codigo || correo.value.trim().toLowerCase() !== EJEMPLO.correo) { fallos++; mal.textContent = 'No encontramos una entrega con esos datos.'; return tiembla(e.target) }
    mal.textContent = ''; fallos = 0; quien = correo.value.trim(); clavePaso = String(crypto.getRandomValues(new Uint32Array(1))[0] % 900000 + 100000); $('#usa-codigo').textContent = clavePaso.slice(0, 3) + ' ' + clavePaso.slice(3); clave.value = ''; va('verificar');
  });
  $('#usa-codigo').addEventListener('click', () => { clave.value = clavePaso; $('#mal-v').textContent = ''; $('[data-e=verificar] [type=submit]').focus() });
  $('[data-e=verificar]').addEventListener('submit', e => { e.preventDefault(); if (clave.value.replace(/\D/g, '') !== clavePaso) { $('#mal-v').textContent = 'Ese código no coincide. Revise el mensaje de ejemplo.'; return tiembla(e.target) } $('#mal-v').textContent = ''; clavePaso = ''; va('revision') });
  // la vista protegida: las hojas ya vienen borrosas y marcadas, aquí solo se pasan. Cada una: [número de hoja, título]
  const VISTAS = {
    plano: { n: 'Plano', de: 1, h: [[1, 'Ubicación de los sondeos y la línea sísmica']] },
    informe: { n: 'Informe', de: 40, h: [[1, 'Portada'], [2, 'Índice'], [6, 'Localización'], [7, 'Geología de la zona'], [14, 'Exploración en campo'], [17, 'Clasificación de los suelos'], [22, 'Perfil del suelo'], [25, 'Capacidad de los pilotes'], [31, 'Respuesta ante cargas laterales']] },
    ensayos: { n: 'Ensayos', de: 43, h: [[1, 'Clasificación, sondeo 1'], [12, 'Clasificación, sondeo 2'], [25, 'Corte directo, lecturas'], [27, 'Corte directo, curvas'], [31, 'Corte directo, curvas'], [34, 'Corte directo, curvas'], [42, 'Gravedad específica']] },
    fotos: { n: 'Fotos', de: 7, h: [[1, 'Muestras recuperadas'], [3, 'Muestras recuperadas'], [5, 'Cajas de muestras'], [7, 'Sitio de trabajo']] }
  };
  const visor = $('#visor'), mesa = $('.v-mesa', visor), tira = $('.v-tira', visor), zoom = $('#v-zoom'), ruta = (d, i) => `img/vista-${d}-${i + 1}.webp`; let doc = 'plano', hoja = 0, x0 = 0;
  const acerca = (si, x = .5, y = .4) => { mesa.classList.toggle('cerca', si); zoom.textContent = si ? 'Alejar' : 'Acercar'; const m = mesa.firstElementChild; if (si) mesa.scrollTo(m.offsetWidth * x - mesa.clientWidth / 2, m.offsetHeight * y - mesa.clientHeight / 2) };
  const pinta = (i, lado = 1) => {
    const V = VISTAS[doc]; hoja = (i + V.h.length) % V.h.length; const [n, t] = V.h[hoja], m = doc === 'plano' ? new Image(1500, 904) : new Image(900, 1165); acerca(false); m.src = ruta(doc, hoja); m.alt = `${V.n}, hoja ${n}: ${t}. Borrosa y con marca de agua.`; m.style.setProperty('--lado-h', lado); mesa.replaceChildren(m);
    $('.v-pie b', visor).textContent = t; $('.v-pie span', visor).textContent = V.de === 1 ? 'Hoja única' : `Hoja ${n} de ${V.de}`; $$('.v-mueve', visor).forEach(b => b.hidden = V.h.length < 2);
    $$('button', tira).forEach((b, k) => { k === hoja ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'); if (k === hoja) b.scrollIntoView({ block: 'nearest', inline: 'nearest' }) });
  };
  const muestra = d => {
    doc = d; $$('[data-doc-v]', visor).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.docV === d)));
    tira.replaceChildren(...VISTAS[d].h.map(([n], i) => { const l = document.createElement('li'), b = document.createElement('button'), m = d === 'plano' ? new Image(1500, 904) : new Image(900, 1165); b.type = 'button'; m.src = ruta(d, i); m.alt = `Hoja ${n}`; b.append(m); b.addEventListener('click', () => pinta(i, i < hoja ? -1 : 1)); l.append(b); return l }));
    if (!visor.open) visor.showModal(); pinta(0);
  };
  $$('[data-ver]').forEach(b => b.addEventListener('click', () => muestra(b.dataset.ver))); $$('[data-doc-v]').forEach(b => b.addEventListener('click', () => muestra(b.dataset.docV)));
  $$('.v-mueve', visor).forEach(b => b.addEventListener('click', () => pinta(hoja + +b.dataset.v, +b.dataset.v))); $('.v-cierra').addEventListener('click', () => visor.close()); visor.addEventListener('click', e => { if (e.target === visor) visor.close() });
  visor.addEventListener('keydown', e => { const s = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (s && VISTAS[doc].h.length > 1 && !mesa.classList.contains('cerca')) { e.preventDefault(); pinta(hoja + s, s) } });
  zoom.addEventListener('click', () => acerca(!mesa.classList.contains('cerca'))); mesa.addEventListener('click', e => { if (e.target.tagName !== 'IMG') return; const r = e.target.getBoundingClientRect(); acerca(!mesa.classList.contains('cerca'), (e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height) });
  mesa.addEventListener('touchstart', e => { x0 = e.touches[0].clientX }, { passive: true }); mesa.addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 55 && VISTAS[doc].h.length > 1 && !mesa.classList.contains('cerca')) pinta(hoja - Math.sign(d), -Math.sign(d)) }, { passive: true });
  $('#a-pago').addEventListener('click', () => va('pago')); $('#a-revisar').addEventListener('click', () => va('revision'));
  const DICE = { PSE: 'Se abre la página de su banco. INGEOTOL no ve su clave ni su saldo.', Tarjeta: 'Los datos se escriben en la página de la pasarela de pagos, nunca en la de INGEOTOL.', Transferencia: 'El paquete se libera cuando el banco confirma que el dinero llegó.' }, medio = () => $('#medio-t').textContent = DICE[$('[name=medio]:checked').value];
  $$('[name=medio]').forEach(r => r.addEventListener('change', medio)); medio();
  $('#pagar').addEventListener('click', e => { const b = e.currentTarget, t = $('span', b); b.classList.add('espera'); b.setAttribute('aria-disabled', 'true'); t.textContent = 'Confirmando el pago'; setTimeout(() => { b.classList.remove('espera'); b.removeAttribute('aria-disabled'); t.textContent = 'Pagar y liberar'; va('libre') }, 1700) });
  $('#no-es').addEventListener('click', () => { va('entrar'); $('#mal-e').textContent = 'Si el paquete no es el suyo, escríbale a INGEOTOL. Nadie más verá su proyecto.' });
  $('#otra-vez').addEventListener('click', () => { codigo.value = correo.value = ''; $('#mal-e').textContent = ''; va('entrar') });
  $$('.libres li').forEach((l, i) => l.style.setProperty('--i', i));
  // muestra en PDF, armada aquí mismo y marcada con quien la recibe
  const pdf = doc => {
    const l1 = s => [...s].map(c => { const n = c.charCodeAt(0); return n < 256 ? (/[()\\]/.test(c) ? '\\' + c : c) : '?' }).join(''), hoy = new Date().toLocaleDateString('es-CO'), T = (x, y, n, t, f = 'F1') => `BT /${f} ${n} Tf ${x} ${y} Td (${l1(t)}) Tj ET\n`;
    const c = '0.455 0.659 0.247 rg 0 800 595 6 re f 0.059 0.149 0.18 rg\n' + T(56, 724, 13, 'INGEOTOL S.A.S.', 'F2') + T(56, 640, 34, doc, 'F2') + T(56, 606, 15, 'Estudio de suelos, puente vereda El Colegio, Flandes') + T(56, 540, 12, 'Este archivo es una muestra de la zona de entregas de INGEOTOL.') + T(56, 520, 12, 'El documento completo solo lo recibe quien contrató el estudio.') + T(56, 96, 10, `Copia para ${quien}, ${hoy}`) + '0.86 0.89 0.88 rg BT /F2 104 Tf 0.819 0.574 -0.574 0.819 118 190 Tm (MUESTRA) Tj ET\n';
    const O = ['<</Type/Catalog/Pages 2 0 R>>', '<</Type/Pages/Kids[3 0 R]/Count 1>>', '<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Contents 4 0 R/Resources<</Font<</F1 5 0 R/F2 6 0 R>>>>>>', `<</Length ${c.length}>>stream\n${c}endstream`, ...['', '-Bold'].map(b => `<</Type/Font/Subtype/Type1/BaseFont/Helvetica${b}/Encoding/WinAnsiEncoding>>`)];
    let s = '%PDF-1.4\n'; const p = O.map((o, i) => { const n = s.length; s += `${i + 1} 0 obj${o}endobj\n`; return n }), x = s.length; s += `xref\n0 ${O.length + 1}\n0000000000 65535 f \n${p.map(n => String(n).padStart(10, '0') + ' 00000 n \n').join('')}trailer<</Size ${O.length + 1}/Root 1 0 R>>\nstartxref\n${x}\n%%EOF`;
    return new Blob([Uint8Array.from(s, q => q.charCodeAt(0))], { type: 'application/pdf' });
  };
  $$('[data-doc]').forEach(b => b.addEventListener('click', () => { const a = document.createElement('a'), u = URL.createObjectURL(pdf(b.dataset.doc)); a.href = u; a.download = `Muestra ${b.dataset.doc} INGEOTOL.pdf`; a.click(); setTimeout(() => URL.revokeObjectURL(u), 4000); $('#bajado').textContent = `Listo: descargó la muestra de ${b.dataset.doc.toLowerCase()}, marcada para ${quien}.` }));
  va('entrar', false);
})();
