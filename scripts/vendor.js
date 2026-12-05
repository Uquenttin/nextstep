// Prepara app/vendor con las bibliotecas que la app usa sin internet:
// editor de código (CodeMirror), reglas de ajedrez (chess.js), Python (Pyodide) y SQLite (sql.js).
// Se ejecuta antes de compilar el instalador.
const fs = require('fs'), path = require('path');
const raiz = path.join(__dirname, '..'), dest = path.join(raiz, 'app', 'vendor');
const nm = p => path.join(raiz, 'node_modules', p);
fs.rmSync(dest, { recursive: true, force: true });
fs.mkdirSync(path.join(dest, 'pyodide'), { recursive: true });
fs.mkdirSync(path.join(dest, 'sqljs'), { recursive: true });
for (const f of ['pyodide.mjs', 'pyodide.asm.mjs', 'pyodide.asm.wasm', 'python_stdlib.zip', 'pyodide-lock.json'])
  fs.copyFileSync(nm('pyodide/' + f), path.join(dest, 'pyodide', f));
for (const f of ['sql-wasm.js', 'sql-wasm.wasm']) fs.copyFileSync(nm('sql.js/dist/' + f), path.join(dest, 'sqljs', f));
require('esbuild').buildSync({ entryPoints: [path.join(__dirname, 'cm-entrada.js')], bundle: true, minify: true, format: 'iife', globalName: 'TERCEROS', outfile: path.join(dest, 'terceros.js'), legalComments: 'external', target: 'chrome120' });
require('./cursos-texto.js'); // cursos/*.md → app/catalogo-6.json
require('./ajedrez.js')().then(() => console.log('vendor listo'));
