/* Cotización guiada: cuatro preguntas que van escribiendo el mensaje. Nada sale de aquí hasta que la persona lo envía desde su WhatsApp o su correo. */
(() => {
  const F = $('.cotiza-f'), P = $$('.pregunta', F), R = { obra: '', lugar: '', punto: '', quien: '' }, orden = P.map(p => p.dataset.p), limpio = t => t.replace(/[\u0000-\u001f<>]/g, ' ').replace(/\s+/g, ' ').trim();
  $('#municipios').append(...'Alpujarra,Alvarado,Ambalema,Anzoátegui,Armero Guayabal,Ataco,Cajamarca,Carmen de Apicalá,Casabianca,Chaparral,Coello,Coyaima,Cunday,Dolores,Espinal,Falan,Flandes,Fresno,Guamo,Herveo,Honda,Ibagué,Icononzo,Lérida,Líbano,Mariquita,Melgar,Murillo,Natagaima,Ortega,Palocabildo,Piedras,Planadas,Prado,Purificación,Rioblanco,Roncesvalles,Rovira,Saldaña,San Antonio,San Luis,Santa Isabel,Suárez,Valle de San Juan,Venadillo,Villahermosa,Villarrica'.split(',').map(m => Object.assign(document.createElement('option'), { value: m })));
  const texto = () => ['Hola, INGEOTOL.', R.obra && `Necesito ${R.obra}${R.lugar ? ' en ' + R.lugar : ''}.`, R.punto, limpio($('#mas').value) && limpio($('#mas').value).replace(/[.\s]*$/, '.'), R.quien && `Mi nombre es ${R.quien}.`].filter(Boolean).join(' ');
  const pinta = () => {
    const m = $('#mensaje'), pieza = (k, t) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = t; b.title = 'Cambiar esta respuesta'; b.addEventListener('click', () => ve(k)); return b }, falta = t => Object.assign(document.createElement('i'), { textContent: t });
    m.replaceChildren('Hola, INGEOTOL. Necesito ', R.obra ? pieza('obra', R.obra) : falta('…'), ...(R.obra ? [' en ', R.lugar ? pieza('lugar', R.lugar) : falta('…'), '. '] : []), ...(R.punto ? [pieza('punto', R.punto), ' '] : []), limpio($('#mas').value) ? limpio($('#mas').value) + ' ' : '', ...(R.quien ? ['Mi nombre es ', pieza('quien', R.quien), '.'] : []));
    $('#por-whatsapp').href = 'https://wa.me/573043384240?text=' + encodeURIComponent(texto()); $('#por-correo').href = 'mailto:ingeotol@gmail.com?subject=' + encodeURIComponent('Solicitud de cotización') + '&body=' + encodeURIComponent(texto());
  };
  const ve = k => { P.forEach(p => p.hidden = p.dataset.p !== k); const p = P[orden.indexOf(k)]; pinta(); $('input, button', p).focus({ preventScroll: true }); const a = $('#cotizar .cotiza-g').getBoundingClientRect().top; if (a < 0 || a > innerHeight * .7) $('#cotizar .cotiza-g').scrollIntoView({ block: 'start' }) };
  const sigue = k => ve(orden[orden.indexOf(k) + 1]);
  F.addEventListener('submit', e => e.preventDefault());
  F.addEventListener('click', e => {
    const b = e.target.closest('[data-v]'); if (b) { const k = b.closest('.pregunta').dataset.p; R[k] = b.dataset.v; $$('[data-v]', b.parentElement).forEach(x => x.setAttribute('aria-pressed', x === b)); if (k === 'punto') $('#ojo').hidden = !('ojo' in b.dataset); return setTimeout(sigue, QUIETO ? 0 : 260, k) }
    if (e.target.closest('[data-sigue]')) lugar();
    const v = e.target.closest('#por-whatsapp, #por-correo'); if (v) { const q = limpio($('#nombre').value), si = $('#permiso').checked; $('#nombre-mal').textContent = q ? '' : 'Escriba un nombre para saber a quién responder.'; $('#permiso-mal').textContent = si ? '' : 'Marque la autorización para poder responderle.'; if (!q || !si) { e.preventDefault(); (q ? $('#permiso') : $('#nombre')).focus(); return } $('#enviado').textContent = v.id === 'por-whatsapp' ? 'Su mensaje quedó escrito en WhatsApp. Solo falta oprimir enviar.' : 'Su mensaje quedó escrito en el correo. Solo falta oprimir enviar.' }
  });
  const lugar = () => { const m = limpio($('#municipio').value), b = limpio($('#barrio').value); $('#municipio-mal').textContent = m ? '' : 'Escriba el municipio para continuar.'; if (!m) return $('#municipio').focus(); R.lugar = m + (b ? `, ${b}` : ''); sigue('lugar') };
  F.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('#municipio, #barrio')) { e.preventDefault(); lugar() } });
  $('#nombre').addEventListener('input', () => { R.quien = limpio($('#nombre').value); pinta() }); $('#mas').addEventListener('input', pinta);
  pinta();
})();
