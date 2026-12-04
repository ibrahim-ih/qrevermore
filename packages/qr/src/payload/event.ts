import { QrError } from '../errors.ts';
import { escapeVCard, foldLine } from './vcard.ts';

export interface EventContent {
  title: string;
  /** Local date and time as typed in a datetime-local field ("2026-12-24T19:30"), or a date. */
  start: string;
  /** Same format; one hour after the start (or the next day for all-day events) when empty. */
  end?: string;
  allDay?: boolean;
  location?: string;
  description?: string;
}

const DATE_TIME = /^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2}))?$/;

/** Parses "YYYY-MM-DD" or "YYYY-MM-DDTHH:mm" as a wall-clock time (no time zone). */
function parse(value: string): Date | null {
  const match = DATE_TIME.exec(value.trim());
  if (!match) return null;
  const [, y, mo, d, h = '0', mi = '0'] = match;
  const date = new Date(Date.UTC(Number(y), Number(mo) - 1, Number(d), Number(h), Number(mi)));
  // Rejects 2026-02-30 and friends.
  return date.getUTCMonth() === Number(mo) - 1 && date.getUTCDate() === Number(d) ? date : null;
}

const pad = (n: number) => String(n).padStart(2, '0');
const day = (date: Date) =>
  `${date.getUTCFullYear()}${pad(date.getUTCMonth() + 1)}${pad(date.getUTCDate())}`;
const time = (date: Date) =>
  `${day(date)}T${pad(date.getUTCHours())}${pad(date.getUTCMinutes())}00`;

/**
 * An iCalendar VEVENT, the form iOS and Android cameras offer to add to the calendar. Times are
 * "floating" (no time zone): the event is at the printed time wherever the phone is, which is
 * what a poster means.
 */
export function buildEvent(event: EventContent): string {
  const title = event.title.trim();
  if (!title) throw new QrError('MISSING_TITLE', 'The event needs a title.');
  const start = parse(event.start);
  if (!start) throw new QrError('INVALID_DATE', 'The start date is missing or invalid.');
  let end = event.end?.trim() ? parse(event.end) : null;
  if (event.end?.trim() && !end) throw new QrError('INVALID_DATE', 'The end date is invalid.');
  if (!end) {
    end = new Date(start.getTime() + (event.allDay ? 24 : 1) * 3_600_000);
  } else if (event.allDay) {
    // DTEND of an all-day event is exclusive: the day after the last day.
    end = new Date(end.getTime() + 24 * 3_600_000);
  }
  if (end.getTime() <= start.getTime()) {
    throw new QrError('INVALID_DATE', 'The event must end after it starts.');
  }

  const lines = ['BEGIN:VEVENT', `SUMMARY:${escapeVCard(title)}`];
  if (event.allDay) {
    lines.push(`DTSTART;VALUE=DATE:${day(start)}`, `DTEND;VALUE=DATE:${day(end)}`);
  } else {
    lines.push(`DTSTART:${time(start)}`, `DTEND:${time(end)}`);
  }
  if (event.location?.trim()) lines.push(`LOCATION:${escapeVCard(event.location)}`);
  if (event.description?.trim()) lines.push(`DESCRIPTION:${escapeVCard(event.description)}`);
  lines.push('END:VEVENT');
  return lines.map(foldLine).join('\r\n');
}
