import sharp from 'sharp';
import {statSync} from 'node:fs';
const source = process.argv[2];
if (!source) throw new Error('Uso: node scripts/optimize-erp-photo.mjs caminho/pexels-4483942.jpg');
for (const width of [700,1400]) {
 const path=`public/blog/erp-operacao-${width}.webp`;
 await sharp(source).resize({width}).webp({quality:78}).toFile(path);
 console.log(path,statSync(path).size);
}
