import { encodeMatrix } from '@qrevermore/qr';
import { Resvg } from '@resvg/resvg-js';
import jsQR from 'jsqr';
import { describe, expect, it } from 'vitest';

import {
  blur,
  damage,
  dim,
  modulesFor,
  type RobustnessEnv,
  score,
  stripTracking,
  testRobustness,
} from './robustness.ts';

const env: RobustnessEnv = {
  async rasterize(svg, width) {
    const image = new Resvg(svg, {
      fitTo: { mode: 'width', value: width },
      background: '#ffffff',
    }).render();
    return {
      width: image.width,
      height: image.height,
      data: new Uint8ClampedArray(image.pixels),
    };
  },
  decode: (r) => jsQR(r.data, r.width, r.height)?.data ?? null,
};

const PAYLOAD = 'https://qrevermore.com/menu';

describe('testRobustness', () => {
  it('passes every trial with the default design and error correction M', async () => {
    const report = await testRobustness(encodeMatrix(PAYLOAD), PAYLOAD, {}, env);
    expect(report).toEqual({ small: true, blur: true, dim: true, damage: true });
    expect(score(report)).toBe(4);
  });

  it('fails the trials a pale code with no margin fails', async () => {
    const report = await testRobustness(
      encodeMatrix(PAYLOAD, { errorCorrection: 'L' }),
      PAYLOAD,
      { foreground: '#a1a1aa', quietZone: 2 },
      env,
    );
    expect(score(report)).toBeLessThan(4);
    expect(report.dim).toBe(false);
  });
});

describe('degradations', () => {
  const raster = {
    width: 3,
    height: 1,
    data: new Uint8ClampedArray([0, 0, 0, 255, 255, 255, 255, 255, 0, 0, 0, 255]),
  };
  it('blurs, dims and covers pixels', () => {
    expect([...blur(raster, 1).data.slice(0, 4)]).toEqual([128, 128, 128, 255]);
    expect([...dim(raster).data.slice(0, 4)]).toEqual([19, 19, 19, 255]);
    expect([...damage(raster, { x: 0, y: 0, width: 1, height: 1 }).data.slice(0, 4)]).toEqual([
      255, 255, 255, 255,
    ]);
  });
});

describe('stripTracking', () => {
  it.each([
    ['https://shop.example/p?id=3&utm_source=flyer&fbclid=abc', 'https://shop.example/p?id=3'],
    ['shop.example/?utm_campaign=x', 'shop.example/'],
    ['shop.example?gclid=1', 'shop.example'],
    ['HTTPS://example.com/a?si=xyz#top', 'https://example.com/a#top'],
  ])('cleans %s', (input, output) => {
    expect(stripTracking(input)).toBe(output);
  });

  it('leaves links without tracking alone', () => {
    expect(stripTracking('https://example.com/?page=2')).toBeNull();
    expect(stripTracking('not a link')).toBeNull();
  });

  it('counts modules', () => {
    expect(modulesFor('https://qrevermore.com', 'M')).toBe(25);
  });
});
