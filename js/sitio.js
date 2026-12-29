/* Lo común a todas las páginas: menú, aparición al bajar, aviso de privacidad y defensa contra marcos ajenos. */
const $ = (s, d = document) => d.querySelector(s), $$ = (s, d = document) => [...d.querySelectorAll(s)];
const nodo = (t, x, c) => { const e = document.createElement(t); if (x !== undefined) e.textContent = x; if (c) e.className = c; return e };
const GUARDA = { lee: k => { try { return localStorage.getItem('ingeotol.' + k) } catch { return null } }, pon: (k, v) => { try { localStorage.setItem('ingeotol.' + k, v) } catch { } } };
const QUIETO = matchMedia('(prefers-reduced-motion: reduce)').matches;
// La dirección solo se usa para buscar en una lista cerrada; nunca se escribe en la página
const DIRECCION = () => Object.fromEntries([...location.hash.slice(1, 120).matchAll(/(?:^|&)([a-z]{1,10})=([a-z0-9-]{1,40})(?=&|$)/g)].map(m => [m[1], m[2]]));
if (window.top !== window.self) document.documentElement.classList.add('enmarcada');
document.body.insertAdjacentElement('afterbegin', pinta(document.createElement('div'), LITO.tramas()));
(() => {
  const b = $('.menu-boton'), n = $('.menu'); if (b) { const pon = v => { b.setAttribute('aria-expanded', v); n.classList.toggle('abierto', v) };
    b.addEventListener('click', () => pon(b.getAttribute('aria-expanded') !== 'true')); n.addEventListener('click', e => e.target.closest('a') && pon(false)); addEventListener('keydown', e => { if (e.key === 'Escape' && n.classList.contains('abierto')) { pon(false); b.focus() } }) }
  const ojo = new IntersectionObserver(L => L.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visto'); ojo.unobserve(e.target) } }), { threshold: .16, rootMargin: '0px 0px -6% 0px' });
  $$('.ve-a').forEach(e => ojo.observe(e));
  const av = $('.aviso'); if (av && GUARDA.lee('aviso') !== '1') { av.hidden = false; $('button', av).addEventListener('click', () => { GUARDA.pon('aviso', '1'); av.hidden = true }) }
  $('#borra')?.addEventListener('click', () => { try { ['aviso', 'nivel'].forEach(k => localStorage.removeItem('ingeotol.' + k)) } catch { } $('#borradas').textContent = 'Listo, quedaron borradas.' });
})();
