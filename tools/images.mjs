// Convert question crops to WebP for the app: build/<cat>/crops/*.png -> img/<cat>/*.webp
import fs from 'node:fs';
import { createCanvas, loadImage } from '@napi-rs/canvas';
import { BUILD, IMG } from './cat.mjs';
const MAX_W = 960;
fs.mkdirSync(IMG, { recursive: true });
let total = 0;
for (const f of fs.readdirSync(`${BUILD}/crops`).filter((f) => f.endsWith('.png'))) {
  const img = await loadImage(fs.readFileSync(`${BUILD}/crops/${f}`));
  const s = Math.min(1, MAX_W / img.width);
  const c = createCanvas(Math.round(img.width * s), Math.round(img.height * s));
  c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
  const buf = await c.encode('webp', 70);
  fs.writeFileSync(`${IMG}/` + f.replace('.png', '.webp'), buf);
  total += buf.length;
}
console.log('total KB', Math.round(total / 1024));
