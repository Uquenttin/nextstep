// Fuentes de vídeo además de YouTube. Solo se usan APIs públicas y oficiales de cada sitio,
// y solo contenido que el propio sitio permite ver fuera de su web.
//   Internet Archive  archive.org/details/<id>         (API de metadatos)
//   Wikimedia Commons commons.wikimedia.org/wiki/File:  (API de MediaWiki)
//   PeerTube          <instancia>/w/<id>, /w/p/<lista>  (API REST de PeerTube)
//   Vimeo             vimeo.com/<id>                    (oEmbed: falla si el autor no deja insertarlo)
//   Enlace directo    https://…/video.mp4|webm|m4v|ogv
const UA = { 'User-Agent': 'NextStep (https://uquenttin.github.io/nextstep/)', 'Accept': 'application/json' };
const cache = new Map();

async function json(url, ms = 15000) {
  const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), ms);
  try {
    const r = await fetch(url, { headers: UA, signal: ctl.signal, redirect: 'follow' });
    if (!r.ok) { const e = new Error('HTTP ' + r.status); e.status = r.status; throw e; }
    return await r.json();
  } finally { clearTimeout(t); }
}
const segs = v => { if (v == null) return 0; if (typeof v === 'number') return Math.round(v); const s = String(v).trim(); if (/^\d+(\.\d+)?$/.test(s)) return Math.round(+s); return s.split(':').map(Number).reduce((a, b) => a * 60 + (b || 0), 0); };
const limpio = s => String(s || '').replace(/<[^>]*>/g, '').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/\s+/g, ' ').trim();
const httpsOk = u => { try { const x = new URL(u); return x.protocol === 'https:' && !/^(localhost|127\.|10\.|192\.168\.|169\.254\.|\[)/.test(x.hostname); } catch (e) { return false; } };
const mal = motivo => ({ estado: 'mal', motivo });
const error = (e, quien) => ({ estado: 'error', motivo: e && e.status === 404 ? 'No existe o se ha borrado' : e && (e.status === 401 || e.status === 403) ? 'El autor no permite verlo fuera de ' + quien : 'No se pudo conectar con ' + quien + '. Revisa tu conexión.' });

// ---------- Internet Archive ----------
// Orden de las clases: por el número del título ("Lecture 3", "Lec 22", "4.1.2", "L01.2"),
// y si no lo hay, por el nombre del archivo. Las presentaciones van primero.
function claveClase(v) {
  const m = String(v.t).match(/(?:^|\b(?:lec(?:ture)?|clase|session|ses|L|unit|puzzle|part)\.?\s*)(\d+(?:[.-]\d+)*)/i);
  if (m) return m[1].split(/[.-]/).map(Number);
  if (/intro|overview|welcome|presentaci/i.test(v.t)) return [-1];
  return null;
}
function porClase(a, b) {
  const ka = claveClase(a), kb = claveClase(b);
  if (ka && kb) { for (let i = 0; i < Math.max(ka.length, kb.length); i++) { const x = ka[i] ?? -1, y = kb[i] ?? -1; if (x !== y) return x - y; } return 0; }
  if (ka) return -1; if (kb) return 1;
  return a.orden.localeCompare(b.orden, undefined, { numeric: true });
}
async function archive(id) {
  let m;
  try { m = await json('https://archive.org/metadata/' + encodeURIComponent(id)); } catch (e) { return error(e, 'Internet Archive'); }
  if (!m || !m.metadata) return { estado: 'no_existe', motivo: 'Ese elemento de Internet Archive no existe' };
  if (m.is_dark || m.metadata['access-restricted-item'] === 'true' || m.metadata['access-restricted-item'] === true) return { estado: 'no_disponible', motivo: 'Este elemento tiene el acceso restringido' };
  const md = m.metadata, files = m.files || [];
  // un vídeo por original: se elige la mejor versión que el navegador pueda reproducir
  const grupos = new Map();
  // H.264 es lo que mejor reproduce Chrome; los MPEG4 antiguos a veces no se pueden ver
  const prefer = f => { const fm = String(f.format || ''); return /h\.?264/i.test(fm) ? 5 : /mpeg4/i.test(fm) ? 3 : /webm/i.test(fm) ? 2 : /\.mp4$/i.test(f.name) ? 3 : 1; };
  for (const f of files) {
    const n = f.name || '';
    if (!/\.(mp4|m4v|webm|ogv)$/i.test(n) || /ogg/i.test(f.format || '') && !/\.webm$/i.test(n)) continue;
    const base = (f.original || n).replace(/\.[^.]+$/, '').replace(/\.(ia|512kb|h264)$/i, '');
    const g = grupos.get(base) || { pref: -1 };
    const t = limpio(f.title); if (t) g.t = t;
    if (!g.len && f.length) g.len = segs(f.length);
    if (prefer(f) > g.pref) { g.pref = prefer(f); g.f = f; }
    grupos.set(base, g);
  }
  const videos = [...grupos.values()].filter(g => g.f).map(g => ({
    t: g.t || g.f.name.replace(/\.[^.]+$/, '').replace(/\.(ia|512kb)$/i, '').replace(/[_-]+/g, ' ').replace(/^\d+\s*/, '').trim() || 'Vídeo',
    dur: segs(g.f.length) || g.len || 0,
    url: 'https://archive.org/download/' + encodeURIComponent(id) + '/' + g.f.name.split('/').map(encodeURIComponent).join('/'),
    orden: g.f.name
  })).sort(porClase).map(({ orden, ...v }) => v)
    // el mismo vídeo subido dos veces con distinto nombre
    .filter((v, i, arr) => !arr.slice(0, i).some(w => w.t.toLowerCase() === v.t.toLowerCase() && Math.abs(w.dur - v.dur) < 15));
  // títulos que son nombres de archivo: "Clase 1", "Clase 2"…
  let k = 0; for (const v of videos) { k++; if (/\.(mp4|m4v|webm|ogv)$|_\d+k\b|^[\w.-]+$/i.test(v.t) && !/\s/.test(v.t)) v.t = 'Clase ' + k; }
  if (!videos.length) return { estado: 'no_disponible', motivo: 'Este elemento no tiene vídeos que se puedan reproducir' };
  const lic = String(md.licenseurl || '');
  return { estado: 'ok', fuente: 'archive', id, titulo: limpio([].concat(md.title)[0]) || id, autor: limpio([].concat(md.creator || md.uploader || 'Internet Archive')[0]), licencia: lic, videos };
}

// ---------- Wikimedia Commons ----------
async function commons(titulo) {
  let r;
  const u = 'https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo|videoinfo&iiprop=url|size|mime|extmetadata&viprop=derivatives&titles=' + encodeURIComponent(titulo);
  try { r = await json(u); } catch (e) { return error(e, 'Wikimedia Commons'); }
  const p = Object.values((r.query && r.query.pages) || {})[0];
  const ii = p && p.imageinfo && p.imageinfo[0];
  if (!ii) return { estado: 'no_existe', motivo: 'Ese archivo no existe en Wikimedia Commons' };
  if (!/^video\//.test(ii.mime || '') && !/\.(webm|ogv|mp4)$/i.test(ii.url || '')) return mal('Ese archivo no es un vídeo');
  const em = ii.extmetadata || {};
  // versión ligera (480p-720p webm) en lugar del original, que puede pesar gigas
  const der = ((p.videoinfo && p.videoinfo[0] && p.videoinfo[0].derivatives) || []).filter(d => /^video\/webm/.test(d.type) && d.height <= 720).sort((a, b) => b.height - a.height)[0];
  const src = der ? der.src : ii.url;
  return { estado: 'ok', fuente: 'commons', id: titulo, titulo: limpio(em.ObjectName && em.ObjectName.value) || titulo.replace(/^File:/, '').replace(/\.[^.]+$/, '').replace(/_/g, ' '),
    autor: limpio(em.Artist && em.Artist.value) || 'Wikimedia Commons', licencia: limpio(em.LicenseShortName && em.LicenseShortName.value),
    videos: [{ t: titulo.replace(/^File:/, '').replace(/\.[^.]+$/, '').replace(/_/g, ' '), dur: segs(ii.duration), url: src }] };
}

// ---------- PeerTube ----------
function mejorArchivo(v) {
  const fs = [...(v.files || []), ...((v.streamingPlaylists || []).flatMap(p => p.files || []))].filter(f => f.fileUrl && httpsOk(f.fileUrl));
  if (!fs.length) return null;
  fs.sort((a, b) => Math.abs(((a.resolution && a.resolution.id) || 0) - 720) - Math.abs(((b.resolution && b.resolution.id) || 0) - 720));
  return fs[0].fileUrl;
}
async function peertube(host, tipo, id) {
  const base = 'https://' + host + '/api/v1/';
  try {
    if (tipo === 'lista') {
      const pl = await json(base + 'video-playlists/' + encodeURIComponent(id));
      const it = await json(base + 'video-playlists/' + encodeURIComponent(id) + '/videos?count=100');
      const videos = [];
      for (const e of (it.data || [])) {
        if (!e.video) continue;
        const v = await json(base + 'videos/' + e.video.uuid).catch(() => null);
        const url = v && mejorArchivo(v);
        if (url) videos.push({ t: limpio(v.name), dur: v.duration || 0, url });
      }
      if (!videos.length) return { estado: 'no_disponible', motivo: 'La lista no tiene vídeos que se puedan reproducir' };
      return { estado: 'ok', fuente: 'peertube', id, titulo: limpio(pl.displayName) || 'Lista de PeerTube', autor: limpio(pl.ownerAccount && pl.ownerAccount.displayName) || host, videos };
    }
    const v = await json(base + 'videos/' + encodeURIComponent(id));
    const url = mejorArchivo(v);
    if (!url) return { estado: 'no_disponible', motivo: 'Este vídeo no tiene un archivo compatible' };
    const caps = await json(base + 'videos/' + encodeURIComponent(id) + '/chapters').then(c => (c.chapters || []).map(x => ({ a: x.timecode, t: limpio(x.title) }))).catch(() => []);
    return { estado: 'ok', fuente: 'peertube', id, titulo: limpio(v.name), autor: limpio(v.account && v.account.displayName) || host, licencia: limpio(v.licence && v.licence.label), videos: [{ t: limpio(v.name), dur: v.duration || 0, url, caps }] };
  } catch (e) { return error(e, host); }
}

// ---------- Vimeo ----------
async function vimeo(url) {
  let r;
  try { r = await json('https://vimeo.com/api/oembed.json?url=' + encodeURIComponent(url)); } catch (e) { return error(e, 'Vimeo'); }
  if (!r || !r.video_id) return mal('No es un vídeo de Vimeo');
  return { estado: 'ok', fuente: 'vimeo', id: String(r.video_id), titulo: limpio(r.title), autor: limpio(r.author_name) || 'Vimeo', videos: [{ t: limpio(r.title), dur: r.duration || 0, vimeo: String(r.video_id), hash: (String(url).match(/vimeo\.com\/\d+\/([0-9a-f]{6,})/) || [])[1] || '' }] };
}

// ---------- entrada ----------
function reconocer(u) {
  let x; try { x = new URL(String(u).trim()); } catch (e) { return null; }
  if (x.protocol !== 'https:' && x.protocol !== 'http:') return null;
  const h = x.hostname.replace(/^www\./, ''), p = x.pathname;
  let m;
  if (h === 'archive.org' && (m = p.match(/^\/(?:details|embed)\/([^/?#]+)/))) return { f: 'archive', id: decodeURIComponent(m[1]) };
  if (h === 'commons.wikimedia.org' && (m = p.match(/^\/wiki\/(File:.+)$/))) return { f: 'commons', id: decodeURIComponent(m[1]) };
  if (/^(player\.)?vimeo\.com$/.test(h) && /\/\d+/.test(p)) return { f: 'vimeo', id: x.href };
  if ((m = p.match(/^\/w\/p\/([\w-]+)/)) || (m = p.match(/^\/videos\/watch\/playlist\/([\w-]+)/))) return { f: 'peertube', host: x.host, tipo: 'lista', id: m[1] };
  if ((m = p.match(/^\/w\/([\w-]{8,})$/)) || (m = p.match(/^\/videos\/(?:watch|embed)\/([\w-]{8,})/))) return { f: 'peertube', host: x.host, tipo: 'v', id: m[1] };
  if (/\.(mp4|m4v|webm|ogv)$/i.test(p) && x.protocol === 'https:') return { f: 'directo', id: x.href };
  return null;
}

async function info(u) {
  const r = reconocer(u);
  if (!r) return mal('No es un enlace compatible');
  const k = JSON.stringify(r);
  if (cache.has(k)) return cache.get(k);
  let res;
  if (r.f === 'archive') res = await archive(r.id);
  else if (r.f === 'commons') res = await commons(r.id);
  else if (r.f === 'vimeo') res = await vimeo(r.id);
  else if (r.f === 'peertube') { if (!httpsOk('https://' + r.host)) return mal('Instancia no válida'); res = await peertube(r.host, r.tipo, r.id); }
  else if (r.f === 'directo') { if (!httpsOk(r.id)) return mal('El enlace no es seguro (https)'); const n = decodeURIComponent(r.id.split('/').pop().replace(/\.[^.]+$/, '')).replace(/[_-]+/g, ' '); res = { estado: 'ok', fuente: 'directo', id: r.id, titulo: n, autor: new URL(r.id).hostname, videos: [{ t: n, dur: 0, url: r.id }] }; }
  if (res && res.estado === 'ok') { res.videos = res.videos.filter(v => !v.url || httpsOk(v.url)); cache.set(k, res); }
  return res;
}

module.exports = { info, reconocer };
