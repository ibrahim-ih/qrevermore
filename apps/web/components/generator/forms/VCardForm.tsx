import { useTranslations } from 'next-intl';
import type { InputHTMLAttributes } from 'react';

import type { FormValues } from '@/lib/generator/state.ts';

import { Field, inputClass, TextField } from './Field.tsx';
import type { FormProps } from './types.ts';

type Key = Exclude<keyof FormValues<'vcard'>, 'note'>;
type InputProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'value' | 'onChange' | 'className'>;

/** The fields in display order, with what helps browsers and mobile keyboards fill them. */
const PERSON: Array<[Key, InputProps]> = [
  ['firstName', { autoComplete: 'given-name' }],
  ['lastName', { autoComplete: 'family-name' }],
  ['organization', { autoComplete: 'organization' }],
  ['title', { autoComplete: 'organization-title' }],
  ['mobile', { type: 'tel', autoComplete: 'tel', dir: 'ltr' }],
  ['workPhone', { type: 'tel', autoComplete: 'off', dir: 'ltr' }],
  ['email', { type: 'email', autoComplete: 'email', dir: 'ltr' }],
  [
    'website',
    { type: 'text', inputMode: 'url', autoComplete: 'url', autoCapitalize: 'none', dir: 'ltr' },
  ],
];

const ADDRESS: Array<[Key, InputProps]> = [
  ['street', { autoComplete: 'street-address' }],
  ['postalCode', { autoComplete: 'postal-code' }],
  ['city', { autoComplete: 'address-level2' }],
  ['country', { autoComplete: 'country-name' }],
];

export function VCardForm({ values, onChange, onBlurField, errorFor }: FormProps<'vcard'>) {
  const t = useTranslations();
  const field = ([key, props]: [Key, InputProps]) => (
    <TextField
      key={key}
      className={key === 'street' ? 'sm:col-span-2' : undefined}
      label={t(`generator.vcard.${key}`)}
      error={errorFor(key)}
      value={values[key]}
      onValue={(value) => onChange({ [key]: value })}
      onBlur={() => onBlurField(key)}
      {...props}
    />
  );

  return (
    <div className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">{PERSON.map(field)}</div>
      <fieldset>
        <legend className="mb-3 text-sm font-semibold">{t('generator.vcard.address')}</legend>
        <div className="grid gap-4 sm:grid-cols-2">{ADDRESS.map(field)}</div>
      </fieldset>
      <Field label={t('generator.vcard.note')}>
        {({ id }) => (
          <textarea
            id={id}
            value={values.note}
            onChange={(event) => onChange({ note: event.target.value })}
            rows={3}
            className={`${inputClass} resize-y`}
          />
        )}
      </Field>
    </div>
  );
}
