import { describe, expect, it } from 'vitest';

import { buildText } from './text.ts';

describe('buildText', () => {
  it('keeps the text as typed, with normalized line breaks', () => {
    expect(buildText('  Bonjour\r\nمرحبا\rhi ')).toBe('  Bonjour\nمرحبا\nhi ');
  });

  it('refuses blank text', () => {
    expect(() => buildText(' \n\t')).toThrow(expect.objectContaining({ code: 'EMPTY_CONTENT' }));
  });
});
