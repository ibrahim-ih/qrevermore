import { useTranslations } from 'next-intl';

import { Field, inputClass } from './Field.tsx';
import type { FormProps } from './types.ts';

export function TextForm({ values, onChange, onBlurField, errorFor }: FormProps<'text'>) {
  const t = useTranslations();
  return (
    <Field label={t('generator.text.label')} error={errorFor('text')}>
      {({ id, describedBy, invalid }) => (
        <textarea
          id={id}
          value={values.text}
          onChange={(event) => onChange({ text: event.target.value })}
          onBlur={() => onBlurField('text')}
          aria-describedby={describedBy}
          aria-invalid={invalid || undefined}
          placeholder={t('generator.text.placeholder')}
          rows={5}
          className={`${inputClass} resize-y`}
        />
      )}
    </Field>
  );
}
