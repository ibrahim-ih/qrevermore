/** PNG sizes offered for download, in pixels per side. */
export const PNG_SIZES = [512, 1024, 2048, 4096] as const;
export type PngSize = (typeof PNG_SIZES)[number];

export const MIN_PNG_SIZE = 64;
export const MAX_PNG_SIZE = 4096;

/** Height for a given width, from the SVG's viewBox (taller than wide with a frame). */
export function heightFor(svg: string, width: number): number {
  const box = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(svg);
  const ratio = box ? Number(box[2]) / Number(box[1]) : 1;
  return Math.round(width * (Number.isFinite(ratio) && ratio > 0 ? ratio : 1));
}

/**
 * Rasterizes an SVG from `renderSvg` into a PNG `size` pixels wide, in the browser (image +
 * canvas, nothing leaves the device). Smoothing is off so module edges stay sharp at every size.
 * A transparent background in the SVG stays transparent in the PNG.
 */
export async function svgToPng(svg: string, size: number): Promise<Blob> {
  if (!Number.isInteger(size) || size < MIN_PNG_SIZE || size > MAX_PNG_SIZE) {
    throw new RangeError(`PNG size must be an integer from ${MIN_PNG_SIZE} to ${MAX_PNG_SIZE}.`);
  }
  const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
  try {
    const height = heightFor(svg, size);
    const image = new Image(size, height);
    image.decoding = 'async';
    image.src = url;
    await image.decode();

    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = height;
    const context = canvas.getContext('2d');
    if (!context) throw new Error('Canvas 2D is not available.');
    context.imageSmoothingEnabled = false;
    context.drawImage(image, 0, 0, size, height);

    return await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (blob) => (blob ? resolve(blob) : reject(new Error('The PNG could not be created.'))),
        'image/png',
      );
    });
  } finally {
    URL.revokeObjectURL(url);
  }
}
