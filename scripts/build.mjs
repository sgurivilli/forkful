// Copies the site into www/ for the app and bundles Three.js locally,
// so the 3D burger works offline inside the iOS app.
import { mkdirSync, readFileSync, writeFileSync, copyFileSync } from 'node:fs';

mkdirSync('www', { recursive: true });
copyFileSync('node_modules/three/build/three.min.js', 'www/three.min.js');

const html = readFileSync('index.html', 'utf8')
  .replace('https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js', 'three.min.js')
  .replace('<meta name="viewport" content="width=device-width,initial-scale=1">',
           '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">')
  .replace('nav{position:sticky;top:0;', 'nav{position:sticky;top:0;padding-top:env(safe-area-inset-top);');
writeFileSync('www/index.html', html);
console.log('Built www/');
