import type { LocationFormat } from '@qrevermore/qr';
import { useTranslations } from 'next-intl';

import { Field, inputClass, TextField } from './Field.tsx';
import type { FormProps } from './types.ts';

export function LocationForm({ values, onChange, onBlurField, errorFor }: FormProps<'location'>) {
  const t = useTranslations();
  return (
    <div className="flex flex-col gap-4">
      <TextField
        label={t('generator.location.query')}
        hint={t('generator.location.hint')}
        error={errorFor('query')}
        value={values.query}
        onValue={(query) => onChange({ query })}
        onBlur={() => onBlurField('query')}
        autoComplete="street-address"
        placeholder="48.8584, 2.2945"
      />
      <Field label={t('generator.location.format')}>
        {({ id }) => (
          <select
            id={id}
            value={values.format}
            onChange={(event) => onChange({ format: event.target.value as LocationFormat })}
            className={inputClass}
          >
            <option value="maps">{t('generator.location.formatMaps')}</option>
            <option value="geo">{t('generator.location.formatGeo')}</option>
          </select>
        )}
      </Field>
    </div>
  );
}

export function EventForm({ values, onChange, onBlurField, errorFor }: FormProps<'event'>) {
  const t = useTranslations();
  const kind = values.allDay ? 'date' : 'datetime-local';
  // Switching between date and date-time keeps the day.
  const convert = (value: string, allDay: boolean) =>
    !value ? value : allDay ? value.slice(0, 10) : value.length === 10 ? `${value}T09:00` : value;
  return (
    <div className="flex flex-col gap-4">
      <TextField
        label={t('generator.event.title')}
        error={errorFor('title')}
        value={values.title}
        onValue={(title) => onChange({ title })}
        onBlur={() => onBlurField('title')}
      />
      <label className="inline-flex min-h-11 cursor-pointer items-center gap-3 self-start text-sm font-medium">
        <input
          type="checkbox"
          checked={values.allDay}
          onChange={(event) =>
            onChange({
              allDay: event.target.checked,
              start: convert(values.start, event.target.checked),
              end: convert(values.end, event.target.checked),
            })
          }
          className="size-5 accent-accent"
        />
        {t('generator.event.allDay')}
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField
          label={t('generator.event.start')}
          error={errorFor('start')}
          value={values.start}
          onValue={(start) => onChange({ start })}
          onBlur={() => onBlurField('start')}
          type={kind}
          dir="ltr"
        />
        <TextField
          label={t('generator.event.end')}
          hint={t('generator.event.endHint')}
          value={values.end}
          onValue={(end) => onChange({ end })}
          type={kind}
          min={values.start || undefined}
          dir="ltr"
        />
      </div>
      <TextField
        label={t('generator.event.location')}
        value={values.location}
        onValue={(location) => onChange({ location })}
      />
      <Field label={t('generator.event.description')}>
        {({ id }) => (
          <textarea
            id={id}
            value={values.description}
            onChange={(event) => onChange({ description: event.target.value })}
            rows={3}
            className={`${inputClass} resize-y`}
          />
        )}
      </Field>
    </div>
  );
}
