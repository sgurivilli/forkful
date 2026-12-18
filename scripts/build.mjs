// Builds the iOS app's web bundle into www/ from app.html,
// with Three.js bundled locally so the 3D burger works offline.
import { mkdirSync, readFileSync, writeFileSync, copyFileSync } from 'node:fs';

mkdirSync('www', { recursive: true });
copyFileSync('node_modules/three/build/three.min.js', 'www/three.min.js');
const html = readFileSync('app.html', 'utf8')
  .replace('https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js', 'three.min.js');
writeFileSync('www/index.html', html);
console.log('Built www/ from app.html');
