// NextStep · cuentas (Supabase) en el proceso principal
// Seguridad:
//  - Los tokens nunca llegan a la interfaz: solo viven aquí y se guardan cifrados con el sistema (DPAPI en Windows).
//  - Google y GitHub usan OAuth con PKCE en el navegador del sistema (la app nunca ve tu contraseña).
//  - El correo usa un código de un solo uso de 6 cifras (no hay contraseñas que robar).
//  - Todo lo que se publica se limpia y se valida aquí y otra vez en la base de datos (RLS y restricciones).
const { safeStorage, shell, app } = require('electron');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const ESQUEMA = 'nextstep';
const REDIRECCION = ESQUEMA + '://auth';
const NIVELES = ['Principiante', 'Intermedio', 'Avanzado', 'Experto'];

let CFG = null;
function config() {
  if (CFG) return CFG;
  try {
    const c = JSON.parse(fs.readFileSync(path.join(__dirname, 'supabase.json'), 'utf8'));
    if (/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(c.url || '') && /^[\w-]+\.[\w-]+\.[\w-]+$|^sb_publishable_[\w-]+$/.test(c.clave || '')) CFG = c;
  } catch (e) {}
  return CFG;
}
const activo = () => !!config();

// ---------- disponibilidad del servicio ----------
// Si Supabase no responde (cuota agotada, proyecto en pausa, caída o sin internet) las cuentas se
// desactivan solas: la app oculta el inicio de sesión y todo sigue funcionando solo en este ordenador.
// Se vuelve a comprobar cada pocos minutos y las cuentas reaparecen cuando el servicio vuelve.
let servicio = null, tServicio = null;
function marcarServicio(ok) {
  const antes = servicio; servicio = ok;
  clearTimeout(tServicio); tServicio = setTimeout(comprobarServicio, ok ? 60 * 60000 : 5 * 60000);
  if (antes !== ok) avisar(estado());
}
async function comprobarServicio() {
  const c = config(); if (!c) return;
  try {
    const r = await fetch(c.url + '/auth/v1/health', { headers: { apikey: c.clave }, signal: AbortSignal.timeout(8000), redirect: 'error' });
    marcarServicio(r.ok);
    if (r.ok && !prov) cargarProveedores();
  } catch (e) { marcarServicio(false); }
}
const disponible = () => activo() && servicio !== false;

const b64url = b => b.toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const archivo = () => path.join(app.getPath('userData'), 'sesion.bin');
let sesion = null, pendiente = null, avisar = () => {}, prov = null;
const limites = { codigo: 0, intentos: 0, correo: '' };

class ErrorCuenta extends Error {}
const falla = m => { throw new ErrorCuenta(m); };

async function pedir(ruta, { metodo = 'GET', cuerpo, token, cabeceras = {} } = {}) {
  const c = config(); if (!c) falla('Las cuentas aún no están activadas en esta versión.');
  if (servicio === false && !ruta.startsWith('/auth/v1/settings')) falla('Las cuentas no están disponibles ahora mismo. Todo lo demás funciona con normalidad.');
  let r;
  try {
    r = await fetch(c.url + ruta, {
      method: metodo, signal: AbortSignal.timeout(15000), redirect: 'error',
      headers: { apikey: c.clave, Authorization: 'Bearer ' + (token || c.clave), 'Content-Type': 'application/json', ...cabeceras },
      body: cuerpo === undefined ? undefined : JSON.stringify(cuerpo)
    });
  } catch (e) { marcarServicio(false); falla('Las cuentas no están disponibles ahora mismo. Todo lo demás funciona con normalidad.'); }
  // 402: cuota agotada · 5xx/540: proyecto en pausa o caído
  if (r.status === 402 || r.status >= 500) { marcarServicio(false); falla('Las cuentas no están disponibles ahora mismo. Todo lo demás funciona con normalidad.'); }
  if (servicio !== true) marcarServicio(true);
  const texto = await r.text(); let datos = null; try { datos = texto ? JSON.parse(texto) : null; } catch (e) {}
  if (!r.ok) {
    const m = (datos && (datos.msg || datos.message || datos.error_description)) || '';
    if (r.status === 429) falla('Demasiados intentos. Espera unos minutos.');
    if (/expired|invalid.*(otp|token)|otp/i.test(m)) falla('El código no es correcto o ha caducado.');
    if (/máximo|al día|propio|nombre de usuario/.test(m)) falla(m);
    if (r.status === 409 || (datos && datos.code === '23505')) falla('Ese nombre de usuario ya está cogido. Prueba con otro.');
    if (datos && datos.code === '23514') falla('El nombre de usuario solo puede tener de 3 a 20 letras minúsculas, números, puntos o guiones bajos.');
    if (r.status === 401 || r.status === 403) falla('Tu sesión ha caducado. Vuelve a entrar.');
    falla('El servidor no ha podido completar la acción.');
  }
  return datos;
}

