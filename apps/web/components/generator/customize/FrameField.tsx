import { MAX_FRAME_TEXT, type QrContentType } from '@qrevermore/qr';
import { useTranslations } from 'next-intl';

import type { Design, DesignPatch } from '@/lib/generator/design.ts';

import { Field, inputClass, TextField } from '../forms/Field.tsx';
import { ColorField } from './ColorField.tsx';

const CTAS = [
  'scanMe',
  'menu',
  'wifi',
  'contact',
  'event',
  'call',
  'follow',
  'review',
  'pay',
  'shop',
  'listing',
  'book',
] as const;
type Cta = (typeof CTAS)[number];

/** The call to action that fits the content best, used when the frame is turned on. */
const SUGGESTED: Partial<Record<QrContentType, Cta>> = {
  wifi: 'wifi',
  vcard: 'contact',
  event: 'event',
  phone: 'call',
  whatsapp: 'call',
  social: 'follow',
  review: 'review',
  sepa: 'pay',
};

interface FrameFieldProps {
  design: Design;
  type: QrContentType;
  onChange: (patch: DesignPatch) => void;
}

/** A frame around the code with a short call to action, picked from suggestions or typed. */
export function FrameField({ design, type, onChange }: FrameFieldProps) {
  const t = useTranslations();
  const frame = design.frame;
  const cta = (id: Cta) => t(`generator.customize.frame.cta.${id}`);
  const current = CTAS.find((id) => frame?.text === cta(id)) ?? 'custom';

  return (
    <div className="flex flex-col gap-4">
      <label className="inline-flex min-h-11 cursor-pointer items-center gap-3 self-start text-sm font-medium">
        <input
          type="checkbox"
          checked={frame !== null}
          onChange={(event) =>
            onChange({
              frame: event.target.checked
                ? { text: cta(SUGGESTED[type] ?? 'scanMe'), color: null }
                : null,
            })
          }
          className="size-5 accent-accent"
        />
        {t('generator.customize.frame.enable')}
      </label>
      {frame && (
        <>
          <Field label={t('generator.customize.frame.suggestions')}>
            {({ id }) => (
              <select
                id={id}
                value={current}
                onChange={(event) => {
                  const value = event.target.value as Cta | 'custom';
                  if (value !== 'custom') onChange({ frame: { ...frame, text: cta(value) } });
                }}
                className={inputClass}
              >
                {CTAS.map((id) => (
                  <option key={id} value={id}>
                    {cta(id)}
                  </option>
                ))}
                <option value="custom">{t('generator.customize.frame.custom')}</option>
              </select>
            )}
          </Field>
          <TextField
            label={t('generator.customize.frame.text')}
            value={frame.text}
            onValue={(text) => onChange({ frame: { ...frame, text } })}
            maxLength={MAX_FRAME_TEXT}
          />
          <ColorField
            label={t('generator.customize.frame.color')}
            value={frame.color ?? design.foreground}
            onChange={(color) => onChange({ frame: { ...frame, color } })}
          />
        </>
      )}
    </div>
  );
}
