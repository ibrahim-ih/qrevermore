/** Longest side an image is read at: photos are large, codes are not. */
const MAX_SIDE = 1600;

/** Pixels of an image source, drawn on a white canvas no larger than `side`. */
function pixelsOf(source: CanvasImageSource, width: number, height: number, side: number) {
  const scale = Math.min(1, side / Math.max(width, height));
  const w = Math.max(1, Math.round(width * scale));
  const h = Math.max(1, Math.round(height * scale));
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const context = canvas.getContext('2d', { willReadFrequently: true });
  if (!context) return null;
  context.fillStyle = '#ffffff';
  context.fillRect(0, 0, w, h);
  context.drawImage(source, 0, 0, w, h);
  return { data: context.getImageData(0, 0, w, h).data, width: w, height: h };
}

/**
 * Reads a QR code in a still image (file, photo, pasted screenshot) on the device, with jsQR
 * loaded on first use. Tries the full size, then smaller ones (noise in big photos), light on
 * dark included. Returns the text, or null when no code was found.
 */
export async function decodeImageFile(file: Blob): Promise<string | null> {
  const { default: jsQR } = await import('jsqr');
  const bitmap = await createImageBitmap(file);
  try {
    for (const side of [MAX_SIDE, 800, 400]) {
      const pixels = pixelsOf(bitmap, bitmap.width, bitmap.height, side);
      if (!pixels) return null;
      const code = jsQR(pixels.data, pixels.width, pixels.height, {
        inversionAttempts: 'attemptBoth',
      });
      if (code?.data) return code.data;
    }
    return null;
  } finally {
    bitmap.close();
  }
}

/** Reads one frame of the camera; meant to be called a few times a second. */
export async function decodeVideoFrame(video: HTMLVideoElement): Promise<string | null> {
  const { default: jsQR } = await import('jsqr');
  if (!video.videoWidth) return null;
  const pixels = pixelsOf(video, video.videoWidth, video.videoHeight, 800);
  if (!pixels) return null;
  return (
    jsQR(pixels.data, pixels.width, pixels.height, { inversionAttempts: 'attemptBoth' })?.data ??
    null
  );
}
