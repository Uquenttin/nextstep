// Ejecuta Python (Pyodide, incluido en la app) en un hilo aparte, sin acceso a la interfaz, a tus datos ni a internet.
import { loadPyodide } from './vendor/pyodide/pyodide.mjs';
let py = null, entrada = [];
const listo = (async () => {
  postMessage({ t: 'estado', x: 'Preparando Python…' });
  py = await loadPyodide({ indexURL: new URL('./vendor/pyodide/', import.meta.url).href, stdout: x => postMessage({ t: 'sal', tipo: 'log', x }), stderr: x => postMessage({ t: 'sal', tipo: 'error', x }) });
  py.setStdin({ stdin: () => (entrada.length ? entrada.shift() : null), autoEOF: true });
  // input() muestra la pregunta y la respuesta que se ha escrito en "Entrada"
  py.runPython(`
import builtins, sys
_input = builtins.input
def input(prompt=''):
    sys.stdout.write(str(prompt))
    try:
        v = _input()
    except EOFError:
        raise EOFError("No hay más líneas en Entrada: escribe ahí lo que leerá input()") from None
    print(v)
    return v
builtins.input = input
`);
  // Sin red ni acceso a archivos del sistema
  py.runPython(`
import sys
for m in ('pyodide.http','js','pyodide_js','micropip','socket','urllib.request','http.client'):
    sys.modules[m] = None
`);
  postMessage({ t: 'estado', x: '' });
})().catch(e => postMessage({ t: 'error', x: 'No se pudo preparar Python: ' + (e.message || e) }));

onmessage = async ({ data: m }) => {
  await listo; if (!py) return postMessage({ t: 'fin', error: true });
  entrada = String(m.entrada || '').split('\n'); if (entrada[entrada.length - 1] === '') entrada.pop();
  const t0 = performance.now();
  try {
    // Cada ejecución empieza limpia
    const ns = py.globals.get('dict')();
    const r = await py.runPythonAsync(String(m.codigo || ''), { globals: ns, filename: 'main.py' });
    if (r !== undefined && r !== null) { postMessage({ t: 'sal', tipo: 'ret', x: String(r) }); if (r.destroy) r.destroy(); }
    ns.destroy();
    postMessage({ t: 'fin', ms: Math.round(performance.now() - t0) });
  } catch (e) {
    const txt = String(e.message || e), lin = [...txt.matchAll(/File "main\.py", line (\d+)/g)].pop();
    const limpio = txt.split('\n').filter(l => !/^\s*File "\/lib\/|_pyodide|pyodide\/|^\s*\^+$/.test(l)).join('\n').replace(/^Traceback \(most recent call last\):\n/, '').trim();
    postMessage({ t: 'error', x: limpio, linea: lin ? +lin[1] : null });
    postMessage({ t: 'fin', ms: Math.round(performance.now() - t0), error: true });
  }
};
