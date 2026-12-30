/* Paquetes de la demostración: se arman, se guardan y se abren solo en este navegador. No sale nada a internet. */
const PAQ = (() => {
  const LETRAS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789', NOMBRES = { plano: 'Plano', informe: 'Informe', ensayos: 'Ensayos', fotos: 'Fotos' };
  const lee = () => { try { const L = JSON.parse(GUARDA.lee('paquetes') || '[]'); return Array.isArray(L) ? L : [] } catch { return [] } };
  const guarda = L => { try { localStorage.setItem('ingeotol.paquetes', JSON.stringify(L)); return true } catch { return false } };
  const codigo = () => { const t = [...crypto.getRandomValues(new Uint8Array(8))].map(x => LETRAS[x % LETRAS.length]).join(''); return t.slice(0, 4) + '-' + t.slice(4) };
  const pasa = (img, w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.imageSmoothingQuality = 'high'; g.drawImage(img, 0, 0, c.width, c.height); return c };
  const cabe = (img, lado) => { const e = Math.min(1, lado / Math.max(img.width, img.height)); return pasa(img, img.width * e, img.height * e) };
  /** Reduce la hoja hasta que la letra desaparece, la vuelve a ampliar y le pone la marca. De una imagen así no se recupera el texto. */
  const protege = c => {
    const W = c.width, H = c.height; let a = c; const fin = Math.min(1, (W > H ? 330 : 200) / Math.max(W, H)); while (a.width * .5 > W * fin) a = pasa(a, a.width * .5, a.height * .5); a = pasa(a, W * fin, H * fin); while (a.width * 2 < W) a = pasa(a, a.width * 2, a.height * 2); a = pasa(a, W, H);
    const g = a.getContext('2d'), n = Math.max(15, Math.max(W, H) / 40), t = 'INGEOTOL     VISTA PREVIA     ', L = Math.hypot(W, H); g.save(); g.translate(W / 2, H / 2); g.rotate(-.47); g.font = `600 ${n}px Geologica, sans-serif`; g.fillStyle = '#183b4a'; g.globalAlpha = .19; const p = g.measureText(t).width;
    for (let y = -L / 2, k = 0; y < L / 2; y += n * 4.1, k++) for (let x = -L / 2 - (k % 2) * p / 2; x < L / 2; x += p) g.fillText(t, x, y); g.restore(); return a
  };
  const texto = (c, q) => c.toDataURL('image/jpeg', q).split(',')[1];
  const bin = b => atob(b);
  /** Un lienzo con la hoja guardada. */
  const lamina = (h, clara) => { const c = document.createElement('canvas'); c.width = h.w; c.height = h.h; c.setAttribute('role', 'img'); createImageBitmap(new Blob([Uint8Array.from(bin(clara ? h.c : h.b), x => x.charCodeAt(0))], { type: 'image/jpeg' })).then(i => c.getContext('2d').drawImage(i, 0, 0, c.width, c.height)); return c };
  return { lee, guarda, codigo, cabe, protege, texto, bin, lamina, NOMBRES };
})();
