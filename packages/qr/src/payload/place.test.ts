import { describe, expect, it } from 'vitest';

import { buildLocation, parseCoordinates } from './place.ts';

describe('parseCoordinates', () => {
  it.each([
    ['48.8584, 2.2945', [48.8584, 2.2945]],
    ['-33.8568 151.2153', [-33.8568, 151.2153]],
    ['40;-74', [40, -74]],
  ] as const)('%j → %j', (query, expected) => {
    expect(parseCoordinates(query)).toEqual(expected);
  });

  it('is null for an address', () => {
    expect(parseCoordinates('1 rue de la Paix, Paris')).toBeNull();
  });

  it('refuses coordinates out of range', () => {
    expect(() => parseCoordinates('91, 2')).toThrow(
      expect.objectContaining({ code: 'INVALID_COORDINATES' }),
    );
  });
});

describe('buildLocation', () => {
  it('builds a maps link for coordinates and addresses', () => {
    expect(buildLocation({ query: '48.8584, 2.2945' })).toBe(
      'https://www.google.com/maps/search/?api=1&query=48.8584%2C2.2945',
    );
    expect(buildLocation({ query: 'Café de Flore, Paris' })).toBe(
      'https://www.google.com/maps/search/?api=1&query=Caf%C3%A9%20de%20Flore%2C%20Paris',
    );
  });

  it('builds a geo URI on request', () => {
    expect(buildLocation({ query: '48.8584, 2.2945', format: 'geo' })).toBe('geo:48.8584,2.2945');
    expect(buildLocation({ query: 'Tour Eiffel', format: 'geo' })).toBe('geo:0,0?q=Tour%20Eiffel');
  });

  it('refuses an empty place', () => {
    expect(() => buildLocation({ query: '  ' })).toThrow(
      expect.objectContaining({ code: 'EMPTY_CONTENT' }),
    );
  });
});
