// Construye app/catalogo-6.json a partir de los cursos de lectura escritos en cursos/*.md
// Uso: node scripts/cursos-texto.js
//
// Formato de cada archivo:
//   ---                         cabecera con  id, t, cat, sub, nivel, desc, temas (separados por ;), img, imgAutor, imgLic, imgFuente
//   ---
//   # Fase: Nombre de la fase
//   ## Lección: Título {tema=clave}      (tema opcional: elige los ejercicios de la herramienta de práctica)
//   texto de la lección en markdown (### para apartados)
//   ?? Pregunta de test       - opción   + opción correcta   = explicación   ~ pista
//   [huecos] Enunciado        texto con [[respuesta|variante]]
//   [ordenar] Enunciado       1) primer paso   2) segundo paso …
//   [unir] Enunciado          izquierda => derecha
//   [vf] Enunciado            V: afirmación // explicación     F: afirmación // explicación
//   [vocab]                   palabra => traducción   (tarjetas de vocabulario de los cursos de idiomas)
//   [exp] Explicación que se muestra al terminar el ejercicio anterior
const fs = require('fs'), path = require('path');
const dir = path.join(__dirname, '..', 'cursos');
const cursos = [];
// Cada lección debe tener al menos 5 ejercicios. Si el autor puso menos, se completan con huecos sacados
// de las frases de la propia lección que llevan un término en negrita (así siempre tratan de esa lección).
const MIN_EJ = 5;
function completar(L, c) {
  const n = () => L.preguntas.length + L.ej.length;
  if (n() >= MIN_EJ) return;
  const usados = new Set(L.ej.filter(e => e.tipo === 'huecos').map(e => e.txt));
  let enCodigo = false;
  for (const raw of L.texto.split('\n')) {
    if (/^```/.test(raw)) { enCodigo = !enCodigo; continue }
    if (enCodigo || /^\s*(\||#|>|!)/.test(raw)) continue;
    const linea = raw.replace(/^\s*(- |\d+\. )/, '').trim();
    const m = /\*\*([^*]{2,40})\*\*/.exec(linea);
    if (!m) continue;
    const pal = linea.replace(/\*\*/g, '').split(/\s+/).length;
    if (pal < 6 || pal > 45) continue;
    const term = m[1].trim();
    if (/[\[\]|]/.test(term) || term.split(/\s+/).length > 4 || /:$/.test(linea)) continue;
    const txt = (linea.slice(0, m.index) + '[[' + term + ']]' + linea.slice(m.index + m[0].length)).replace(/\*\*([^*]+)\*\*/g, '$1').replace(/`([^`]+)`/g, '$1').replace(/(^|[^*])\*([^*]+)\*/g, '$1$2');
    if (usados.has(txt)) continue;
    usados.add(txt);
    const ej = { tipo: 'huecos', p: 'Completa con el término de la lección', txt, auto: 1 };
    if (c.cat === 'Programación') ej.cod = true;
    L.ej.push(ej);
    if (n() >= MIN_EJ) break;
  }
}
for (const f of fs.readdirSync(dir).filter(x => x.endsWith('.md')).sort()) {
  const src = fs.readFileSync(path.join(dir, f), 'utf8').replace(/\r/g, '');
  const m = /^---\n([\s\S]*?)\n---\n/.exec(src); if (!m) throw new Error(f + ': falta la cabecera');
  const H = {}; m[1].split('\n').forEach(l => { const i = l.indexOf(':'); if (i > 0) H[l.slice(0, i).trim()] = l.slice(i + 1).trim() });
  const c = { id: H.id, t: H.t, autor: H.autor || 'NextStep', cat: H.cat, sub: H.sub, lang: H.lang || 'es', nivel: H.nivel || 'Principiante', tipo: 'texto', lic: H.lic || 'CC BY 4.0', temas: (H.temas || '').split(';').map(x => x.trim()).filter(Boolean), desc: H.desc, fases: [] };
  c.autorUrl = H.autorUrl || 'https://github.com/Uquenttin/nextstep'; if (H.autorRed) c.autorRed = H.autorRed;
  if (H.fuente) c.fuente = H.fuente, c.fuenteT = H.fuenteT || '';
  if (H.img) c.img = H.img, c.imgCred = { autor: H.imgAutor || '', lic: H.imgLic || '', fuente: H.imgFuente || '' };
  if (H.integ) c.integ = H.integ;
  let fase = null, lec = null, modo = 'texto', ej = null;
  const cerrarLec = () => { if (!lec) return; lec.texto = lec.texto.join('\n').trim(); completar(lec, c); const pal = lec.texto.split(/\s+/).length; lec.dur = Math.max(4, Math.round(pal / 170 + (lec.preguntas.length + lec.ej.length) * 1.2)); lec.a = 0; lec.b = lec.dur * 60; if (!lec.ej.length) delete lec.ej; if (!lec.preguntas.length) delete lec.preguntas; };
  for (const l of src.slice(m[0].length).split('\n')) {
    let r;
    if ((r = /^# Fase:\s*(.+)$/.exec(l))) { cerrarLec(); lec = null; fase = { t: r[1].trim(), lec: [] }; c.fases.push(fase); continue }
    if ((r = /^## Lección:\s*(.+?)\s*(\{tema=([\w-]+)\})?\s*$/.exec(l))) { cerrarLec(); lec = { t: r[1], texto: [], preguntas: [], ej: [] }; if (r[3]) lec.tema = r[3]; fase.lec.push(lec); modo = 'texto'; ej = null; continue }
    if (!lec) continue;
    if ((r = /^\?\?\s+(.+)$/.exec(l))) { ej = { p: r[1], ops: [], ok: -1 }; lec.preguntas.push(ej); modo = 'test'; continue }
    if (/^\[vocab\]/.test(l)) { modo = 'vocab'; lec.vocab = lec.vocab || []; continue }
    if ((r = /^\[(huecos|ordenar|unir|vf|exp)\]\s*(.*)$/.exec(l))) {
      if (r[1] === 'exp') { const u = lec.ej[lec.ej.length - 1]; u.exp = r[2]; continue }
      ej = { tipo: r[1] }; if (r[2]) ej.p = r[2];
      if (r[1] === 'huecos') { ej.txt = ''; if (c.cat === 'Programación') ej.cod = true } if (r[1] === 'ordenar') ej.items = []; if (r[1] === 'unir') ej.pares = []; if (r[1] === 'vf') ej.items = [];
      lec.ej.push(ej); modo = r[1]; continue }
    if (modo === 'texto') { lec.texto.push(l); continue }
    if (modo === 'test' && !ej.ops.length && !/^[-+]\s/.test(l)) { ej.p += '\n' + l; continue }
    if (!l.trim()) continue;
    if (modo === 'test') { if ((r = /^([-+])\s+(.+)$/.exec(l))) { if (r[1] === '+') ej.ok = ej.ops.length; ej.ops.push(r[2]) } else if ((r = /^=\s+(.+)$/.exec(l))) ej.exp = r[1]; else if ((r = /^~\s+(.+)$/.exec(l))) ej.pista = r[1]; continue }
    if (modo === 'vocab') { if ((r = /^(.+?)\s+=>\s+(.+)$/.exec(l))) lec.vocab.push([r[1], r[2]]); continue }
    if (modo === 'huecos') { ej.txt += (ej.txt ? '\n' : '') + l; continue }
    if (modo === 'ordenar') { if ((r = /^\d+\)\s+(.+)$/.exec(l))) ej.items.push(r[1]); continue }
    if (modo === 'unir') { if ((r = /^(.+?)\s+=>\s+(.+)$/.exec(l))) ej.pares.push([r[1], r[2]]); continue }
    if (modo === 'vf') { if ((r = /^([VF]):\s+(.+?)(\s+\/\/\s+(.+))?$/.exec(l))) ej.items.push([r[2], r[1] === 'V', r[4] || '']); continue }
  }
  cerrarLec();
  // comprobaciones
  for (const fa of c.fases) for (const L of fa.lec) {
    for (const q of L.preguntas || []) if (q.ok < 0 || q.ops.length < 2) throw new Error(`${f} · ${L.t}: pregunta sin respuesta correcta: ${q.p}`);
    for (const e of L.ej || []) {
      if (e.tipo === 'huecos' && !/\[\[/.test(e.txt)) throw new Error(`${f} · ${L.t}: huecos sin [[ ]]`);
      if (e.tipo === 'ordenar' && e.items.length < 3) throw new Error(`${f} · ${L.t}: ordenar necesita 3 elementos`);
      if (e.tipo === 'unir' && e.pares.length < 3) throw new Error(`${f} · ${L.t}: unir necesita 3 parejas`);
      if (e.tipo === 'vf' && e.items.length < 2) throw new Error(`${f} · ${L.t}: vf necesita 2 afirmaciones`);
    }
  }
  c.dur = c.fases.reduce((a, fa) => a + fa.lec.reduce((b, L) => b + L.dur * 60, 0), 0);
  c._parte = H.parte || '6';
  cursos.push(c);
}
// cada curso va al archivo de su cabecera «parte» (6 por defecto); así los nuevos no reescriben los anteriores
const VERS = { '6': 8, '8': 10 };
for (const p of [...new Set(cursos.map(c => c._parte))]) {
  const lista = cursos.filter(c => c._parte === p).map(c => { const x = { ...c }; delete x._parte; return x });
  fs.writeFileSync(path.join(__dirname, '..', 'app', `catalogo-${p}.json`), JSON.stringify({ version: VERS[p] || 8, cursos: lista }));
}
const nl = cursos.reduce((a, c) => a + c.fases.reduce((b, f) => b + f.lec.length, 0), 0);
console.log(`cursos de lectura: ${cursos.length} cursos, ${nl} lecciones`);
