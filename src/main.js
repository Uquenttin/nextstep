// NextStep · proceso principal de Electron
const { app, BrowserWindow, ipcMain, dialog, shell, session } = require('electron');
const path = require('path');
const fs = require('fs');
const http = require('http');
const yt = require('./youtube');
const fuentes = require('./fuentes');
const cuenta = require('./cuenta');

const DATOS = () => path.join(app.getPath('userData'), 'nextstep-datos.json');
const RAIZ = path.join(__dirname, '..', 'app');
const TIPOS = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp4': 'video/mp4', '.webm': 'video/webm', '.m4v': 'video/mp4', '.mjs': 'text/javascript; charset=utf-8', '.wasm': 'application/wasm', '.zip': 'application/zip', '.txt': 'text/plain; charset=utf-8', '.ogg': 'audio/ogg' };
// Políticas de seguridad extra por archivo:
//  - Los trabajadores que ejecutan el código de las prácticas (JS, Python, SQL) pueden evaluar código y WebAssembly,
//    pero no tienen acceso a la interfaz, a tus datos ni a internet (solo a sus propios archivos).
//  - La vista previa de HTML/CSS se abre aislada (origen opaco) y sin red.
const CSP_TRABAJADOR = "default-src 'none'; script-src 'self' 'unsafe-eval' 'wasm-unsafe-eval'; connect-src 'self'";
const CSP_WEB = "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; font-src data:; media-src data: blob:";
function cabecerasExtra(rel) {
  if (/^\/(vendor\/|trabajador-)/.test(rel)) return { 'Content-Security-Policy': CSP_TRABAJADOR, 'Cross-Origin-Resource-Policy': 'same-origin' };
  if (rel === '/vista-web.html') return { 'Content-Security-Policy': CSP_WEB };
  return {};
}
let ventana = null, puerto = 0;
const permitidos = new Set(); // vídeos locales que el usuario eligió

// Si NextStep ya está abierto, esta copia (p. ej. la que abre el navegador al iniciar sesión) le pasa el enlace y se cierra al momento
if (!app.requestSingleInstanceLock()) app.exit(0);
// nextstep://auth devuelve el inicio de sesión de Google o GitHub a la app
if (process.defaultApp && process.argv[1]) app.setAsDefaultProtocolClient(cuenta.ESQUEMA, process.execPath, [path.resolve(process.argv[1])]);
else app.setAsDefaultProtocolClient(cuenta.ESQUEMA);
const enlaceAuth = argv => (argv || []).find(a => typeof a === 'string' && a.startsWith(cuenta.ESQUEMA + '://'));
app.on('second-instance', (e, argv) => {
  const u = enlaceAuth(argv); if (u) cuenta.volverDeNavegador(u);
  if (ventana) { if (ventana.isMinimized()) ventana.restore(); ventana.focus(); }
});
app.on('open-url', (e, u) => { e.preventDefault(); cuenta.volverDeNavegador(u); });

