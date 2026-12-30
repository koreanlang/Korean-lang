// ses/ qovluğundakı faylların siyahısını ses/siyahi.js faylına yazır
import fs from 'node:fs';
const n = fs.readdirSync('ses').filter(f => f.endsWith('.mp3')).map(f => f.slice(0, -4)).sort();
fs.writeFileSync('ses/siyahi.js', `/* Hazır səslərin siyahısı. Səslər Supertonic 2 və 3 (OpenRAIL-M), Kokoro (Apache 2.0) və Piper ilə yaradılıb. Bu faylı GitHub özü yeniləyir. */\nD.audio.setPack('${n.join(' ')}');\n`);
console.log(n.length + ' səs');
