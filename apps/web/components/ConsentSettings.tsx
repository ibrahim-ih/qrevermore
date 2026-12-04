'use client';

import { resetConsent } from '@/lib/consent.ts';

/** Footer button that asks the analytics question again, to change or withdraw the answer. */
export function ConsentSettings({ label, className }: { label: string; className: string }) {
  return (
    <button type="button" className={className} onClick={resetConsent}>
      {label}
    </button>
  );
}
