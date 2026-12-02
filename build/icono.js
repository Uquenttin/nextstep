// Genera build/icon.png a partir de build/icon.svg (se ejecuta antes de compilar)
const { Resvg } = require('@resvg/resvg-js');
const fs = require('fs'), path = require('path');
const svg = fs.readFileSync(path.join(__dirname, 'icon.svg'), 'utf8');
fs.writeFileSync(path.join(__dirname, 'icon.png'), new Resvg(svg, { fitTo: { mode: 'width', value: 512 } }).render().asPng());
console.log('icon.png generado');
