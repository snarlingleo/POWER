import sharp from 'sharp';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.resolve(__dirname, '../public/icons');

const BG = '#000000';     // noir OLED
const ACCENT = '#c6ff00'; // couleur "apex"

// Logo : chevron "A" stylisé + barre. Le dessin tient dans une zone sûre de 60 %,
// ce qui garantit la compatibilité "maskable" (Android recadre les bords).
function svg({ size, safe = 0.6, rounded = false }) {
  const s = size;
  const w = s * safe;
  const x0 = (s - w) / 2;
  const y0 = (s - w) / 2;
  const radius = rounded ? s * 0.22 : 0;
  const sw = w * 0.14; // épaisseur du trait

  const apexX = s / 2;
  const topY = y0;
  const botY = y0 + w;
  const barY = y0 + w * 0.68;

  return `
<svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${s}" viewBox="0 0 ${s} ${s}">
  <rect width="${s}" height="${s}" rx="${radius}" fill="${BG}"/>
  <g fill="none" stroke="${ACCENT}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">
    <polyline points="${x0},${botY} ${apexX},${topY} ${x0 + w},${botY}"/>
    <line x1="${x0 + w * 0.24}" y1="${barY}" x2="${x0 + w * 0.76}" y2="${barY}"/>
  </g>
</svg>`;
}

const TARGETS = [
  { file: 'icon-192.png', size: 192, safe: 0.6, rounded: false },
  { file: 'icon-512.png', size: 512, safe: 0.6, rounded: false },          // "any maskable"
  { file: 'apple-touch-icon.png', size: 180, safe: 0.62, rounded: false }, // iOS applique son propre arrondi
  { file: 'favicon-32.png', size: 32, safe: 0.7, rounded: true }
];

await mkdir(OUT, { recursive: true });

for (const t of TARGETS) {
  const buf = await sharp(Buffer.from(svg(t))).png({ compressionLevel: 9 }).toBuffer();
  await writeFile(path.join(OUT, t.file), buf);
  console.log(`✔ ${t.file} (${t.size}x${t.size})`);
}

await writeFile(path.join(OUT, 'icon.svg'), svg({ size: 512, rounded: true }));
console.log('✔ icon.svg');
