// Lectura de datos públicos de YouTube (sin claves): estado del vídeo, capítulos y listas
const CABECERAS = {
  'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36',
  'Accept-Language': 'es-ES,es;q=0.9,en;q=0.8',
  'Cookie': 'CONSENT=YES+cb; SOCS=CAI'
};
const cache = new Map();

async function pagina(url) {
  let ultimo;
  for (let i = 0; i < 3; i++) {
    try {
      const r = await fetch(url, { headers: CABECERAS });
      if (r.status === 429) { await new Promise(x => setTimeout(x, 1500 * (i + 1))); continue; }
      return await r.text();
    } catch (e) { ultimo = e; await new Promise(x => setTimeout(x, 800 * (i + 1))); }
  }
  throw ultimo || new Error('Sin respuesta de YouTube');
}

function extraer(html, nombre) {
  const i = html.indexOf(nombre + ' = ');
  if (i < 0) return null;
  let j = html.indexOf('{', i), prof = 0, enTexto = false, esc = false;
  for (let k = j; k < html.length; k++) {
    const c = html[k];
    if (enTexto) { if (esc) esc = false; else if (c === '\\') esc = true; else if (c === '"') enTexto = false; continue; }
    if (c === '"') enTexto = true;
    else if (c === '{') prof++;
    else if (c === '}') { prof--; if (prof === 0) { try { return JSON.parse(html.slice(j, k + 1)); } catch (e) { return null; } } }
  }
  return null;
}

function recorrer(o, clave, fn) {
  if (!o || typeof o !== 'object') return;
  if (Array.isArray(o)) { o.forEach(x => recorrer(x, clave, fn)); return; }
  for (const k in o) { if (k === clave) fn(o[k]); recorrer(o[k], clave, fn); }
}

