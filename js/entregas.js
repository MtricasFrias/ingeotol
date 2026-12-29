/* Demostración de la zona de entregas. Todo pasa en esta página: no se envía ni se guarda nada. Las hojas son del puente de Flandes, sin nombres ni resultados. */
(() => {
  const EJEMPLO = { codigo: 'FLA7-K2M9', correo: 'cliente@ejemplo.co' }, z = $('.entrega'), v = $('.vitrina video'), ORDEN = ['entrar', 'verificar', 'paquete', 'libre'], CORTE = { entrar: 0, verificar: 0, paquete: 46 / 24, libre: 150 / 24 };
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
  $('[data-e=verificar]').addEventListener('submit', e => { e.preventDefault(); if (clave.value.replace(/\D/g, '') !== clavePaso) { $('#mal-v').textContent = 'Ese código no coincide. Revise el mensaje de ejemplo.'; return tiembla(e.target) } $('#mal-v').textContent = ''; clavePaso = ''; va('paquete') });
  $('#ampliar').addEventListener('click', () => $('#grande').showModal()); $('#grande').addEventListener('click', () => $('#grande').close());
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
