const fs = require('fs');
const path = require('path');
const src = fs.readFileSync(path.join(__dirname, '../src/data/serviceAreas.js'), 'utf8');
const m = src.match(/RAW_SERVICE_AREAS = `([\s\S]*?)`/);
if (!m) { console.error('not found'); process.exit(1); }
const list = m[1].split(',').map((s) => s.trim()).filter(Boolean);
console.log('count:', list.length, 'unique:', new Set(list).size);
const dupes = list.filter((t, i) => list.indexOf(t) !== i);
console.log('dupes:', dupes.join(', '));
fs.writeFileSync(path.join(__dirname, 'towns.txt'), list.join('\n'), 'utf8');
