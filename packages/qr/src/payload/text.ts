import { QrError } from '../errors.ts';

/** Plain text, encoded as typed (line breaks normalized to \n). Only all-blank text is refused. */
export function buildText(input: string): string {
  const value = input.replace(/\r\n?/g, '\n');
  if (!value.trim()) throw new QrError('EMPTY_CONTENT', 'The text is empty.');
  return value;
}
