// NextStep · proceso principal de Electron
const { app, BrowserWindow, ipcMain, dialog, shell, session } = require('electron');
const path = require('path');
const fs = require('fs');
const http = require('http');
const yt = require('./youtube');

const DATOS = () => path.join(app.getPath('userData'), 'nextstep-datos.json');
const RAIZ = path.join(__dirname, '..', 'app');
const TIPOS = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp4': 'video/mp4', '.webm': 'video/webm', '.m4v': 'video/mp4' };
let ventana = null, puerto = 0;
const permitidos = new Set(); // vídeos locales que el usuario eligió

if (!app.requestSingleInstanceLock()) app.quit();
app.on('second-instance', () => { if (ventana) { if (ventana.isMinimized()) ventana.restore(); ventana.focus(); } });

// Servidor local: la interfaz se sirve desde http://127.0.0.1 para que el reproductor de YouTube funcione
function servidor() {
  return new Promise(ok => {
    const s = http.createServer((req, res) => {
      const u = new URL(req.url, 'http://127.0.0.1');
      if (u.pathname === '/video') return servirVideo(u.searchParams.get('p'), req, res);
      let ruta = path.normalize(path.join(RAIZ, decodeURIComponent(u.pathname === '/' ? '/index.html' : u.pathname)));
      if (!ruta.startsWith(RAIZ)) { res.writeHead(403); return res.end(); }
      fs.readFile(ruta, (e, b) => {
        if (e) { res.writeHead(404); return res.end(); }
        res.writeHead(200, { 'Content-Type': TIPOS[path.extname(ruta)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
        res.end(b);
      });
    });
    s.listen(0, '127.0.0.1', () => { puerto = s.address().port; ok(); });
  });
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
  const tmp = DATOS() + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(d));
  fs.renameSync(tmp, DATOS());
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
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, sandbox: false }
  });
  ventana.once('ready-to-show', () => ventana.show());
  ventana.webContents.setWindowOpenHandler(({ url }) => { if (/^https?:/.test(url)) shell.openExternal(url); return { action: 'deny' }; });
  ventana.webContents.on('will-navigate', (e, url) => { if (!url.startsWith(`http://127.0.0.1:${puerto}`)) { e.preventDefault(); shell.openExternal(url); } });
  ventana.loadURL(`http://127.0.0.1:${puerto}/`);
}

// ---------- IPC ----------
ipcMain.on('datos:cargar', e => { e.returnValue = leerDatos(); });
ipcMain.handle('datos:guardar', (e, d) => { escribirDatos(d); return true; });
ipcMain.handle('yt:info', (e, id) => yt.video(id));
ipcMain.handle('yt:lista', (e, id) => yt.lista(id));
ipcMain.handle('externo', (e, url) => { if (/^https:\/\//.test(url)) shell.openExternal(url); });
ipcMain.handle('version', () => app.getVersion());
ipcMain.handle('mp4:elegir', async () => {
  const r = await dialog.showOpenDialog(ventana, { title: 'Elige vídeos', properties: ['openFile', 'multiSelections'], filters: [{ name: 'Vídeos', extensions: ['mp4', 'm4v', 'webm'] }] });
  if (r.canceled) return [];
  return r.filePaths.map(p => { permitidos.add(p); return { ruta: p, nombre: path.basename(p).replace(/\.[^.]+$/, '') }; });
});
ipcMain.handle('copia:exportar', async (e, texto) => {
  const r = await dialog.showSaveDialog(ventana, { title: 'Guardar copia de seguridad', defaultPath: `NextStep-copia-${new Date().toISOString().slice(0, 10)}.json`, filters: [{ name: 'Copia de NextStep', extensions: ['json'] }] });
  if (r.canceled) return false;
  fs.writeFileSync(r.filePath, texto); return true;
});
ipcMain.handle('copia:importar', async () => {
  const r = await dialog.showOpenDialog(ventana, { title: 'Abrir copia de seguridad', properties: ['openFile'], filters: [{ name: 'Copia de NextStep', extensions: ['json'] }] });
  if (r.canceled) return null;
  return fs.readFileSync(r.filePaths[0], 'utf8');
});

// YouTube necesita un Referer válido para reproducir vídeos insertados
app.whenReady().then(() => {
  session.defaultSession.webRequest.onBeforeSendHeaders({ urls: ['https://www.youtube.com/*', 'https://www.youtube-nocookie.com/*'] }, (d, cb) => {
    d.requestHeaders['Referer'] = `http://127.0.0.1:${puerto}/`;
    cb({ requestHeaders: d.requestHeaders });
  });
  crearVentana();
  // Actualizaciones automáticas desde GitHub Releases (solo en la app instalada)
  if (app.isPackaged) {
    try {
      const { autoUpdater } = require('electron-updater');
      autoUpdater.autoDownload = true;
      autoUpdater.on('update-downloaded', () => { if (ventana) ventana.webContents.send('actualizacion', 'lista'); });
      autoUpdater.checkForUpdates().catch(() => {});
    } catch (e) {}
  }
});
ipcMain.handle('actualizar:reiniciar', () => { try { require('electron-updater').autoUpdater.quitAndInstall(); } catch (e) {} });
app.on('window-all-closed', () => app.quit());
