import { useTranslations } from 'next-intl';

import { Field, inputClass, TextField } from './Field.tsx';
import type { FormProps } from './types.ts';

/** Props for the phone number field shared by SMS, phone and WhatsApp. */
const numberInput = { type: 'tel', autoComplete: 'tel', inputMode: 'tel', dir: 'ltr' } as const;

function MessageField({
  value,
  onChange,
  label,
}: {
  value: string;
  onChange: (value: string) => void;
  label: string;
}) {
  return (
    <Field label={label}>
      {({ id }) => (
        <textarea
          id={id}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          rows={3}
          className={`${inputClass} resize-y`}
        />
      )}
    </Field>
  );
}

export function EmailForm({ values, onChange, onBlurField, errorFor }: FormProps<'email'>) {
  const t = useTranslations();
  return (
    <div className="flex flex-col gap-4">
      <TextField
        label={t('generator.email.to')}
        error={errorFor('to')}
        value={values.to}
        onValue={(to) => onChange({ to })}
        onBlur={() => onBlurField('to')}
        type="email"
        autoComplete="email"
        dir="ltr"
        placeholder="hello@example.com"
      />
      <TextField
        label={t('generator.email.subject')}
        value={values.subject}
        onValue={(subject) => onChange({ subject })}
      />
      <MessageField
        label={t('generator.email.body')}
        value={values.body}
        onChange={(body) => onChange({ body })}
      />
    </div>
  );
}

export function SmsForm({ values, onChange, onBlurField, errorFor }: FormProps<'sms'>) {
  const t = useTranslations();
  return (
    <div className="flex flex-col gap-4">
      <TextField
        label={t('generator.phone.number')}
        error={errorFor('number')}
        value={values.number}
        onValue={(number) => onChange({ number })}
        onBlur={() => onBlurField('number')}
        {...numberInput}
      />
      <MessageField
        label={t('generator.sms.message')}
        value={values.message}
        onChange={(message) => onChange({ message })}
      />
    </div>
  );
}

export function PhoneForm({ values, onChange, onBlurField, errorFor }: FormProps<'phone'>) {
  const t = useTranslations();
  return (
    <TextField
      label={t('generator.phone.number')}
      error={errorFor('number')}
      value={values.number}
      onValue={(number) => onChange({ number })}
      onBlur={() => onBlurField('number')}
      {...numberInput}
    />
  );
}

export function WhatsAppForm({ values, onChange, onBlurField, errorFor }: FormProps<'whatsapp'>) {
  const t = useTranslations();
  return (
    <div className="flex flex-col gap-4">
      <TextField
        label={t('generator.phone.number')}
        hint={t('generator.whatsapp.hint')}
        error={errorFor('number')}
        value={values.number}
        onValue={(number) => onChange({ number })}
        onBlur={() => onBlurField('number')}
        placeholder="+33 6 12 34 56 78"
        {...numberInput}
      />
      <MessageField
        label={t('generator.sms.message')}
        value={values.message}
        onChange={(message) => onChange({ message })}
      />
    </div>
  );
}
