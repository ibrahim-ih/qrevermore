import {
  DOT_STYLES,
  type DotStyle,
  encodeMatrix,
  EYE_STYLES,
  type EyeStyle,
  type ErrorCorrection,
  MAX_QUIET_ZONE,
  MIN_QUIET_ZONE,
  PNG_SIZES,
  type PngSize,
  PRESETS,
  type QrContentType,
  renderSvg,
  scanContrast,
} from '@qrevermore/qr';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';

import { type Design, type DesignPatch, errorCorrectionOf } from '@/lib/generator/design.ts';

import { Field, inputClass } from '../forms/Field.tsx';
import { ChoiceGroup } from './ChoiceGroup.tsx';
import { ColorField } from './ColorField.tsx';
import { FrameField } from './FrameField.tsx';
import { LogoField } from './LogoField.tsx';

/** One small code drawn in every preset for the gallery. */
const SAMPLE = encodeMatrix('https://qrevermore.com');
const THUMBNAILS = Object.fromEntries(
  PRESETS.map((preset) => [
    preset.id,
    `data:image/svg+xml;charset=utf-8,${encodeURIComponent(renderSvg(SAMPLE, { ...preset, quietZone: 2 }))}`,
  ]),
);

const EC_LEVELS: ErrorCorrection[] = ['L', 'M', 'Q', 'H'];

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-4 border-t border-zinc-200 pt-5 first:border-0 first:pt-0 dark:border-zinc-800">
      <h3 className="text-base font-semibold">{title}</h3>
      {children}
    </section>
  );
}

interface CustomizePanelProps {
  design: Design;
  /** Content type: picks the frame's suggested call to action. */
  type: QrContentType;
  onChange: (patch: DesignPatch) => void;
  onPreset: (id: string) => void;
}

/**
 * Design options: presets, colors, logo, shapes, advanced settings. Loaded when the panel is
 * first opened, so it stays out of the landing page's JavaScript.
 */
