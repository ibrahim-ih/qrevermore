import { useTranslations } from 'next-intl';
import { useId, useState } from 'react';

import { normalizeHex } from '@/lib/generator/design.ts';

import { inputClass } from '../forms/Field.tsx';

interface ColorFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
}

/**
 * A color swatch (the native picker) and its hex code. The code only changes the design once it
 * is a complete color, so typing never breaks the preview.
 */
export function ColorField({ label, value, onChange }: ColorFieldProps) {
  const t = useTranslations();
  const id = useId();
  const [draft, setDraft] = useState<string | null>(null);

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={`${id}-picker`} className="text-sm font-medium">
        {label}
      </label>
      <div className="flex items-center gap-2">
        <input
          id={`${id}-picker`}
          type="color"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="h-11 w-12 shrink-0 cursor-pointer rounded-(--radius-input) border border-zinc-300 bg-white p-1 dark:border-zinc-700 dark:bg-zinc-900"
        />
        <input
          type="text"
          aria-label={t('generator.customize.colors.hex', { name: label })}
          value={draft ?? value}
          onChange={(event) => {
            setDraft(event.target.value);
            const color = normalizeHex(event.target.value);
            if (color) onChange(color);
          }}
          onBlur={() => setDraft(null)}
          maxLength={7}
          spellCheck={false}
          autoCapitalize="none"
          autoComplete="off"
          dir="ltr"
          className={`${inputClass} font-mono uppercase`}
        />
      </div>
    </div>
  );
}
