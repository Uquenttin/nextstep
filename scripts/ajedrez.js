// Añade ejercicios de ajedrez por temas a partir de la base de problemas de lichess (dominio público, CC0),
// tomados de la copia por temas del repositorio pwenker/chessli2. Se ejecuta al preparar app/vendor.
// Si no hay conexión, la app usa solo app/ajedrez-ejercicios.json.
const fs = require('fs'), path = require('path');
const { Chess } = require('chess.js');
const SHA = '9115f157519ecf74ded8727287166c330728b50c';
const T = { mateIn1: 'Mate en 1', mateIn2: 'Mate en 2', mateIn3: 'Mate en 3', backRankMate: 'Mate del pasillo', smotheredMate: 'Mate de la coz', fork: 'Ataque doble', pin: 'Clavada', skewer: 'Enfilada', discoveredAttack: 'Ataque a la descubierta', doubleCheck: 'Jaque doble', sacrifice: 'Sacrificio', deflection: 'Desviación', attraction: 'Atracción', hangingPiece: 'Pieza indefensa', trappedPiece: 'Pieza atrapada', promotion: 'Coronación', advancedPawn: 'Peón avanzado', pawnEndgame: 'Final de peones', rookEndgame: 'Final de torres', bishopEndgame: 'Final de alfiles', knightEndgame: 'Final de caballos', queenEndgame: 'Final de damas', endgame: 'Finales', opening: 'Apertura', castling: 'Enroque', kingsideAttack: 'Ataque al rey', zugzwang: 'Zugzwang', quietMove: 'Jugada tranquila', xRayAttack: 'Rayos X', interference: 'Interferencia', clearance: 'Despeje', intermezzo: 'Jugada intermedia', defensiveMove: 'Defensa', capturingDefender: 'Eliminar al defensor', exposedKing: 'Rey expuesto' };
const LEN = { oneMove: 900, short: 1250, long: 1600, veryLong: 1900 };
const POR_TEMA = 110;
let semilla = 20261204; const azar = () => (semilla = (semilla * 1103515245 + 12345) % 2147483648) / 2147483648;
function filas(csv) { const out = []; let i = 0, campo = '', fila = [], q = false;
  for (; i < csv.length; i++) { const c = csv[i];
    if (q) { if (c === '"') { if (csv[i + 1] === '"') { campo += '"'; i++ } else q = false } else campo += c }
    else if (c === '"') q = true; else if (c === ',') { fila.push(campo); campo = '' } else if (c === '\n') { fila.push(campo); out.push(fila); fila = []; campo = '' } else if (c !== '\r') campo += c }
  if (campo || fila.length) { fila.push(campo); out.push(fila) } return out }
module.exports = async function () {
  const dest = path.join(__dirname, '..', 'app', 'vendor', 'ajedrez-lichess.json'), todo = [], vistos = new Set();
  try {
    for (const k of Object.keys(T)) {
      const r = await fetch(`https://raw.githubusercontent.com/pwenker/chessli2/${SHA}/puzzles/${k}.csv`); if (!r.ok) throw new Error(k + ': ' + r.status);
      const lista = filas(await r.text()).filter(f => f.length >= 2 && f[0].includes('[FEN'));
      for (let i = lista.length - 1; i > 0; i--) { const j = Math.floor(azar() * (i + 1));[lista[i], lista[j]] = [lista[j], lista[i]] }
      let n = 0;
      for (const [pgn, temas] of lista) { if (n >= POR_TEMA) break;
        try { const fen = /\[FEN "([^"]+)"\]/.exec(pgn)[1], site = /training\/(\w+)/.exec(pgn)[1]; if (vistos.has(site)) continue;
          const sans = pgn.split('\n\n')[1].replace(/\*\s*$/, '').replace(/\d+\.(\.\.)?/g, ' ').trim().split(/\s+/);
          const g = new Chess(fen), uci = [];
          for (const s of sans) { const m = g.move(s); uci.push(m.from + m.to + (m.promotion || '')) }
          if (uci.length < 2) continue;
          const g0 = new Chess(fen); g0.move(sans[0]);
          const th = temas.split(/\s+/), base = Object.entries(LEN).find(([t]) => th.includes(t)), piezas = g0.board().flat().filter(Boolean).length;
          const r = Math.round((base ? base[1] : 1400) + (azar() * 240 - 120) + (piezas - 16) * 6);
          todo.push({ fen: g0.fen(), sol: uci.slice(1), t: T[k], r: Math.max(500, Math.min(2400, r)), temas: th.filter(t => T[t]) }); vistos.add(site); n++ } catch (e) { }
      }
    }
    fs.writeFileSync(dest, JSON.stringify(todo)); console.log('ajedrez: ' + todo.length + ' ejercicios por temas');
  } catch (e) { console.warn('ajedrez: sin ejercicios extra (' + e.message + ')') }
};
