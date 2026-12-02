// Revisa que todos los vídeos del catálogo siguen disponibles en YouTube.
// Si alguno falla, el trabajo termina con error y GitHub avisa por correo.
const fs = require('fs');
const yt = require('../src/youtube');
(async () => {
  const cat = JSON.parse(fs.readFileSync('app/catalogo.json', 'utf8'));
  const ids = [...new Set(cat.cursos.flatMap(c => [c.vid, ...c.fases.flatMap(f => f.lec.map(l => l.vid).filter(Boolean))]))];
  const malos = [];
  for (const id of ids) {
    const r = await yt.video(id);
    if (r.estado !== 'ok' && r.estado !== 'error') malos.push(`${id}: ${r.motivo}`);
    await new Promise(x => setTimeout(x, 500));
  }
  console.log(`Revisados ${ids.length} vídeos. Con problemas: ${malos.length}`);
  malos.forEach(m => console.log(' - ' + m));
  if (malos.length) process.exit(1);
})();
