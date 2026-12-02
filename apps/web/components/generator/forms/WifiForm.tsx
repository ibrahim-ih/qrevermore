import type { WifiSecurity } from '@qrevermore/qr';
import { Eye, EyeOff, Lock } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useState } from 'react';

import { Field, inputClass, TextField } from './Field.tsx';
import type { FormProps } from './types.ts';

/** Option label key suffix (`generator.wifi.security<Name>`) for each security value. */
const SECURITY: Array<{ value: WifiSecurity; name: 'Wpa' | 'Wep' | 'None' }> = [
  { value: 'WPA', name: 'Wpa' },
  { value: 'WEP', name: 'Wep' },
  { value: 'nopass', name: 'None' },
];

export function WifiForm({ values, onChange, onBlurField, errorFor }: FormProps<'wifi'>) {
  const t = useTranslations();
  const [showPassword, setShowPassword] = useState(false);
  const open = values.security === 'nopass';

  return (
    <div className="flex flex-col gap-4">
      <TextField
        label={t('generator.wifi.ssid')}
        error={errorFor('ssid')}
        value={values.ssid}
        onValue={(ssid) => onChange({ ssid })}
        onBlur={() => onBlurField('ssid')}
        autoComplete="off"
        autoCapitalize="none"
        autoCorrect="off"
        spellCheck={false}
      />
      <Field label={t('generator.wifi.security')}>
        {({ id }) => (
          <select
            id={id}
            value={values.security}
            onChange={(event) => onChange({ security: event.target.value as WifiSecurity })}
            className={inputClass}
          >
            {SECURITY.map(({ value, name }) => (
              <option key={value} value={value}>
                {t(`generator.wifi.security${name}`)}
              </option>
            ))}
          </select>
        )}
      </Field>
      {!open && (
        <Field label={t('generator.wifi.password')} error={errorFor('password')}>
          {({ id, describedBy, invalid }) => (
            <div className="relative">
              <input
                id={id}
                type={showPassword ? 'text' : 'password'}
                value={values.password}
                onChange={(event) => onChange({ password: event.target.value })}
                onBlur={() => onBlurField('password')}
                aria-describedby={describedBy}
                aria-invalid={invalid || undefined}
                autoComplete="off"
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck={false}
                dir="ltr"
                className={`${inputClass} pe-12`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((shown) => !shown)}
                aria-pressed={showPassword}
                aria-label={
                  showPassword ? t('generator.wifi.hidePassword') : t('generator.wifi.showPassword')
                }
                className="absolute inset-y-0 end-0 inline-flex w-11 items-center justify-center rounded-e-(--radius-input) text-zinc-600 hover:text-zinc-900 focus-visible:outline-2 focus-visible:outline-accent dark:text-zinc-400 dark:hover:text-zinc-100"
              >
                {showPassword ? (
                  <EyeOff className="size-5" aria-hidden="true" />
                ) : (
                  <Eye className="size-5" aria-hidden="true" />
                )}
              </button>
            </div>
          )}
        </Field>
      )}
      <label className="inline-flex min-h-11 cursor-pointer items-center gap-3 self-start text-sm font-medium">
        <input
          type="checkbox"
          checked={values.hidden}
          onChange={(event) => onChange({ hidden: event.target.checked })}
          className="size-5 accent-accent"
        />
        {t('generator.wifi.hidden')}
      </label>
      <p className="flex items-start gap-2 text-sm text-zinc-600 dark:text-zinc-400">
        <Lock className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
        {t('generator.wifi.privacy')}
      </p>
    </div>
  );
}