// ---------- sesión cifrada ----------
function guardarSesion() {
  try {
    if (!sesion) { if (fs.existsSync(archivo())) fs.rmSync(archivo()); return; }
    if (!safeStorage.isEncryptionAvailable()) return; // sin cifrado del sistema no se guarda en disco
    // En disco solo lo imprescindible para seguir dentro: los tokens y el id. Ni correo ni nombre.
    const u = sesion.user || {}, min = { access_token: sesion.access_token, refresh_token: sesion.refresh_token, expira: sesion.expira, user: { id: u.id, app_metadata: { provider: (u.app_metadata && u.app_metadata.provider) || 'email' } } };
    fs.writeFileSync(archivo(), safeStorage.encryptString(JSON.stringify(min)), { mode: 0o600 });
  } catch (e) {}
}
function cargarSesion() {
  try { if (safeStorage.isEncryptionAvailable() && fs.existsSync(archivo())) sesion = JSON.parse(safeStorage.decryptString(fs.readFileSync(archivo()))); }
  catch (e) { sesion = null; }
}
function ponerSesion(d) {
  if (!d || !d.access_token || !d.refresh_token || !d.user) falla('Respuesta de inicio de sesión no válida.');
  sesion = { access_token: d.access_token, refresh_token: d.refresh_token, expira: Date.now() + (d.expires_in || 3600) * 1000, user: d.user };
  guardarSesion(); avisar(estado());
  cargarPerfil();
}
async function token() {
  if (!sesion) falla('Entra en tu cuenta para hacer esto.');
  if (Date.now() > sesion.expira - 60000) {
    try { ponerSesion(await pedir('/auth/v1/token?grant_type=refresh_token', { metodo: 'POST', cuerpo: { refresh_token: sesion.refresh_token } })); }
    catch (e) { sesion = null; guardarSesion(); avisar(estado()); throw e; }
  }
  return sesion.access_token;
}
function estado() {
  if (!activo()) return { activo: false };
  if (servicio === false) return { activo: false, caido: true };
  if (!sesion) return { activo: true, prov: prov || {}, dentro: false };
  const u = sesion.user, m = u.user_metadata || {};
  return { activo: true, prov: prov || {}, dentro: true, correo: u.email || '', proveedor: (u.app_metadata && u.app_metadata.provider) || 'email', nombre: (m.full_name || m.user_name || '').slice(0, 40), usuario: sesion.usuario || '', perfilListo: !!sesion.perfilListo };
}

// ---------- Google y GitHub (OAuth + PKCE) ----------
function entrarCon(prov) {
  if (!['google', 'github'].includes(prov)) falla('Proveedor no válido.');
  const c = config(); if (!c) falla('Las cuentas aún no están activadas en esta versión.');
  const verificador = b64url(crypto.randomBytes(48)), estadoAl = b64url(crypto.randomBytes(24));
  pendiente = { verificador, estado: estadoAl, caduca: Date.now() + 10 * 60000 };
  const reto = b64url(crypto.createHash('sha256').update(verificador).digest());
  const u = new URL(c.url + '/auth/v1/authorize');
  u.searchParams.set('provider', prov);
  u.searchParams.set('redirect_to', REDIRECCION + '?s=' + estadoAl);
  u.searchParams.set('code_challenge', reto);
  u.searchParams.set('code_challenge_method', 's256');
  shell.openExternal(u.toString());
  return true;
}
// El navegador vuelve a la app con nextstep://auth?s=...&code=...
async function volverDeNavegador(url) {
  let u; try { u = new URL(url); } catch (e) { return; }
  if (u.protocol !== ESQUEMA + ':' || u.hostname !== 'auth') return;
  const p = pendiente; pendiente = null;
  const s = u.searchParams.get('s') || '', code = u.searchParams.get('code') || '';
  if (!p || Date.now() > p.caduca || s.length !== p.estado.length || !crypto.timingSafeEqual(Buffer.from(s), Buffer.from(p.estado))) return avisar({ ...estado(), error: 'El inicio de sesión ha caducado. Inténtalo otra vez.' });
  if (!/^[\w-]{8,200}$/.test(code)) return avisar({ ...estado(), error: u.searchParams.get('error_description') ? 'Se canceló el inicio de sesión.' : 'Respuesta no válida.' });
  try { ponerSesion(await pedir('/auth/v1/token?grant_type=pkce', { metodo: 'POST', cuerpo: { auth_code: code, code_verifier: p.verificador } })); }
  catch (e) { avisar({ ...estado(), error: e.message }); }
}

