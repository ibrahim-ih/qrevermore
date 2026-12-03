/** Image types a logo can be made from. SVG is accepted: it is only ever drawn as an image. */
export const LOGO_TYPES = ['image/png', 'image/jpeg', 'image/webp', 'image/gif', 'image/svg+xml'];

/** Files above this are refused before reading them (a phone photo is well under it). */
export const MAX_LOGO_BYTES = 20 * 1024 * 1024;

/** Longest side of the stored logo: enough for a sharp print in the largest PNG. */
const MAX_SIDE = 1024;

export type LogoError = 'type' | 'tooBig' | 'unreadable';

export class LogoFileError extends Error {
  constructor(readonly reason: LogoError) {
    super(`Logo ${reason}`);
    this.name = 'LogoFileError';
  }
}

/**
 * Turns an image file (or an SVG string from the built-in icons) into a PNG data URL, on the
 * device. Drawing through <img> and a canvas is what makes SVG safe here: an SVG loaded as an
 * image runs no script and loads nothing, and only the pixels are kept.
 */
export async function rasterizeLogo(source: Blob): Promise<string> {
  if (!LOGO_TYPES.includes(source.type)) throw new LogoFileError('type');
  if (source.size > MAX_LOGO_BYTES) throw new LogoFileError('tooBig');

  const url = URL.createObjectURL(source);
  try {
    const image = new Image();
    image.src = url;
    try {
      await image.decode();
    } catch {
      throw new LogoFileError('unreadable');
    }
    // An SVG without width/height has no natural size: draw it square.
    const width = image.naturalWidth || MAX_SIDE;
    const height = image.naturalHeight || MAX_SIDE;
    const scale = Math.min(1, MAX_SIDE / Math.max(width, height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(width * scale));
    canvas.height = Math.max(1, Math.round(height * scale));
    const context = canvas.getContext('2d');
    if (!context) throw new LogoFileError('unreadable');
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL('image/png');
  } finally {
    URL.revokeObjectURL(url);
  }
}

/** An inline <svg> element (a built-in icon) as a standalone SVG file, drawn in `color`. */
export function svgElementToBlob(svg: SVGSVGElement, color: string, size = 256): Blob {
  const copy = svg.cloneNode(true) as SVGSVGElement;
  copy.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  copy.setAttribute('width', String(size));
  copy.setAttribute('height', String(size));
  copy.setAttribute('color', color);
  copy.removeAttribute('class');
  return new Blob([new XMLSerializer().serializeToString(copy)], { type: 'image/svg+xml' });
}
