/** Side of the image the check decodes: about what a phone camera sees of a small print. */
const SIZE = 400;

/**
 * Reads a code drawn as SVG, on the device: the SVG is drawn on a white canvas through an <img>,
 * then decoded with jsQR, which is loaded on first use (it stays out of the page's JavaScript).
 */
export async function decodeSvg(svg: string): Promise<string | null> {
  const { default: jsQR } = await import('jsqr');
  const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
  try {
    const image = new Image(SIZE, SIZE);
    image.src = url;
    await image.decode();
    const canvas = document.createElement('canvas');
    canvas.width = SIZE;
    canvas.height = SIZE;
    const context = canvas.getContext('2d', { willReadFrequently: true });
    if (!context) return null;
    context.fillStyle = '#ffffff';
    context.fillRect(0, 0, SIZE, SIZE);
    context.drawImage(image, 0, 0, SIZE, SIZE);
    const { data } = context.getImageData(0, 0, SIZE, SIZE);
    return jsQR(data, SIZE, SIZE)?.data ?? null;
  } catch {
    return null;
  } finally {
    URL.revokeObjectURL(url);
  }
}