export default function CustomizePanel({ design, type, onChange, onPreset }: CustomizePanelProps) {
  const t = useTranslations();
  const contrast = scanContrast(design.foreground, design.background);
  const ratio = contrast.ratio.toFixed(1);

  return (
    <div className="flex flex-col gap-6 pt-4" data-testid="customize-panel">
      <Section title={t('generator.customize.presets.title')}>
        <ChoiceGroup
          legend={t('generator.customize.presets.title')}
          name="qr-preset"
          tiles
          hideLegend
          value={design.preset}
          onChange={onPreset}
          options={PRESETS.map((preset) => ({
            value: preset.id,
            label: t(`generator.customize.presets.${preset.id}`),
            visual: (
              // eslint-disable-next-line @next/next/no-img-element -- a generated data URL
              <img
                src={THUMBNAILS[preset.id]}
                alt=""
                width={64}
                height={64}
                className="size-full rounded-sm"
              />
            ),
          }))}
        />
        {design.preset === null && (
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            {t('generator.customize.presets.custom')}
          </p>
        )}
      </Section>

      <Section title={t('generator.customize.colors.title')}>
        <div className="grid gap-4 sm:grid-cols-3">
          <ColorField
            label={t('generator.customize.colors.foreground')}
            value={design.foreground}
            onChange={(foreground) => onChange({ foreground })}
          />
          <ColorField
            label={t('generator.customize.colors.background')}
            value={design.background}
            onChange={(background) => onChange({ background })}
          />
          <ColorField
            label={t('generator.customize.colors.eyes')}
            value={design.eyeColor}
            onChange={(eyeColor) => onChange({ eyeColor })}
          />
        </div>
        <p
          aria-live="polite"
          data-testid="contrast"
          className={`flex items-start gap-2 text-sm ${
            contrast.level === 'good'
              ? 'text-zinc-700 dark:text-zinc-300'
              : 'font-medium text-amber-900 dark:text-amber-200'
          }`}
        >
          {contrast.level === 'good' ? (
            <CheckCircle2
              className="mt-0.5 size-4 shrink-0 text-accent dark:text-accent-on-dark"
              aria-hidden="true"
            />
          ) : (
            <AlertTriangle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          )}
          <span>
            {t(`generator.customize.contrast.${contrast.level}`, { ratio })}
            {contrast.inverted && (
              <span className="block">{t('generator.customize.contrast.inverted')}</span>
            )}
          </span>
        </p>
        <label className="inline-flex min-h-11 cursor-pointer items-center gap-3 self-start text-sm font-medium">
          <input
            type="checkbox"
            checked={design.transparent}
            onChange={(event) => onChange({ transparent: event.target.checked })}
            className="size-5 accent-accent"
          />
          {t('generator.customize.colors.transparent')}
        </label>
      </Section>

      <Section title={t('generator.customize.logo.title')}>
        <LogoField
          logo={design.logo}
          iconColor={design.foreground}
          onChange={(logo) => onChange({ logo })}
        />
      </Section>

      <Section title={t('generator.customize.frame.title')}>
        <FrameField design={design} type={type} onChange={onChange} />
      </Section>

      <Section title={t('generator.customize.shape.title')}>
        <ChoiceGroup<DotStyle>
          legend={t('generator.customize.shape.dots')}
          name="qr-dot-style"
          value={design.dotStyle}
          onChange={(dotStyle) => onChange({ dotStyle })}
          options={DOT_STYLES.map((style) => ({
            value: style,
            label: t(`generator.customize.shape.dotStyle.${style}`),
          }))}
        />
        <ChoiceGroup<EyeStyle>
          legend={t('generator.customize.shape.eyes')}
          name="qr-eye-style"
          value={design.eyeStyle}
          onChange={(eyeStyle) => onChange({ eyeStyle })}
          options={EYE_STYLES.map((style) => ({
            value: style,
            label: t(`generator.customize.shape.eyeStyle.${style}`),
          }))}
        />
      </Section>

      <Section title={t('generator.customize.advanced.title')}>
        <Field
          label={t('generator.customize.advanced.errorCorrection')}
          hint={t('generator.customize.advanced.ecHint')}
        >
          {({ id, describedBy }) => (
            <select
              id={id}
              aria-describedby={describedBy}
              value={design.errorCorrection}
              onChange={(event) =>
                onChange({ errorCorrection: event.target.value as Design['errorCorrection'] })
              }
              className={inputClass}
            >
              <option value="auto">
                {t('generator.customize.advanced.ecAuto', {
                  level: errorCorrectionOf({ ...design, errorCorrection: 'auto' }),
                })}
              </option>
              {EC_LEVELS.map((level) => (
                <option key={level} value={level}>
                  {t(`generator.customize.advanced.ec${level}`)}
                </option>
              ))}
            </select>
          )}
        </Field>
        <label className="flex flex-col gap-1 text-sm font-medium">
          <span className="flex justify-between">
            {t('generator.customize.advanced.quietZone')}
            <span className="font-normal text-zinc-600 tabular-nums dark:text-zinc-400">
              {t('generator.customize.advanced.quietZoneValue', { count: design.quietZone })}
            </span>
          </span>
          <input
            type="range"
            min={MIN_QUIET_ZONE}
            max={MAX_QUIET_ZONE}
            step={1}
            value={design.quietZone}
            onChange={(event) => onChange({ quietZone: Number(event.target.value) })}
            className="h-11 accent-accent"
          />
        </label>
        <Field label={t('generator.customize.advanced.pngSize')}>
          {({ id }) => (
            <select
              id={id}
              value={design.pngSize}
              onChange={(event) => onChange({ pngSize: Number(event.target.value) as PngSize })}
              className={inputClass}
            >
              {PNG_SIZES.map((size) => (
                <option key={size} value={size}>
                  {t('generator.customize.advanced.pngSizeValue', { size })}
                </option>
              ))}
            </select>
          )}
        </Field>
      </Section>
    </div>
  );
}
