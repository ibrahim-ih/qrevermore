/** Hands a file to the browser's download, then frees its memory. Nothing is uploaded. */
export function saveFile(blob: Blob, fileName: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  link.rel = 'noopener';
  document.body.append(link);
  link.click();
  link.remove();
  // Safari starts the download asynchronously: keep the URL alive a moment.
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}

/** Size of the downloaded PNG and of the SVG's width/height attributes. */
export const DOWNLOAD_SIZE = 1024;