// ---------- correo con código de un solo uso ----------
const correoValido = c => typeof c === 'string' && c.length <= 254 && /^[^\s@<>()]+@[^\s@<>()]+\.[a-z]{2,}$/i.test(c);
async function enviarCodigo(correo) {
  correo = String(correo || '').trim().toLowerCase();
  if (!correoValido(correo)) falla('Escribe un correo válido.');
  const espera = Math.ceil((limites.codigo + 60000 - Date.now()) / 1000);
  if (espera > 0) falla(`Espera ${espera} s antes de pedir otro código.`);
  limites.codigo = Date.now(); limites.intentos = 0; limites.correo = correo;
  await pedir('/auth/v1/otp', { metodo: 'POST', cuerpo: { email: correo, create_user: true } });
  return true;
}
async function verificarCodigo(correo, codigo) {
  correo = String(correo || '').trim().toLowerCase(); codigo = String(codigo || '').replace(/\s/g, '');
  if (correo !== limites.correo) falla('Pide primero un código para este correo.');
  if (!/^\d{6,10}$/.test(codigo)) falla('El código tiene 6 cifras.');
  if (++limites.intentos > 5) falla('Demasiados intentos. Pide un código nuevo.');
  ponerSesion(await pedir('/auth/v1/verify', { metodo: 'POST', cuerpo: { type: 'email', email: correo, token: codigo } }));
  limites.correo = ''; return estado();
}
async function salir() {
  const t = sesion && sesion.access_token; sesion = null; guardarSesion(); avisar(estado());
  if (t) { try { await pedir('/auth/v1/logout?scope=local', { metodo: 'POST', token: t }); } catch (e) {} }
  return estado();
}

// ---------- comunidad ----------
const texto = (s, min, max) => { s = String(s ?? '').replace(/[\u0000-\u001f<>]/g, ' ').replace(/\s+/g, ' ').trim(); if (s.length < min || s.length > max) return null; return s; };
const uuid = s => /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(String(s)) ? String(s) : falla('Curso no válido.');
function limpiarCurso(c) {
  if (!c || typeof c !== 'object') falla('Curso no válido.');
  const titulo = texto(c.t, 3, 120) || falla('El título debe tener entre 3 y 120 caracteres.');
  const descripcion = texto(c.desc, 20, 1000) || falla('La descripción debe tener entre 20 y 1000 caracteres.');
  const categoria = texto(c.cat, 2, 40) || falla('Elige una categoría.');
  const nivel = NIVELES.includes(c.nivel) ? c.nivel : falla('Elige un nivel.');
  const lang = c.lang === 'en' ? 'en' : 'es';
  const temas = (Array.isArray(c.temas) ? c.temas : []).map(t => texto(t, 1, 60)).filter(Boolean).slice(0, 8);
  if (!Array.isArray(c.fases) || !c.fases.length || c.fases.length > 30) falla('El curso necesita entre 1 y 30 fases.');
  let n = 0;
  const fases = c.fases.map(f => ({
    t: texto(f.t, 1, 120) || 'Fase',
    lec: (f.lec || []).map(l => {
      const vid = l.vid || c.vid;
      if (l.archivo || !/^[\w-]{11}$/.test(vid || '')) falla('Solo se pueden publicar cursos de YouTube: quita las lecciones con vídeos MP4 del ordenador.');
      const a = Math.max(0, Math.floor(+l.a || 0)), b = Math.floor(+(l.b ?? a + (l.dur || 1) * 60));
      if (!(b > a && b <= 86400)) falla('Una lección tiene tiempos no válidos.');
      n++; return { t: texto(l.t, 1, 120) || 'Lección', vid, a, b };
    })
  })).filter(f => f.lec.length);
  if (!n || n > 600) falla('El curso necesita entre 1 y 600 lecciones.');
  return { titulo, descripcion, categoria, nivel, lang, temas, fases };
}
async function publicar(c) {
  const fila = limpiarCurso(c);
  const r = await pedir('/rest/v1/cursos?select=id', { metodo: 'POST', cuerpo: fila, token: await token(), cabeceras: { Prefer: 'return=representation' } });
  return r && r[0] && r[0].id;
}
async function listar() {
  const r = await pedir('/rest/v1/catalogo_comunidad?select=id,titulo,descripcion,categoria,nivel,lang,temas,fases,creado,publicado_por,media,votos,mio&order=creado.desc&limit=500', { token: sesion ? await token().catch(() => null) : null });
  return Array.isArray(r) ? r : [];
}
async function valorar(id, estrellas) {
  uuid(id); estrellas = Math.round(+estrellas); if (!(estrellas >= 1 && estrellas <= 5)) falla('Valoración no válida.');
  const t = await token();
  const r = await pedir('/rest/v1/valoraciones?curso=eq.' + id + '&select=curso', { metodo: 'PATCH', cuerpo: { estrellas }, token: t, cabeceras: { Prefer: 'return=representation' } });
  if (!r || !r.length) await pedir('/rest/v1/valoraciones', { metodo: 'POST', cuerpo: { curso: id, estrellas }, token: t });
  return true;
}
async function miValoracion(id) {
  uuid(id); if (!sesion) return 0;
  const r = await pedir('/rest/v1/valoraciones?curso=eq.' + id + '&usuario=eq.' + sesion.user.id + '&select=estrellas', { token: await token() });
  return (r && r[0] && r[0].estrellas) || 0;
}
async function borrar(id) { uuid(id); await pedir('/rest/v1/cursos?id=eq.' + id, { metodo: 'DELETE', token: await token() }); return true; }
async function cambiarNombre(nombre) {
  nombre = texto(nombre, 1, 40) || falla('El nombre debe tener entre 1 y 40 caracteres.');
  await pedir('/rest/v1/perfiles?id=eq.' + sesion.user.id, { metodo: 'PATCH', cuerpo: { nombre }, token: await token() }); return true;
}

