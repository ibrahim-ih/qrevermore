import { describe, expect, it } from 'vitest';

import { encodeMatrix } from './encode.ts';
import {
  businessCard,
  codeSheet,
  KIT_PAGES,
  mmToPt,
  printGuide,
  sheetGrid,
  tableTent,
  wifiCard,
} from './kits.ts';
import { drawQr, sceneToSvg } from './svg.ts';

const code = drawQr(encodeMatrix('WIFI:T:WPA;S:Home;P:secret;;'), { foreground: '#064e3b' });
const texts = (svg: string) => [...svg.matchAll(/<text [^>]*>([^<]*)<\/text>/g)].map((m) => m[1]);

describe('kits', () => {
  it('lays out a Wi-Fi card with its title and the non-empty lines', () => {
    const scene = wifiCard(
      code,
      {
        title: 'Wi-Fi',
        subtitle: 'Scan to connect',
        lines: [
          { label: 'Network', value: 'Home' },
          { label: 'Password', value: '' },
        ],
      },
      '#047857',
    );
    expect([scene.width, scene.height]).toEqual([105, 148]);
    const svg = sceneToSvg(scene);
    expect(texts(svg)).toEqual(['Wi-Fi', 'Scan to connect', 'Network', 'Home']);
    expect(svg).toMatch(/<g transform="matrix\(1\.676 0 0 1\.676 21\.5 38\)">/);
  });

  it('prints the table tent panel twice, the top one upside down', () => {
    const svg = sceneToSvg(
      tableTent(code, { headline: 'Scan for the menu', subline: '' }, '#7c2d12'),
    );
    expect(texts(svg)).toEqual(['Scan for the menu', 'Scan for the menu']);
    expect(svg).toContain('<g transform="translate(0 105)">');
    expect(svg).toContain('<g transform="matrix(-1 0 0 -1 297 105)">');
  });

  it('puts the name and details of a business card on the left', () => {
    const scene = businessCard(
      code,
      { name: 'Sara Martin', lines: ['Designer', '', '+33 6 12 34 56 78', 'sara@example.com'] },
      '#4c1d95',
    );
    expect(KIT_PAGES['business-card']).toEqual({ width: 85, height: 55 });
    expect(texts(sceneToSvg(scene))).toEqual([
      'Sara Martin',
      'Designer',
      '+33 6 12 34 56 78',
      'sara@example.com',
    ]);
  });

  it('fills an A4 sheet with as many codes as fit', () => {
    expect(sheetGrid(40, code)).toMatchObject({ cols: 4, rows: 5 });
    const svg = sceneToSvg(codeSheet(code, 40));
    expect(svg.match(/<g transform="matrix/g)).toHaveLength(20);
    expect(() => codeSheet(code, 33)).toThrow(RangeError);
  });

  it('gives print size guidance', () => {
    expect(printGuide(30, 33)).toEqual({
      moduleMm: 0.91,
      distanceM: 0.3,
      pixels300: 355,
      tooSmall: false,
    });
    expect(printGuide(12, 41).tooSmall).toBe(true);
    expect(mmToPt(25.4)).toBe(72);
  });
});
