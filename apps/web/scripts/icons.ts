#!/usr/bin/env node
// Regenerates the raster icons from the logo (app/icon.svg): run after changing the logo.
//   node scripts/icons.ts
// - public/icons/icon-192.png, icon-512.png: the logo as drawn (rounded tile).
// - public/icons/maskable-512.png, app/apple-icon.png (180): full-bleed tile, mark inside the
//   central 80 % (platforms crop or round them themselves).
// - app/favicon.ico: 16, 32 and 48 px PNGs in one ICO file.
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { Resvg } from '@resvg/resvg-js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const logo = (await readFile(path.join(root, 'app/icon.svg'), 'utf8')).trim();

/** The tile's fill color and the drawing on top of it, read from the logo itself. */
const tile =
  /^<svg[^>]*><rect width="64" height="64" rx="\d+" fill="(#[0-9a-f]{6})"\/>(.*)<\/svg>$/i.exec(
    logo,
  );
if (!tile) throw new Error('app/icon.svg must start with its 64×64 background tile.');
const [, color, mark] = tile as unknown as [string, string, string];

/** Full-bleed square, the mark scaled to 80 % around the center (maskable safe zone). */
const fullBleed = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="${color}"/><g transform="translate(6.4 6.4) scale(0.8)">${mark}</g></svg>`;

const png = (svg: string, size: number): Buffer =>
  new Resvg(svg, { fitTo: { mode: 'width', value: size } }).render().asPng();

/** ICO container holding PNG images (supported by every current browser). */
function ico(images: Array<{ size: number; data: Buffer }>): Buffer {
  const header = Buffer.alloc(6 + images.length * 16);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(images.length, 4);
  let offset = header.length;
  images.forEach(({ size, data }, i) => {
    const entry = 6 + i * 16;
    header.writeUInt8(size >= 256 ? 0 : size, entry); // width
    header.writeUInt8(size >= 256 ? 0 : size, entry + 1); // height
    header.writeUInt8(0, entry + 2); // palette
    header.writeUInt8(0, entry + 3); // reserved
    header.writeUInt16LE(1, entry + 4); // color planes
    header.writeUInt16LE(32, entry + 6); // bits per pixel
    header.writeUInt32LE(data.length, entry + 8);
    header.writeUInt32LE(offset, entry + 12);
    offset += data.length;
  });
  return Buffer.concat([header, ...images.map((image) => image.data)]);
}

const outputs: Array<[string, Buffer]> = [
  ['public/icons/icon-192.png', png(logo, 192)],
  ['public/icons/icon-512.png', png(logo, 512)],
  ['public/icons/maskable-512.png', png(fullBleed, 512)],
  ['app/apple-icon.png', png(fullBleed, 180)],
  ['app/favicon.ico', ico([16, 32, 48].map((size) => ({ size, data: png(logo, size) })))],
];
for (const [file, data] of outputs) {
  await writeFile(path.join(root, file), data);
  console.warn(`icons: ${file} (${data.length} bytes)`);
}
