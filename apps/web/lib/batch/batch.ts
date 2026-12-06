import type { QrContent } from '@qrevermore/qr';

import { generate, type GenerateResult } from '../generator/result.ts';
import { parseCsv } from './csv.ts';

/** Rows read from one file: enough for a menu, a shop's shelves or an event's badges. */
export const MAX_ROWS = 500;

/** Header names recognized in the first row, whatever the case. */
const CONTENT_HEADERS =
  /^(?:url|link|links|content|text|data|value|lien|contenu|texte|enlace|contenido|inhalt|conteúdo)$/i;
const NAME_HEADERS =
  /^(?:name|file|filename|file name|nom|fichier|nombre|archivo|dateiname|nome|arquivo)$/i;
const CAPTION_HEADERS =
  /^(?:caption|label|title|légende|titre|etiqueta|título|beschriftung|titel|legenda)$/i;

/** A link a person would type: a scheme, or a domain name with no spaces. */
const LOOKS_LIKE_URL = /^(?:https?:\/\/\S+|(?:[a-z0-9-]+\.)+[a-z]{2,}(?:[/?#]\S*)?)$/i;

export interface BatchRow {
  /** Line number in the file, from 1, for error messages. */
  line: number;
  /** File name without extension, unique in the batch. */
  name: string;
  /** Text under the code from the caption column, when there is one. */
  caption: string;
  result: GenerateResult;
}

export interface BatchPlan {
  rows: BatchRow[];
  /** True when the first row was column names. */
  header: boolean;
  /** Rows left out beyond MAX_ROWS. */
  skipped: number;
}

/** Lowercase ASCII file name from any text; empty when nothing usable is left. */
export function slug(text: string): string {
  return text
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/^https?:\/\//, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60)
    .replace(/-+$/, '');
}

/** A link becomes a URL code, anything else (Wi-Fi strings, vCards, text) a text code. */
export function contentOf(value: string): QrContent {
  const trimmed = value.trim();
  return LOOKS_LIKE_URL.test(trimmed)
    ? { type: 'url', url: trimmed }
    : { type: 'text', text: value.replace(/\r\n?/g, '\n') };
}

/** Reads a CSV (or a plain list, one item per line) into the codes to make. */
export function planBatch(text: string): BatchPlan {
  const table = parseCsv(text);
  const first = table[0] ?? [];
  const header = first.some(
    (cell) =>
      CONTENT_HEADERS.test(cell.trim()) ||
      NAME_HEADERS.test(cell.trim()) ||
      CAPTION_HEADERS.test(cell.trim()),
  );
  const find = (pattern: RegExp) => (header ? first.findIndex((c) => pattern.test(c.trim())) : -1);
  const contentColumn = Math.max(0, find(CONTENT_HEADERS));
  let nameColumn = find(NAME_HEADERS);
  const captionColumn = find(CAPTION_HEADERS);
  // Without names in the header, a second column is the file name.
  if (!header && first.length > 1) nameColumn = contentColumn === 0 ? 1 : 0;

  const body = header ? table.slice(1) : table;
  const used = new Set<string>();
  const rows = body.slice(0, MAX_ROWS).map((cells, index): BatchRow => {
    const line = index + (header ? 2 : 1);
    const value = cells[contentColumn] ?? '';
    const result = generate(contentOf(value), value.trim() === '');
    const base =
      slug(nameColumn >= 0 ? (cells[nameColumn] ?? '') : '') ||
      slug(value) ||
      `qr-${String(index + 1).padStart(3, '0')}`;
    let name = base;
    for (let n = 2; used.has(name); n++) name = `${base}-${n}`;
    used.add(name);
    return {
      line,
      name,
      caption: captionColumn >= 0 ? (cells[captionColumn] ?? '').trim() : '',
      result,
    };
  });
  return { rows, header, skipped: Math.max(0, body.length - MAX_ROWS) };
}
