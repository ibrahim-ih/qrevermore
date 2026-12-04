import { QrError } from '../errors.ts';

/**
 * `maps`: a Google Maps link, which opens the maps app on iPhone and Android. `geo`: a `geo:`
 * URI, which Android opens in the chosen maps app (iPhone cameras don't).
 */
export type LocationFormat = 'maps' | 'geo';

export interface LocationContent {
  /** An address or place name, or coordinates as "latitude, longitude". */
  query: string;
  format?: LocationFormat;
}

const COORDINATES = /^\s*(-?\d{1,3}(?:\.\d+)?)\s*[,;\s]\s*(-?\d{1,3}(?:\.\d+)?)\s*$/;

/** "48.8584, 2.2945" → [48.8584, 2.2945]; null when the text isn't a pair of numbers. */
export function parseCoordinates(query: string): [number, number] | null {
  const match = COORDINATES.exec(query);
  if (!match) return null;
  const lat = Number(match[1]);
  const lng = Number(match[2]);
  if (Math.abs(lat) > 90 || Math.abs(lng) > 180) {
    throw new QrError(
      'INVALID_COORDINATES',
      'Latitude is from -90 to 90, longitude from -180 to 180.',
    );
  }
  return [lat, lng];
}

export function buildLocation({ query, format = 'maps' }: LocationContent): string {
  const place = query.trim();
  if (!place) throw new QrError('EMPTY_CONTENT', 'The place is empty.');
  const coordinates = parseCoordinates(place);
  const target = coordinates ? `${coordinates[0]},${coordinates[1]}` : place;
  if (format === 'geo') {
    return coordinates ? `geo:${target}` : `geo:0,0?q=${encodeURIComponent(place)}`;
  }
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(target)}`;
}
