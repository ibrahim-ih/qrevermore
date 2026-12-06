import {
  DOT_STYLES,
  type DotStyle,
  encodeMatrix,
  EYE_STYLES,
  type EyeStyle,
  type ErrorCorrection,
  GRADIENT_ANGLES,
  GRADIENT_TYPES,
  MAX_CAPTION,
  type GradientAngle,
  type GradientType,
  MAX_QUIET_ZONE,
  MIN_QUIET_ZONE,
  PNG_SIZES,
  type PngSize,
  PRESETS,
  type QrContentType,
  renderSvg,
  scanContrast,
} from '@qrevermore/qr';
import { AlertTriangle, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';

import {
  type Design,
  type DesignPatch,
  dotColorsOf,
  errorCorrectionOf,
} from '@/lib/generator/design.ts';

import { Field, inputClass, TextField } from '../forms/Field.tsx';
import { ChoiceGroup } from './ChoiceGroup.tsx';
import { ColorField } from './ColorField.tsx';
import { FrameField } from './FrameField.tsx';
import { LogoField } from './LogoField.tsx';
import { SavedStyles, TemplateGallery } from './StyleLibrary.tsx';

/** One small code drawn in every preset for the gallery. */
const SAMPLE = encodeMatrix('https://qrevermore.com');
const THUMBNAILS = Object.fromEntries(
  PRESETS.map((preset) => [
    preset.id,
    `data:image/svg+xml;charset=utf-8,${encodeURIComponent(renderSvg(SAMPLE, { ...preset, quietZone: 2 }))}`,
  ]),
);

/** A second color that shows when a gradient is turned on: the eyes' color, or a dark blue. */
const gradientEndFor = (design: Design) =>
  design.eyeColor !== design.foreground
    ? design.eyeColor
    : design.foreground === '#1d4ed8'
      ? '#047857'
      : '#1d4ed8';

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
  /** What an empty caption shows: the link, the network name… */
  autoCaption: string;
}

/**
 * Design options: presets, colors, logo, shapes, advanced settings. Loaded when the panel is
 * first opened, so it stays out of the landing page's JavaScript.
 */
export default function CustomizePanel({
  design,
  type,
  onChange,
  onPreset,
  autoCaption,
}: CustomizePanelProps) {
  const t = useTranslations();
  // The weakest of the dots' colors (both ends of a gradient) is the one that counts.
  const contrast = dotColorsOf(design)
    .map((color) => scanContrast(color, design.background))
    .reduce((worst, c) => (c.ratio < worst.ratio || c.inverted ? c : worst));
  const ratio = contrast.ratio.toFixed(1);
  const gradient = design.gradient;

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

      <Section title={t('generator.customize.templates.title')}>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          {t('generator.customize.templates.hint')}
        </p>
        <TemplateGallery onChange={onChange} />
      </Section>

      <Section title={t('generator.customize.saved.title')}>
        <SavedStyles design={design} onChange={onChange} />
      </Section>

      <Section title={t('generator.customize.colors.title')}>
        <div className="grid gap-4 sm:grid-cols-2">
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
        </div>
        <label className="inline-flex min-h-11 cursor-pointer items-center gap-3 self-start text-sm font-medium">
          <input
            type="checkbox"
            checked={gradient !== null}
            onChange={(event) =>
              onChange({
                gradient: event.target.checked
                  ? { type: 'linear', color: gradientEndFor(design), angle: 45 }
                  : null,
              })
            }
            className="size-5 accent-accent"
          />
          {t('generator.customize.colors.gradient')}
        </label>
        {gradient && (
          <div className="flex flex-col gap-4 rounded-(--radius-input) border border-zinc-200 p-4 dark:border-zinc-800">
            <ColorField
              label={t('generator.customize.colors.gradientEnd')}
              value={gradient.color}
              onChange={(color) => onChange({ gradient: { ...gradient, color } })}
            />
            <ChoiceGroup<GradientType>
              legend={t('generator.customize.colors.gradientType')}
              name="qr-gradient-type"
              value={gradient.type}
              onChange={(type) => onChange({ gradient: { ...gradient, type } })}
              options={GRADIENT_TYPES.map((type) => ({
                value: type,
                label: t(`generator.customize.colors.gradientTypes.${type}`),
              }))}
            />
            {gradient.type === 'linear' && (
              <ChoiceGroup<`${GradientAngle}`>
                legend={t('generator.customize.colors.gradientAngle')}
                name="qr-gradient-angle"
                value={`${gradient.angle}`}
                onChange={(angle) =>
                  onChange({ gradient: { ...gradient, angle: Number(angle) as GradientAngle } })
                }
                options={GRADIENT_ANGLES.map((angle) => ({
                  value: `${angle}` as const,
                  label: t(`generator.customize.colors.gradientAngles.a${angle}`),
                  visual: (
                    <ArrowRight
                      className="size-4"
                      style={{ transform: `rotate(${angle}deg)` }}
                      aria-hidden="true"
                    />
                  ),
                }))}
              />
            )}
          </div>
        )}
        <div className="grid gap-4 sm:grid-cols-2">
          <ColorField
            label={t('generator.customize.colors.eyes')}
            value={design.eyeColor}
            onChange={(eyeColor) => onChange({ eyeColor })}
          />
          <ColorField
            label={t('generator.customize.colors.eyeCenters')}
            value={design.eyeInnerColor}
            onChange={(eyeInnerColor) => onChange({ eyeInnerColor })}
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

      <Section title={t('generator.customize.caption.title')}>
        <label className="inline-flex min-h-11 cursor-pointer items-center gap-3 self-start text-sm font-medium">
          <input
            type="checkbox"
            checked={design.caption !== null}
            onChange={(event) => onChange({ caption: event.target.checked ? { text: '' } : null })}
            className="size-5 accent-accent"
          />
          {t('generator.customize.caption.enable')}
        </label>
        {design.caption && (
          <TextField
            label={t('generator.customize.caption.text')}
            hint={t('generator.customize.caption.hint')}
            value={design.caption.text}
            placeholder={autoCaption}
            onValue={(text) => onChange({ caption: { text } })}
            maxLength={MAX_CAPTION}
          />
        )}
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
        <ChoiceGroup<EyeStyle>
          legend={t('generator.customize.shape.eyeCenters')}
          name="qr-eye-inner-style"
          value={design.eyeInnerStyle}
          onChange={(eyeInnerStyle) => onChange({ eyeInnerStyle })}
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
