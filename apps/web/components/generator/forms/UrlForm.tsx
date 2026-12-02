import { useTranslations } from 'next-intl';

import { TextField } from './Field.tsx';
import type { FormProps } from './types.ts';

export function UrlForm({ values, onChange, onBlurField, errorFor }: FormProps<'url'>) {
  const t = useTranslations();
  return (
    <TextField
      label={t('generator.url.label')}
      hint={t('generator.url.hint')}
      error={errorFor('url')}
      value={values.url}
      onValue={(url) => onChange({ url })}
      onBlur={() => onBlurField('url')}
      type="text"
      inputMode="url"
      autoComplete="url"
      autoCapitalize="none"
      autoCorrect="off"
      spellCheck={false}
      dir="ltr"
      placeholder={t('generator.url.placeholder')}
    />
  );
}
