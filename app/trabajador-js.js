// Ejecuta JavaScript y SQL de las prácticas en un hilo aparte, sin acceso a la interfaz ni a tus datos.
// Si el código se queda colgado, la app termina este hilo y crea otro nuevo.
'use strict';
let entrada = [], db = null, SQL = null;
const fetchReal = self.fetch.bind(self);
const fmt = (v, d = 0) => {
  if (typeof v === 'string') return d ? JSON.stringify(v) : v;
  if (v === undefined) return 'undefined';
  if (typeof v === 'function') return '[Function ' + (v.name || 'anónima') + ']';
  if (typeof v === 'bigint') return v + 'n';
  if (v instanceof Error) return v.name + ': ' + v.message;
  if (v && typeof v === 'object') {
    if (d > 2) return Array.isArray(v) ? '[Array]' : '[Object]';
    if (Array.isArray(v)) return '[ ' + v.map(x => fmt(x, d + 1)).join(', ') + ' ]';
    if (v instanceof Map) return 'Map(' + v.size + ') { ' + [...v].map(([k, x]) => fmt(k, d + 1) + ' => ' + fmt(x, d + 1)).join(', ') + ' }';
    if (v instanceof Set) return 'Set(' + v.size + ') { ' + [...v].map(x => fmt(x, d + 1)).join(', ') + ' }';
    const ks = Object.keys(v); return '{ ' + ks.map(k => k + ': ' + fmt(v[k], d + 1)).join(', ') + ' }';
  }
  return String(v);
};
const sal = (tipo, args) => postMessage({ t: 'sal', tipo, x: args.map(a => fmt(a)).join(' ') });
const consola = {
  log: (...a) => sal('log', a), info: (...a) => sal('log', a), debug: (...a) => sal('log', a),
  warn: (...a) => sal('warn', a), error: (...a) => sal('error', a),
  table: d => { if (d && typeof d === 'object') { const filas = Array.isArray(d) ? d : Object.values(d); const cols = [...new Set(filas.flatMap(f => f && typeof f === 'object' ? Object.keys(f) : ['valor']))]; postMessage({ t: 'tabla', cols, filas: filas.map(f => cols.map(c => fmt(f && typeof f === 'object' ? f[c] : f))) }); } else sal('log', [d]); },
  clear: () => postMessage({ t: 'limpiar' })
};
self.console = Object.assign(self.console || {}, consola);
self.prompt = (m = '') => { const r = entrada.length ? entrada.shift() : null; sal('log', [m + (r ?? '')]); return r; };
self.alert = m => sal('log', [m]);
// Sin red: la práctica no puede llamar a servidores
const quitar = (n, v) => { try { Object.defineProperty(self, n, { value: v, configurable: true, writable: false }); } catch (e) {} };
quitar('fetch', () => Promise.reject(new Error('En la práctica no hay acceso a internet')));
['XMLHttpRequest', 'WebSocket', 'EventSource', 'importScripts', 'indexedDB', 'caches', 'Worker', 'SharedWorker'].forEach(n => quitar(n, undefined));

async function ejecutarJS(codigo) {
  const t0 = performance.now();
  try {
    const fn = new Function('"use strict";return (async()=>{\n' + codigo + '\n})()');
    const r = await fn();
    if (r !== undefined) sal('ret', [r]);
    postMessage({ t: 'fin', ms: Math.round(performance.now() - t0) });
  } catch (e) {
    const m = /<anonymous>:(\d+):(\d+)/.exec(e.stack || '');
    postMessage({ t: 'error', x: (e && e.name ? e.name + ': ' + e.message : String(e)), linea: m ? +m[1] - 3 : null });
    postMessage({ t: 'fin', ms: Math.round(performance.now() - t0), error: true });
  }
}

async function iniciarSQL(semilla) {
  if (!SQL) {
    const txt = await (await fetchReal('vendor/sqljs/sql-wasm.js')).text();
    (0, eval)(txt + '\n;self.__initSqlJs=initSqlJs;');
    const wasm = await (await fetchReal('vendor/sqljs/sql-wasm.wasm')).arrayBuffer();
    SQL = await self.__initSqlJs({ wasmBinary: wasm });
  }
  if (db) db.close();
  db = new SQL.Database();
  if (semilla) db.exec(semilla);
}
function esquema() {
  const r = db.exec("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%' ORDER BY name");
  const tablas = r.length ? r[0].values.map(v => v[0]) : [];
  return tablas.map(n => { const c = db.exec('PRAGMA table_info(' + JSON.stringify(n) + ')'); const cnt = db.exec('SELECT COUNT(*) FROM ' + JSON.stringify(n)); return { n, cols: c.length ? c[0].values.map(v => ({ n: v[1], t: v[2], pk: !!v[5] })) : [], filas: cnt[0].values[0][0] }; });
}
async function ejecutarSQL(codigo, semilla) {
  const t0 = performance.now();
  try {
    if (!db) await iniciarSQL(semilla);
    const antes = db.getRowsModified ? db.getRowsModified() : 0;
    const res = db.exec(codigo);
    const cambiadas = db.getRowsModified ? db.getRowsModified() : 0;
    if (!res.length) postMessage({ t: 'sal', tipo: 'info', x: cambiadas ? cambiadas + (cambiadas === 1 ? ' fila afectada' : ' filas afectadas') : 'Consulta ejecutada (sin resultados)' });
    res.forEach(r => postMessage({ t: 'tabla', cols: r.columns, filas: r.values.slice(0, 500).map(f => f.map(v => v === null ? 'NULL' : v instanceof Uint8Array ? '[BLOB]' : String(v))), mas: Math.max(0, r.values.length - 500) }));
    postMessage({ t: 'esquema', x: esquema() });
    postMessage({ t: 'fin', ms: Math.round(performance.now() - t0) });
  } catch (e) {
    postMessage({ t: 'error', x: String(e.message || e).replace(/^Error: /, '') });
    postMessage({ t: 'fin', ms: Math.round(performance.now() - t0), error: true });
  }
}

onmessage = async ({ data: m }) => {
  entrada = String(m.entrada || '').split('\n').filter((x, i, a) => i < a.length - 1 || x !== '');
  if (m.lang === 'js') return ejecutarJS(String(m.codigo || ''));
  if (m.lang === 'sql') {
    if (m.reiniciar) { try { await iniciarSQL(m.semilla || ''); postMessage({ t: 'esquema', x: esquema() }); postMessage({ t: 'fin', ms: 0, silencio: true }); } catch (e) { postMessage({ t: 'error', x: String(e.message || e) }); postMessage({ t: 'fin', error: true }); } return; }
    return ejecutarSQL(String(m.codigo || ''), m.semilla || '');
  }
};
