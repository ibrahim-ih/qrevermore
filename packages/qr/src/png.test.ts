import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { svgToPng } from './png.ts';

const drawn: unknown[][] = [];
let blob: Blob | null;
let context: object | null;

class FakeImage {
  src = '';
  decoding = '';
  constructor(
    readonly width: number,
    readonly height: number,
  ) {}
  decode = vi.fn(() => Promise.resolve());
}

beforeEach(() => {
  drawn.length = 0;
  blob = new Blob(['png'], { type: 'image/png' });
  context = {
    imageSmoothingEnabled: true,
    drawImage: (...args: unknown[]) => drawn.push(args),
  };
  const canvas = {
    width: 0,
    height: 0,
    getContext: () => context,
    toBlob: (done: (b: Blob | null) => void, type: string) => {
      expect(type).toBe('image/png');
      done(blob);
    },
  };
  vi.stubGlobal('Image', FakeImage);
  vi.stubGlobal('document', { createElement: () => canvas });
  vi.spyOn(URL, 'createObjectURL').mockReturnValue('blob:qr');
  vi.spyOn(URL, 'revokeObjectURL').mockImplementation(() => undefined);
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('svgToPng', () => {
  it('draws the SVG on a square canvas without smoothing', async () => {
    await expect(svgToPng('<svg/>', 1024)).resolves.toBe(blob);
    expect(drawn).toHaveLength(1);
    expect(drawn[0]?.slice(1)).toEqual([0, 0, 1024, 1024]);
    expect(context).toMatchObject({ imageSmoothingEnabled: false });
    expect(URL.revokeObjectURL).toHaveBeenCalledWith('blob:qr');
  });

  it.each([0, 63, 4097, 512.5])('refuses the size %d', async (size) => {
    await expect(svgToPng('<svg/>', size)).rejects.toThrow(RangeError);
  });

  it('fails when the canvas gives no PNG', async () => {
    blob = null;
    await expect(svgToPng('<svg/>', 512)).rejects.toThrow('could not be created');
    expect(URL.revokeObjectURL).toHaveBeenCalled();
  });

  it('fails without a 2D context', async () => {
    context = null;
    await expect(svgToPng('<svg/>', 512)).rejects.toThrow('Canvas 2D');
  });
});
