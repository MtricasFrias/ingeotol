/* Símbolos de los registros de perforación: cada material con su trama, como en un perfil de suelos. */
const LITO = (() => {
  const K = ISO.COL, o = 'rgba(14,39,48,.34)', cl = 'rgba(246,239,227,.42)';
  const T = {
    relleno: ['#8a7a63', `<path d="M4 6l7 2-3 6zM19 15l6-3 2 7zM12 22l5 1-2 4z" fill="${o}"/>`],
    limo: ['#b87a48', `<path d="M5 4v6M14 12v6M23 4v6M5 20v6M23 20v6" stroke="${o}" stroke-width="1.6" stroke-linecap="round"/>`],
    arcilla: ['#9a5f34', `<path d="M2 7h9M17 7h9M10 21h9" stroke="${cl}" stroke-width="1.8" stroke-linecap="round"/>`],
    arena: ['#dcb878', `<g fill="${o}"><circle cx="5" cy="6" r="1.4"/><circle cx="16" cy="3" r="1.1"/><circle cx="23" cy="11" r="1.4"/><circle cx="11" cy="14" r="1.1"/><circle cx="4" cy="22" r="1.2"/><circle cx="18" cy="21" r="1.5"/></g>`],
    grava: ['#8d9a9c', `<g fill="none" stroke="${cl}" stroke-width="1.6"><ellipse cx="8" cy="8" rx="5" ry="3.8"/><ellipse cx="21" cy="13" rx="4" ry="5"/><ellipse cx="9" cy="21" rx="4.6" ry="3.4"/></g>`],
    roca: ['#43525a', `<path d="M7 3v8M3 7h8M21 15v8M17 19h8" stroke="${cl}" stroke-width="1.6" stroke-linecap="round"/>`],
    pasto: ['#74a83f', '']
  };
  return { tramas: () => `<svg class="tramas" width="0" height="0" aria-hidden="true"><defs>${Object.entries(T).map(([k, [c, d]]) => `<pattern id="t-${k}" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M0 0h28v28H0z" fill="${c}"/>${d}</pattern>`).join('')}</defs></svg>`, color: k => T[k][0] };
})();