// Qué formas de entrar están activadas en Supabase (para no enseñar botones que no funcionan)
async function cargarProveedores() {
  try { const s = await pedir('/auth/v1/settings'); const e = (s && s.external) || {}; prov = { google: !!e.google, github: !!e.github, email: !!e.email }; avisar(estado()); } catch (e) {}
}
// Nombre de usuario público (el que ven los demás al publicar)
async function cargarPerfil() {
  if (!sesion) return;
  try { const r = await pedir('/rest/v1/perfiles?id=eq.' + sesion.user.id + '&select=usuario', { token: await token() }); sesion.usuario = (r && r[0] && r[0].usuario) || ''; sesion.perfilListo = true; guardarSesion(); avisar(estado()); } catch (e) {}
}
async function cambiarUsuario(u) {
  if (!sesion) falla('Entra en tu cuenta para hacer esto.');
  u = String(u || '').trim().toLowerCase().replace(/^@/, '');
  if (!/^[a-z0-9_.]{3,20}$/.test(u)) falla('El nombre de usuario debe tener de 3 a 20 caracteres: letras minúsculas, números, puntos o guiones bajos.');
  await pedir('/rest/v1/perfiles?id=eq.' + sesion.user.id, { metodo: 'PATCH', cuerpo: { usuario: u }, token: await token() });
  sesion.usuario = u; sesion.perfilListo = true; guardarSesion(); avisar(estado()); return estado();
}
// Al arrancar con sesión guardada se piden el correo y el nombre al servidor (no se guardan en disco)
async function cargarUsuario() {
  if (!sesion) return;
  try { const u = await pedir('/auth/v1/user', { token: await token() }); if (u && u.id === sesion.user.id) { sesion.user = u; avisar(estado()); } } catch (e) {}
}
async function iniciar(fnAvisar) {
  avisar = fnAvisar; if (!activo()) return;
  cargarSesion(); await comprobarServicio();
  if (servicio) { cargarProveedores(); if (sesion) { cargarUsuario(); cargarPerfil(); } }
}

module.exports = { iniciar, comprobarServicio, estado, cambiarUsuario, entrarCon, volverDeNavegador, enviarCodigo, verificarCodigo, salir, publicar, listar, valorar, miValoracion, borrar, cambiarNombre, limpiarCurso, ErrorCuenta, ESQUEMA, _test: { config: c => { CFG = c; }, ponerSesion, get sesion() { return sesion; }, set pendiente(p) { pendiente = p; }, limites } };
