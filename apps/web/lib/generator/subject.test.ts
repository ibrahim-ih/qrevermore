import { encodeMatrix } from '@qrevermore/qr';
import { describe, expect, it } from 'vitest';

import { DEFAULT_DESIGN, svgOptionsOf } from './design.ts';
import { captionOf } from './subject.ts';

const matrix = encodeMatrix('x');

describe('captionOf', () => {
  it('shows a link without its scheme and a network by its name', () => {
    expect(
      captionOf({
        status: 'ready',
        content: { type: 'url', url: 'https://qrevermore.com/' },
        payload: 'https://qrevermore.com/',
        matrix,
      }),
    ).toBe('qrevermore.com');
    expect(
      captionOf({
        status: 'ready',
        content: { type: 'wifi', ssid: 'Home', security: 'nopass' },
        payload: 'WIFI:T:nopass;S:Home;;',
        matrix,
      }),
    ).toBe('Home');
    expect(captionOf({ status: 'blank' })).toBe('');
  });

  it('is what an empty caption shows; a typed one wins', () => {
    expect(svgOptionsOf(DEFAULT_DESIGN, 'auto').caption).toBeNull();
    expect(svgOptionsOf({ ...DEFAULT_DESIGN, caption: { text: ' ' } }, 'auto').caption).toBe(
      'auto',
    );
    expect(svgOptionsOf({ ...DEFAULT_DESIGN, caption: { text: 'Mine' } }, 'auto').caption).toBe(
      'Mine',
    );
  });
});