// Servidor local: la interfaz se sirve desde http://127.0.0.1 para que el reproductor de YouTube funcione
function servidor() {
  return new Promise(ok => {
    const s = http.createServer((req, res) => {
      // Solo se responde a la propia app (evita ataques de DNS rebinding desde webs)
      if (req.headers.host !== `127.0.0.1:${puerto}` || req.method !== 'GET') { res.writeHead(403); return res.end(); }
      const u = new URL(req.url, 'http://127.0.0.1');
      if (u.pathname === '/video') return servirVideo(u.searchParams.get('p'), req, res);
      if (u.pathname === '/remoto') return servirRemoto(u.searchParams.get('u'), req, res);
      let ruta = path.normalize(path.join(RAIZ, decodeURIComponent(u.pathname === '/' ? '/index.html' : u.pathname)));
      if (!ruta.startsWith(RAIZ + path.sep)) { res.writeHead(403); return res.end(); }
      fs.readFile(ruta, (e, b) => {
        if (e) { res.writeHead(404); return res.end(); }
        res.writeHead(200, { 'Content-Type': TIPOS[path.extname(ruta)] || 'application/octet-stream', 'Cache-Control': /\/vendor\//.test(u.pathname) ? 'max-age=31536000, immutable' : 'no-store', 'X-Content-Type-Options': 'nosniff', ...cabecerasExtra(u.pathname) });
        res.end(b);
      });
    });
    s.listen(0, '127.0.0.1', () => { puerto = s.address().port; ok(); });
  });
}

// Vídeos de Internet Archive, Wikimedia o PeerTube pasados por la app para poder analizarlos
// (sus servidores no permiten leer los fotogramas desde otra web). Solo enlaces que ha devuelto
// fuentes.info(), nunca direcciones arbitrarias.
const remotos = new Set();
async function servirRemoto(url, req, res) {
  if (!url || !remotos.has(url)) { res.writeHead(404); return res.end(); }
  try {
    const h = {}; if (req.headers.range) h.Range = req.headers.range;
    const r = await fetch(url, { headers: h, redirect: 'follow' });
    const tipo = r.headers.get('content-type') || '';
    if (!r.ok || !/^(video\/|application\/octet-stream)/.test(tipo)) { res.writeHead(502); return res.end(); }
    const cab = { 'Content-Type': tipo, 'Accept-Ranges': 'bytes', 'Cache-Control': 'no-store' };
    for (const k of ['content-length', 'content-range']) { const v = r.headers.get(k); if (v) cab[k] = v; }
    res.writeHead(r.status, cab);
    const { Readable } = require('stream');
    const s = Readable.fromWeb(r.body); s.pipe(res); res.on('close', () => s.destroy());
  } catch (e) { if (!res.headersSent) res.writeHead(502); res.end(); }
}

// Vídeos MP4 del ordenador, con soporte de rangos para poder saltar dentro del vídeo
function servirVideo(p, req, res) {
  if (!p || !permitidos.has(p) || !fs.existsSync(p)) { res.writeHead(404); return res.end(); }
  const tam = fs.statSync(p).size, tipo = TIPOS[path.extname(p).toLowerCase()] || 'video/mp4';
  const r = /bytes=(\d*)-(\d*)/.exec(req.headers.range || '');
  if (r) {
    const a = r[1] ? +r[1] : 0, b = r[2] ? +r[2] : Math.min(a + 4e6, tam - 1);
    res.writeHead(206, { 'Content-Range': `bytes ${a}-${b}/${tam}`, 'Accept-Ranges': 'bytes', 'Content-Length': b - a + 1, 'Content-Type': tipo });
    fs.createReadStream(p, { start: a, end: b }).pipe(res);
  } else {
    res.writeHead(200, { 'Content-Length': tam, 'Content-Type': tipo, 'Accept-Ranges': 'bytes' });
    fs.createReadStream(p).pipe(res);
  }
}

function leerDatos() { try { return JSON.parse(fs.readFileSync(DATOS(), 'utf8')); } catch (e) { return {}; } }
function escribirDatos(d) {
  const tmp = DATOS() + '.tmp', txt = JSON.stringify(d);
  try { fs.writeFileSync(tmp, txt); fs.renameSync(tmp, DATOS()); }
  catch (e) { fs.writeFileSync(DATOS(), txt); try { fs.rmSync(tmp, { force: true }); } catch (x) {} } // Windows a veces bloquea el renombrado
}

async function crearVentana() {
  await servidor();
  // Los vídeos MP4 guardados en los cursos vuelven a estar permitidos al abrir la app
  const d = leerDatos();
  try { JSON.parse(d.mios || '[]').forEach(c => c.fases.forEach(f => f.lec.forEach(l => l.archivo && permitidos.add(l.archivo)))); } catch (e) {}

  ventana = new BrowserWindow({
    width: 1280, height: 820, minWidth: 900, minHeight: 600,
    backgroundColor: '#111214', title: 'NextStep', autoHideMenuBar: true, show: false,
    icon: path.join(__dirname, '..', 'build', 'icon.png'),
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, sandbox: true, nodeIntegration: false, webSecurity: true, spellcheck: false, autoplayPolicy: 'no-user-gesture-required', backgroundThrottling: false }
  });
  ventana.once('ready-to-show', () => ventana.show());
  ventana.webContents.setWindowOpenHandler(({ url }) => { if (/^https:\/\//.test(url)) shell.openExternal(url); return { action: 'deny' }; });
  ventana.webContents.on('will-attach-webview', e => e.preventDefault());
  ventana.webContents.on('will-navigate', (e, url) => { if (!url.startsWith(`http://127.0.0.1:${puerto}`)) { e.preventDefault(); shell.openExternal(url); } });
  ventana.loadURL(`http://127.0.0.1:${puerto}/`);
  const u = enlaceAuth(process.argv); if (u) cuenta.volverDeNavegador(u);
}

// ---------- IPC ----------
// Solo la interfaz de NextStep puede llamar al proceso principal (nunca un vídeo o un iframe)
const deLaApp = e => { try { return !!e.senderFrame && e.senderFrame === ventana.webContents.mainFrame && new URL(e.senderFrame.url).origin === `http://127.0.0.1:${puerto}`; } catch (x) { return false; } };
const manejar = (canal, fn) => ipcMain.handle(canal, (e, ...a) => { if (!deLaApp(e)) throw new Error('No permitido'); return fn(e, ...a); });
// Las acciones de cuenta devuelven {ok, datos} o {ok:false, error} con un mensaje en español
const seguro = fn => async (e, ...a) => { try { return { ok: true, datos: await fn(...a) }; } catch (x) { return { ok: false, error: x instanceof cuenta.ErrorCuenta ? x.message : 'Algo ha fallado. Inténtalo de nuevo.' }; } };
ipcMain.on('datos:cargar', e => { e.returnValue = deLaApp(e) ? leerDatos() : {}; });
const datosValidos = d => d && typeof d === 'object' && !Array.isArray(d);
manejar('datos:guardar', (e, d) => { if (!datosValidos(d)) return false; try { escribirDatos(d); return true; } catch (x) { return false; } });
// Guardado inmediato al cerrar la ventana, para no perder el último cambio
ipcMain.on('datos:guardarYa', (e, d) => { let ok = false; if (deLaApp(e) && datosValidos(d)) { try { escribirDatos(d); ok = true; } catch (x) {} } e.returnValue = ok; });
manejar('yt:info', (e, id) => yt.video(String(id)));
manejar('yt:lista', (e, id) => yt.lista(String(id)));
manejar('fuente:info', async (e, url) => { const r = await fuentes.info(String(url || '').slice(0, 2000)); if (r && r.estado === 'ok') r.videos.forEach(v => v.url && remotos.add(v.url)); return r; });
manejar('fuente:permitir', (e, urls) => { (Array.isArray(urls) ? urls : []).slice(0, 5000).forEach(u => { if (typeof u === 'string' && /^https:\/\/(archive\.org|upload\.wikimedia\.org)\//.test(u)) remotos.add(u); }); });
manejar('yt:escenas', (e, id) => /^[\w-]{11}$/.test(String(id)) ? yt.escenas(String(id)) : null);
manejar('externo', (e, url) => { if (/^https:\/\//.test(url)) shell.openExternal(url); });
manejar('version', () => app.getVersion());
manejar('cuenta:estado', () => cuenta.estado());
manejar('cuenta:entrar', seguro(p => cuenta.entrarCon(p)));
manejar('cuenta:codigo', seguro(c => cuenta.enviarCodigo(c)));
manejar('cuenta:verificar', seguro((c, k) => cuenta.verificarCodigo(c, k)));
manejar('cuenta:salir', seguro(() => cuenta.salir()));
manejar('cuenta:nombre', seguro(n => cuenta.cambiarNombre(n)));
manejar('cuenta:usuario', seguro(u => cuenta.cambiarUsuario(u)));
manejar('comunidad:listar', seguro(() => cuenta.listar()));
manejar('comunidad:publicar', seguro(c => cuenta.publicar(c)));
manejar('comunidad:valorar', seguro((id, n) => cuenta.valorar(id, n)));
manejar('comunidad:miValoracion', seguro(id => cuenta.miValoracion(id)));
manejar('comunidad:borrar', seguro(id => cuenta.borrar(id)));
manejar('mp4:elegir', async () => {
  const r = await dialog.showOpenDialog(ventana, { title: 'Elige vídeos', properties: ['openFile', 'multiSelections'], filters: [{ name: 'Vídeos', extensions: ['mp4', 'm4v', 'webm'] }] });
  if (r.canceled) return [];
  return r.filePaths.map(p => { permitidos.add(p); return { ruta: p, nombre: path.basename(p).replace(/\.[^.]+$/, '') }; });
});
manejar('copia:exportar', async (e, texto) => {
  if (typeof texto !== 'string') return false;
  const r = await dialog.showSaveDialog(ventana, { title: 'Guardar copia de seguridad', defaultPath: `NextStep-copia-${new Date().toISOString().slice(0, 10)}.json`, filters: [{ name: 'Copia de NextStep', extensions: ['json'] }] });
  if (r.canceled) return false;
  fs.writeFileSync(r.filePath, texto); return true;
});
manejar('copia:importar', async () => {
  const r = await dialog.showOpenDialog(ventana, { title: 'Abrir copia de seguridad', properties: ['openFile'], filters: [{ name: 'Copia de NextStep', extensions: ['json'] }] });
  if (r.canceled) return null;
  if (fs.statSync(r.filePaths[0]).size > 50e6) return null;
  return fs.readFileSync(r.filePaths[0], 'utf8');
});

// YouTube necesita un Referer válido para reproducir vídeos insertados
app.whenReady().then(() => {
  // Ningún permiso del navegador (cámara, micrófono, ubicación, notificaciones…) salvo la pantalla completa
  // Solo pantalla completa y, para la práctica de pronunciación, el micrófono (nunca la cámara) y solo para la propia app.
  // Las grabaciones se quedan en memoria y se borran al cambiar de tarjeta: no se guardan ni se envían.
  const deLaAppUrl = u => { try { return new URL(u).host === `127.0.0.1:${puerto}`; } catch (e) { return false; } };
  session.defaultSession.setPermissionRequestHandler((wc, permiso, cb, det) => {
    if (permiso === 'fullscreen') return cb(true);
    if (permiso === 'media') return cb(deLaAppUrl(det.requestingUrl) && Array.isArray(det.mediaTypes) && det.mediaTypes.length > 0 && det.mediaTypes.every(t => t === 'audio'));
    cb(false);
  });
  session.defaultSession.setPermissionCheckHandler((wc, permiso, origen, det) => permiso === 'fullscreen' || (permiso === 'media' && deLaAppUrl(origen) && (!det || !det.mediaType || det.mediaType === 'audio')));
  cuenta.iniciar(est => { if (ventana && !ventana.isDestroyed()) ventana.webContents.send('cuenta', est); });
  session.defaultSession.webRequest.onBeforeSendHeaders({ urls: ['https://www.youtube.com/*', 'https://www.youtube-nocookie.com/*'] }, (d, cb) => {
    d.requestHeaders['Referer'] = `http://127.0.0.1:${puerto}/`;
    cb({ requestHeaders: d.requestHeaders });
  });
  crearVentana();
  // Actualizaciones automáticas desde GitHub Releases (solo en la app instalada)
  iniciarActualizador();
});
let actu = null, estadoActu = { fase: 'nada' };
function avisarActu(x) { estadoActu = { ...estadoActu, ...x }; if (ventana && !ventana.isDestroyed()) ventana.webContents.send('actualizacion', estadoActu); }
function iniciarActualizador() {
  if (!app.isPackaged) { estadoActu = { fase: 'dev' }; return; }
  try {
    actu = require('electron-updater').autoUpdater;
    actu.autoDownload = true;
    actu.autoInstallOnAppQuit = true;
    actu.on('checking-for-update', () => avisarActu({ fase: 'buscando' }));
    actu.on('update-available', i => avisarActu({ fase: 'descargando', version: i.version, pct: 0 }));
    actu.on('update-not-available', () => avisarActu({ fase: 'al-dia', revisado: Date.now() }));
    actu.on('download-progress', p => avisarActu({ fase: 'descargando', pct: Math.round(p.percent) }));
    actu.on('update-downloaded', i => avisarActu({ fase: 'lista', version: i.version, pct: 100 }));
    actu.on('error', () => avisarActu({ fase: 'error' }));
    const buscar = () => actu.checkForUpdates().catch(() => avisarActu({ fase: 'error' }));
    setTimeout(buscar, 4000);
    setInterval(buscar, 3 * 60 * 60 * 1000);
  } catch (e) { estadoActu = { fase: 'error' }; }
}
manejar('actualizar:estado', () => ({ ...estadoActu, actual: app.getVersion() }));
manejar('actualizar:buscar', () => { if (actu) actu.checkForUpdates().catch(() => avisarActu({ fase: 'error' })); return estadoActu; });
manejar('actualizar:reiniciar', () => { if (actu && estadoActu.fase === 'lista') setImmediate(() => actu.quitAndInstall(true, true)); });
app.on('window-all-closed', () => app.quit());
