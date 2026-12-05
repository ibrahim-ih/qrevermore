import { SOCIAL_NETWORKS, type SocialNetwork } from '@qrevermore/qr';
import { ExternalLink } from 'lucide-react';
import { useTranslations } from 'next-intl';

import { Field, inputClass, TextField } from './Field.tsx';
import type { FormProps } from './types.ts';

/** Google's tool that gives the Place ID of any business on the map. */
const PLACE_ID_FINDER =
  'https://developers.google.com/maps/documentation/javascript/examples/places-placeid-finder';

export function SocialForm({ values, onChange, onBlurField, errorFor }: FormProps<'social'>) {
  const t = useTranslations();
  return (
    <div className="flex flex-col gap-4">
      <Field label={t('generator.social.network')}>
        {({ id }) => (
          <select
            id={id}
            value={values.network}
            onChange={(event) => onChange({ network: event.target.value as SocialNetwork })}
            className={inputClass}
          >
            {SOCIAL_NETWORKS.map((network) => (
              <option key={network} value={network}>
                {t(`generator.social.networks.${network}`)}
              </option>
            ))}
          </select>
        )}
      </Field>
      <TextField
        label={t('generator.social.handle')}
        hint={t('generator.social.hint')}
        error={errorFor('handle')}
        value={values.handle}
        onValue={(handle) => onChange({ handle })}
        onBlur={() => onBlurField('handle')}
        autoCapitalize="none"
        autoCorrect="off"
        spellCheck={false}
        dir="ltr"
        placeholder="@username"
      />
    </div>
  );
}

export function ReviewForm({ values, onChange, onBlurField, errorFor }: FormProps<'review'>) {
  const t = useTranslations();
  return (
    <div className="flex flex-col gap-3">
      <TextField
        label={t('generator.review.placeId')}
        hint={t('generator.review.hint')}
        error={errorFor('placeId')}
        value={values.placeId}
        onValue={(placeId) => onChange({ placeId })}
        onBlur={() => onBlurField('placeId')}
        autoCapitalize="none"
        autoCorrect="off"
        spellCheck={false}
        dir="ltr"
        placeholder="ChIJ…"
      />
      <a
        href={PLACE_ID_FINDER}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-11 items-center gap-1.5 self-start text-sm font-medium underline underline-offset-2 hover:no-underline focus-visible:outline-2 focus-visible:outline-accent"
      >
        {t('generator.review.finder')}
        <ExternalLink className="size-4" aria-hidden="true" />
      </a>
    </div>
  );
}

export function SepaForm({ values, onChange, onBlurField, errorFor }: FormProps<'sepa'>) {
  const t = useTranslations();
  const field = (name: keyof typeof values) => ({
    error: errorFor(name),
    value: values[name],
    onValue: (value: string) => onChange({ [name]: value }),
    onBlur: () => onBlurField(name),
  });
  return (
    <div className="flex flex-col gap-4">
      <TextField label={t('generator.sepa.name')} autoComplete="name" {...field('name')} />
      <TextField
        label={t('generator.sepa.iban')}
        autoComplete="off"
        autoCapitalize="characters"
        spellCheck={false}
        dir="ltr"
        placeholder="FR76 3000 6000 0112 3456 7890 189"
        {...field('iban')}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField
          label={t('generator.sepa.bic')}
          hint={t('generator.sepa.bicHint')}
          autoComplete="off"
          autoCapitalize="characters"
          spellCheck={false}
          dir="ltr"
          {...field('bic')}
        />
        <TextField
          label={t('generator.sepa.amount')}
          hint={t('generator.sepa.amountHint')}
          inputMode="decimal"
          dir="ltr"
          placeholder="25.00"
          {...field('amount')}
        />
      </div>
      <TextField
        label={t('generator.sepa.reference')}
        hint={t('generator.sepa.referenceHint')}
        maxLength={140}
        {...field('reference')}
      />
    </div>
  );
}
