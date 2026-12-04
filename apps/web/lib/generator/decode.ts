/** Width used when the SVG has no size of its own. */
const SIZE = 400;

/**
 * Reads a code drawn as SVG, on the device: the SVG is drawn on a white canvas through an <img>,
 * then decoded with jsQR, which is loaded on first use (it stays out of the page's JavaScript).
 */
export async function decodeSvg(svg: string): Promise<string | null> {
  const { default: jsQR } = await import('jsqr');
  const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    // The SVG carries its pixel size (taller than wide with a frame).
    const width = image.naturalWidth || SIZE;
    const height = image.naturalHeight || SIZE;
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext('2d', { willReadFrequently: true });
    if (!context) return null;
    context.fillStyle = '#ffffff';
    context.fillRect(0, 0, width, height);
    context.drawImage(image, 0, 0, width, height);
    const { data } = context.getImageData(0, 0, width, height);
    return jsQR(data, width, height)?.data ?? null;
  } catch {
    return null;
  } finally {
    URL.revokeObjectURL(url);
  }
}
