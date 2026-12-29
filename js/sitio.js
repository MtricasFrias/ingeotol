/* Lo común a todas las páginas: menú, aparición al bajar, videos de fondo, aviso de privacidad y defensa contra marcos ajenos. */
const $ = (s, d = document) => d.querySelector(s), $$ = (s, d = document) => [...d.querySelectorAll(s)];
const GUARDA = { lee: k => { try { return localStorage.getItem('ingeotol.' + k) } catch { return null } }, pon: (k, v) => { try { localStorage.setItem('ingeotol.' + k, v) } catch { } } };
const QUIETO = matchMedia('(prefers-reduced-motion: reduce)').matches;
const entre = (a, b, x) => Math.min(b, Math.max(a, x));
/** Avisa cuando un elemento entra o sale de la pantalla. */
const mira = (e, f, o = {}) => { const i = new IntersectionObserver(L => L.forEach(x => f(x.isIntersecting, x)), o); (Array.isArray(e) ? e : [e]).forEach(x => i.observe(x)); return i };
document.documentElement.classList.add('js');
if (window.top !== window.self) document.documentElement.classList.add('enmarcada');
(() => {
  const b = $('.menu-boton'), n = $('.menu'), pon = v => { b.setAttribute('aria-expanded', v); n.classList.toggle('abierto', v) };
  b.addEventListener('click', () => pon(b.getAttribute('aria-expanded') !== 'true'));
  n.addEventListener('click', e => e.target.closest('a') && pon(false));
  addEventListener('keydown', e => { if (e.key === 'Escape' && n.classList.contains('abierto')) { pon(false); b.focus() } });
  const ojo = mira($$('.ve'), (si, x) => { if (si) { x.target.classList.add('visto'); ojo.unobserve(x.target) } }, { threshold: .18 });
  // videos de fondo: solo cargan y corren cuando se ven
  mira($$('video[data-fondo]'), (si, x) => { const v = x.target; if (si && !QUIETO) { if (!v.src) v.src = v.dataset.fondo; v.play().catch(() => { }) } else v.pause() }, { rootMargin: '120px' });
  const av = $('.aviso'); if (GUARDA.lee('aviso') !== '1') { av.hidden = false; $('button', av).addEventListener('click', () => { GUARDA.pon('aviso', '1'); av.hidden = true }) }
  $('#borra')?.addEventListener('click', () => { try { ['aviso', 'nivel'].forEach(k => localStorage.removeItem('ingeotol.' + k)) } catch { } $('#borradas').textContent = 'Listo, quedaron borradas.' });
})();
