const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('ns', {
  datos: ipcRenderer.sendSync('datos:cargar'),
  guardar: d => ipcRenderer.invoke('datos:guardar', d),
  guardarYa: d => ipcRenderer.sendSync('datos:guardarYa', d),
  video: id => ipcRenderer.invoke('yt:info', id),
  lista: id => ipcRenderer.invoke('yt:lista', id),
  escenas: id => ipcRenderer.invoke('yt:escenas', id),
  fuente: url => ipcRenderer.invoke('fuente:info', url),
  permitirRemotos: urls => ipcRenderer.invoke('fuente:permitir', urls),
  elegirMP4: () => ipcRenderer.invoke('mp4:elegir'),
  exportar: t => ipcRenderer.invoke('copia:exportar', t),
  importar: () => ipcRenderer.invoke('copia:importar'),
  externo: u => ipcRenderer.invoke('externo', u),
  version: () => ipcRenderer.invoke('version'),
  alActualizar: fn => ipcRenderer.on('actualizacion', (e, x) => fn(x)),
  reiniciar: () => ipcRenderer.invoke('actualizar:reiniciar'),
  estadoActu: () => ipcRenderer.invoke('actualizar:estado'),
  buscarActu: () => ipcRenderer.invoke('actualizar:buscar'),
  cuenta: {
    estado: () => ipcRenderer.invoke('cuenta:estado'),
    entrar: p => ipcRenderer.invoke('cuenta:entrar', p),
    codigo: c => ipcRenderer.invoke('cuenta:codigo', c),
    verificar: (c, k) => ipcRenderer.invoke('cuenta:verificar', c, k),
    salir: () => ipcRenderer.invoke('cuenta:salir'),
    nombre: n => ipcRenderer.invoke('cuenta:nombre', n),
    usuario: u => ipcRenderer.invoke('cuenta:usuario', u),
    alCambiar: fn => ipcRenderer.on('cuenta', (e, x) => fn(x))
  },
  comunidad: {
    listar: () => ipcRenderer.invoke('comunidad:listar'),
    publicar: c => ipcRenderer.invoke('comunidad:publicar', c),
    valorar: (id, n) => ipcRenderer.invoke('comunidad:valorar', id, n),
    miValoracion: id => ipcRenderer.invoke('comunidad:miValoracion', id),
    borrar: id => ipcRenderer.invoke('comunidad:borrar', id)
  }
});
