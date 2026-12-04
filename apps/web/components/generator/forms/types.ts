import type { QrContentType } from '@qrevermore/qr';

import type { FormValues } from '@/lib/generator/state.ts';

/** What every form gets: its values, a way to change them, and the error of a field (if any). */
export interface FormProps<T extends QrContentType> {
  values: FormValues<T>;
  onChange: (patch: Partial<FormValues<T>>) => void;
  /** Marks a field as visited: its error shows from then on. */
  onBlurField: (field: string) => void;
  errorFor: (field: string) => string | undefined;
}
