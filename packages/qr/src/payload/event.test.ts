import { describe, expect, it } from 'vitest';

import { buildEvent } from './event.ts';

const lines = (event: string) => event.split('\r\n');

describe('buildEvent', () => {
  it('builds a VEVENT with floating times, an hour long by default', () => {
    expect(lines(buildEvent({ title: 'Soirée, jazz; live', start: '2026-12-24T19:30' }))).toEqual([
      'BEGIN:VEVENT',
      'SUMMARY:Soirée\\, jazz\\; live',
      'DTSTART:20261224T193000',
      'DTEND:20261224T203000',
      'END:VEVENT',
    ]);
  });

  it('keeps the end, the place and the description', () => {
    expect(
      lines(
        buildEvent({
          title: 'Open day',
          start: '2026-12-31T22:00',
          end: '2027-01-01T02:00',
          location: '1 rue de la Paix',
          description: 'Line 1\nLine 2',
        }),
      ),
    ).toEqual([
      'BEGIN:VEVENT',
      'SUMMARY:Open day',
      'DTSTART:20261231T220000',
      'DTEND:20270101T020000',
      'LOCATION:1 rue de la Paix',
      'DESCRIPTION:Line 1\\nLine 2',
      'END:VEVENT',
    ]);
  });

  it('writes all-day events as dates, the end being the day after the last day', () => {
    expect(
      lines(buildEvent({ title: 'Fair', start: '2026-06-01', end: '2026-06-03', allDay: true })),
    ).toEqual([
      'BEGIN:VEVENT',
      'SUMMARY:Fair',
      'DTSTART;VALUE=DATE:20260601',
      'DTEND;VALUE=DATE:20260604',
      'END:VEVENT',
    ]);
    expect(buildEvent({ title: 'Fair', start: '2026-06-01', allDay: true })).toContain(
      'DTEND;VALUE=DATE:20260602',
    );
  });

  it.each([
    [{ title: ' ', start: '2026-01-01T10:00' }, 'MISSING_TITLE'],
    [{ title: 'A', start: '' }, 'INVALID_DATE'],
    [{ title: 'A', start: '2026-02-30T10:00' }, 'INVALID_DATE'],
    [{ title: 'A', start: '2026-01-01T10:00', end: 'soon' }, 'INVALID_DATE'],
    [{ title: 'A', start: '2026-01-01T10:00', end: '2026-01-01T09:00' }, 'INVALID_DATE'],
  ])('refuses %o', (event, expected) => {
    expect(() => buildEvent(event)).toThrow(expect.objectContaining({ code: expected }));
  });
});
