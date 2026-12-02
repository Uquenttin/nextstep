const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('ns', {
  datos: ipcRenderer.sendSync('datos:cargar'),
  guardar: d => ipcRenderer.invoke('datos:guardar', d),
  video: id => ipcRenderer.invoke('yt:info', id),
  lista: id => ipcRenderer.invoke('yt:lista', id),
  elegirMP4: () => ipcRenderer.invoke('mp4:elegir'),
  exportar: t => ipcRenderer.invoke('copia:exportar', t),
  importar: () => ipcRenderer.invoke('copia:importar'),
  externo: u => ipcRenderer.invoke('externo', u),
  version: () => ipcRenderer.invoke('version'),
  alActualizar: fn => ipcRenderer.on('actualizacion', (e, x) => fn(x)),
  reiniciar: () => ipcRenderer.invoke('actualizar:reiniciar')
});
