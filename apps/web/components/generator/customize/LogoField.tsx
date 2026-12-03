import { MAX_LOGO_SIZE, MIN_LOGO_SIZE } from '@qrevermore/qr';
import {
  Camera,
  Heart,
  ImagePlus,
  type LucideIcon,
  Mail,
  MapPin,
  Phone,
  ShoppingBag,
  Trash2,
  UtensilsCrossed,
  Wifi,
} from 'lucide-react';
import { useTranslations } from 'next-intl';
import { type DragEvent, useId, useRef, useState } from 'react';

import { type DesignLogo, newLogo } from '@/lib/generator/design.ts';
import {
  LOGO_TYPES,
  type LogoError,
  LogoFileError,
  rasterizeLogo,
  svgElementToBlob,
} from '@/lib/generator/logo.ts';

/** Generic icons only: no brand logos. */
const ICONS: Array<[string, LucideIcon]> = [
  ['wifi', Wifi],
  ['menu', UtensilsCrossed],
  ['phone', Phone],
  ['mail', Mail],
  ['location', MapPin],
  ['camera', Camera],
  ['shop', ShoppingBag],
  ['heart', Heart],
];

interface LogoFieldProps {
  logo: DesignLogo | null;
  /** Color of the built-in icons (the dots' color). */
  iconColor: string;
  onChange: (logo: DesignLogo | null) => void;
}

/** Add a logo (file, drop or built-in icon), then size it, plate it or remove it. */
export function LogoField({ logo, iconColor, onChange }: LogoFieldProps) {
  const t = useTranslations();
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<LogoError | null>(null);
  const [dragging, setDragging] = useState(false);

  async function takeLogo(source: Blob, name: string) {
    setError(null);
    try {
      const src = await rasterizeLogo(source);
      onChange(logo ? { ...logo, src, name } : newLogo(src, name));
    } catch (failure) {
      setError(failure instanceof LogoFileError ? failure.reason : 'unreadable');
    }
  }

  function drop(event: DragEvent) {
    event.preventDefault();
    setDragging(false);
    const file = event.dataTransfer.files[0];
    if (file) void takeLogo(file, file.name);
  }

  return (
    <div className="flex flex-col gap-4">
      <div
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={drop}
        className={`flex flex-col items-center gap-2 rounded-(--radius-input) border-2 border-dashed p-4 text-center ${
          dragging
            ? 'border-accent bg-accent-soft dark:bg-zinc-800'
            : 'border-zinc-300 dark:border-zinc-700'
        }`}
      >
        <button
          type="button"
          onClick={() => input.current?.click()}
          className="inline-flex min-h-11 items-center gap-2 rounded-(--radius-input) border border-zinc-300 bg-white px-4 font-medium hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent dark:border-zinc-700 dark:bg-zinc-900 dark:hover:bg-zinc-800"
        >
          <ImagePlus className="size-5" aria-hidden="true" />
          {t('generator.customize.logo.add')}
        </button>
        <input
          ref={input}
          id={`${id}-file`}
          type="file"
          accept={LOGO_TYPES.join(',')}
          className="sr-only"
          tabIndex={-1}
          aria-hidden="true"
          onChange={(event) => {
            const file = event.target.files?.[0];
            if (file) void takeLogo(file, file.name);
            event.target.value = '';
          }}
          data-testid="logo-file"
        />
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          {t('generator.customize.logo.drop')}
          <span className="block text-xs">{t('generator.customize.logo.formats')}</span>
        </p>
      </div>
      {error && (
        <p role="alert" className="text-sm font-medium text-red-700 dark:text-red-300">
          {t(`generator.customize.logo.errors.${error}`)}
        </p>
      )}

      <fieldset>
        <legend className="mb-2 text-sm font-medium">{t('generator.customize.logo.icons')}</legend>
        <div className="flex flex-wrap gap-2">
          {ICONS.map(([key, Icon]) => (
            <button
              key={key}
              type="button"
              aria-label={t(`generator.customize.logo.icon.${key}`)}
              aria-pressed={logo?.name === `icon:${key}`}
              onClick={(event) => {
                const svg = event.currentTarget.querySelector('svg');
                if (svg) void takeLogo(svgElementToBlob(svg, iconColor), `icon:${key}`);
              }}
              className="inline-flex size-11 items-center justify-center rounded-(--radius-input) border border-zinc-300 bg-white hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent aria-pressed:border-accent aria-pressed:ring-2 aria-pressed:ring-accent dark:border-zinc-700 dark:bg-zinc-900 dark:hover:bg-zinc-800"
            >
              <Icon className="size-5" aria-hidden="true" />
            </button>
          ))}
        </div>
      </fieldset>

      {logo && (
        <div className="flex flex-col gap-3 rounded-(--radius-input) bg-zinc-50 p-3 dark:bg-zinc-900">
          <div className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element -- a local data URL */}
            <img
              src={logo.src}
              alt=""
              className="size-12 rounded-md bg-white object-contain p-1 ring-1 ring-zinc-200 dark:ring-zinc-700"
            />
            <p className="min-w-0 flex-1 truncate text-sm">
              {t('generator.customize.logo.current', {
                name: logo.name.startsWith('icon:')
                  ? t(`generator.customize.logo.icon.${logo.name.slice(5)}`)
                  : logo.name,
              })}
            </p>
            <button
              type="button"
              onClick={() => onChange(null)}
              aria-label={t('generator.customize.logo.remove')}
              className="inline-flex size-11 items-center justify-center rounded-(--radius-input) text-zinc-600 hover:bg-zinc-200 hover:text-zinc-900 focus-visible:outline-2 focus-visible:outline-accent dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
            >
              <Trash2 className="size-5" aria-hidden="true" />
            </button>
          </div>
          <label className="flex flex-col gap-1 text-sm font-medium">
            <span className="flex justify-between">
              {t('generator.customize.logo.size')}
              <span className="font-normal text-zinc-600 tabular-nums dark:text-zinc-400">
                {Math.round(logo.size * 100)} %
              </span>
            </span>
            <input
              type="range"
              min={MIN_LOGO_SIZE * 100}
              max={MAX_LOGO_SIZE * 100}
              step={1}
              value={Math.round(logo.size * 100)}
              onChange={(event) => onChange({ ...logo, size: Number(event.target.value) / 100 })}
              className="h-11 accent-accent"
            />
          </label>
          <label className="inline-flex min-h-11 cursor-pointer items-center gap-3 text-sm font-medium">
            <input
              type="checkbox"
              checked={logo.plate}
              onChange={(event) => onChange({ ...logo, plate: event.target.checked })}
              className="size-5 accent-accent"
            />
            {t('generator.customize.logo.plate')}
          </label>
        </div>
      )}
    </div>
  );
}