async function video(id) {
  if (!/^[\w-]{11}$/.test(id || '')) return { estado: 'mal', motivo: 'El identificador del vídeo no es válido' };
  if (cache.has(id)) return cache.get(id);
  let html;
  try { html = await pagina('https://www.youtube.com/watch?v=' + id + '&hl=es'); }
  catch (e) { return { estado: 'error', motivo: 'No se pudo conectar con YouTube. Revisa tu conexión.' }; }
  const pr = extraer(html, 'ytInitialPlayerResponse'), d = extraer(html, 'ytInitialData');
  if (!pr) return { estado: 'error', motivo: 'YouTube no devolvió datos del vídeo' };
  const ps = pr.playabilityStatus || {}, vd = pr.videoDetails || {};
  let estado = 'ok', motivo = '';
  if (ps.status === 'ERROR') { estado = 'no_existe'; motivo = 'El vídeo no existe o se ha borrado'; }
  else if (ps.status === 'LOGIN_REQUIRED' && /bot/i.test(ps.reason || '')) { estado = 'error'; motivo = 'YouTube ha pedido una verificación. Inténtalo de nuevo en unos minutos.'; }
  else if (ps.status === 'LOGIN_REQUIRED') { estado = 'privado'; motivo = (ps.reason || '').toLowerCase().includes('priv') ? 'El vídeo es privado' : 'El vídeo requiere iniciar sesión (restricción de edad)'; }
  else if (ps.status === 'UNPLAYABLE') { estado = 'no_disponible'; motivo = ps.reason || 'El vídeo no se puede reproducir'; }
  else if (ps.status !== 'OK') { estado = 'no_disponible'; motivo = ps.reason || 'El vídeo no está disponible'; }
  else if (ps.playableInEmbed === false) { estado = 'no_insertable'; motivo = 'El autor no permite verlo fuera de YouTube'; }
  const caps = [];
  recorrer(d, 'chapterRenderer', v => { try { caps.push({ t: v.title.simpleText, a: Math.round(v.timeRangeStartMillis / 1000) }); } catch (e) {} });
  const unicos = [...new Map(caps.map(c => [c.a, c])).values()].sort((x, y) => x.a - y.a);
  // Si no hay capítulos en la página, se buscan marcas de tiempo en la descripción
  if (!unicos.length && vd.shortDescription) {
    for (const lin of vd.shortDescription.split('\n')) {
      const m = lin.match(/^\s*[\[(]?((?:\d{1,2}:)?\d{1,2}:\d{2})[\])]?\s*[-–—:|]?\s*(.+)$/);
      if (m) { const a = m[1].split(':').map(Number).reduce((x, y) => x * 60 + y, 0); unicos.push({ t: m[2].trim(), a }); }
    }
    // marcas sueltas que no forman un índice (menos de 3) no se usan
    if (unicos.length < 3) unicos.length = 0;
  }
  // Momentos clave que YouTube genera en algunos vídeos sin capítulos
  if (!unicos.length) {
    recorrer(d, 'macroMarkersListItemRenderer', v => {
      try {
        const t = v.title.simpleText || v.title.runs.map(r => r.text).join('');
        const a = (v.timeDescription.simpleText || '').split(':').map(Number).reduce((x, y) => x * 60 + y, 0);
        if (t && a >= 0 && !unicos.some(u => u.a === a)) unicos.push({ t, a });
      } catch (e) {}
    });
    unicos.sort((x, y) => x.a - y.a);
  }
  // Datos públicos de la página: visualizaciones y Me gusta
  let megusta = '';
  recorrer(d, 'likeButtonViewModel', v => { if (!megusta) { const m = JSON.stringify(v).match(/"title":"([^"]+)"/); if (m) megusta = m[1]; } });
  let sb = '';
  try { sb = pr.storyboards.playerStoryboardSpecRenderer.spec || ''; } catch (e) {}
  const res = { estado, motivo, id, t: vd.title || '', autor: vd.author || '', dur: +vd.lengthSeconds || 0, caps: unicos, vistas: +vd.viewCount || 0, megusta, sb };
  if (estado === 'ok') cache.set(id, res);
  return res;
}

async function lista(id) {
  if (!/^[\w-]{10,64}$/.test(id || '')) return { estado: 'mal', motivo: 'El identificador de la lista no es válido' };
  let html;
  try { html = await pagina('https://www.youtube.com/playlist?list=' + id + '&hl=es'); }
  catch (e) { return { estado: 'error', motivo: 'No se pudo conectar con YouTube. Revisa tu conexión.' }; }
  const d = extraer(html, 'ytInitialData');
  if (!d) return { estado: 'no_existe', motivo: 'La lista no existe o es privada' };
  const videos = [];
  recorrer(d, 'playlistVideoRenderer', v => {
    if (!v.videoId || v.isPlayable === false) return;
    videos.push({ id: v.videoId, t: (v.title && (v.title.runs ? v.title.runs.map(r => r.text).join('') : v.title.simpleText)) || 'Vídeo', dur: +v.lengthSeconds || 0 });
  });
  // Formato nuevo de YouTube (lockupViewModel)
  if (!videos.length) recorrer(d, 'lockupViewModel', v => {
    if (v.contentType !== 'LOCKUP_CONTENT_TYPE_VIDEO' || !v.contentId) return;
    let dur = 0;
    recorrer(v, 'thumbnailBadgeViewModel', b => { if (!dur && /^\d+(:\d+)+$/.test(b.text || '')) dur = b.text.split(':').map(Number).reduce((x, y) => x * 60 + y, 0); });
    const t = v.metadata && v.metadata.lockupMetadataViewModel && v.metadata.lockupMetadataViewModel.title && v.metadata.lockupMetadataViewModel.title.content;
    if (!videos.some(x => x.id === v.contentId)) videos.push({ id: v.contentId, t: t || 'Vídeo', dur });
  });
  let titulo = '', autor = '';
  recorrer(d, 'playlistHeaderRenderer', h => { titulo = titulo || (h.title && h.title.simpleText) || ''; autor = autor || (h.ownerText && h.ownerText.runs && h.ownerText.runs[0].text) || ''; });
  recorrer(d, 'pageHeaderViewModel', h => { titulo = titulo || (h.title && h.title.dynamicTextViewModel && h.title.dynamicTextViewModel.text && h.title.dynamicTextViewModel.text.content) || ''; });
  if (!videos.length) return { estado: 'no_existe', motivo: 'La lista está vacía, es privada o no existe' };
  return { estado: 'ok', id, titulo, autor, videos };
}

// Cambios de escena a partir de las miniaturas de la barra de progreso (las mismas que enseña
// el reproductor de YouTube al pasar el ratón). Se analizan en el ordenador, sin enviar nada.
const escCache = new Map();
async function escenas(id) {
  if (escCache.has(id)) return escCache.get(id);
  const v = await video(id);
  if (v.estado !== 'ok' || !v.sb) return null;
  const sp = v.sb.split('|'), lv = Math.min(2, sp.length - 1);
  const [, , n, c, r, ivms, nm, sg] = sp[lv].split('#');
  const N = +n, C = +c, R = +r, iv = (+ivms / 1000) || (v.dur / N);
  if (!N || !C || !R || !/^https:\/\/i\.ytimg\.com\//.test(sp[0])) return null;
  const { nativeImage } = require('electron');
  const P = require('../app/particion.js');
  const fr = [];
  for (let pg = 0; pg * C * R < N && pg < 200; pg++) {
    const u = sp[0].replace('$L', String(lv - 1)).replace('$N', nm.replace('$M', String(pg))) + '&sigh=' + sg;
    let buf;
    try { const rr = await fetch(u, { headers: CABECERAS }); if (!rr.ok) return null; buf = Buffer.from(await rr.arrayBuffer()); } catch (e) { return null; }
    const img = nativeImage.createFromBuffer(buf); const { width: W, height: H } = img.getSize();
    if (!W) return null;
    const px = img.toBitmap(), tw = Math.floor(W / C), th = Math.floor(H / R);
    for (let j = 0; j < C * R && pg * C * R + j < N; j++) {
      const x0 = (j % C) * tw + 1, y0 = Math.floor(j / C) * th + 1, w = tw - 2, h = th - 2, t = new Uint8ClampedArray(w * h * 4);
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        const s = ((y0 + y) * W + x0 + x) * 4, d = (y * w + x) * 4;
        t[d] = px[s + 2]; t[d + 1] = px[s + 1]; t[d + 2] = px[s]; t[d + 3] = 255; // BGRA -> RGBA
      }
      fr.push(P.rasgos(t, w, h));
    }
  }
  const res = { iv, sc: P.puntuar(fr) };
  escCache.set(id, res);
  return res;
}

module.exports = { video, lista, escenas };
