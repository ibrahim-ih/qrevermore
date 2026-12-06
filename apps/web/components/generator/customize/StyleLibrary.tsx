import { encodeMatrix, renderSvg, TEMPLATES, type Template } from '@qrevermore/qr';
import { BookmarkPlus, X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useState } from 'react';

import { type Design, type DesignPatch, svgOptionsOf } from '@/lib/generator/design.ts';
import {
  addStyle,
  loadStyles,
  MAX_STYLES,
  removeStyle,
  type SavedStyle,
  storeStyles,
} from '@/lib/generator/styles.ts';

/** One small code drawn in every template and saved style. */
const SAMPLE = encodeMatrix('https://qrevermore.com');

const thumbnail = (design: Design) =>
  `data:image/svg+xml;charset=utf-8,${encodeURIComponent(
    renderSvg(SAMPLE, {
      ...svgOptionsOf(design),
      quietZone: 2,
      caption: null,
      // The frame's outline only: its text would be too small to read.
      frame: design.frame
        ? { text: '', ...(design.frame.color ? { color: design.frame.color } : {}) }
        : null,
    }),
  )}`;

const TEMPLATE_THUMBNAILS = Object.fromEntries(
  TEMPLATES.map((template) => [
    template.id,
    `data:image/svg+xml;charset=utf-8,${encodeURIComponent(
      renderSvg(SAMPLE, {
        ...template,
        quietZone: 2,
        frame: { text: '', color: template.eyeColor },
      }),
    )}`,
  ]),
);

const tileClass =
  'flex w-full cursor-pointer flex-col items-center gap-1 rounded-(--radius-input) border border-zinc-300 bg-white p-1.5 pb-1 text-xs font-medium hover:bg-zinc-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent dark:border-zinc-700 dark:bg-zinc-900 dark:hover:bg-zinc-800';

/** The design patch a template applies: its look and a frame with its call to action. */
export function templatePatch(template: Template, cta: string): DesignPatch {
  return {
    foreground: template.foreground,
    background: template.background,
    transparent: false,
    gradient: null,
    eyeColor: template.eyeColor,
    eyeInnerColor: template.eyeColor,
    dotStyle: template.dotStyle,
    eyeStyle: template.eyeStyle,
    eyeInnerStyle: template.eyeStyle,
    frame: { text: cta, color: template.eyeColor },
  };
}

/** Ready-made designs for a trade, in one click. */
export function TemplateGallery({ onChange }: { onChange: (patch: DesignPatch) => void }) {
  const t = useTranslations();
  return (
    <ul className="grid grid-cols-4 gap-2">
      {TEMPLATES.map((template) => (
        <li key={template.id}>
          <button
            type="button"
            className={tileClass}
            onClick={() =>
              onChange(templatePatch(template, t(`generator.customize.frame.cta.${template.cta}`)))
            }
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- a generated data URL */}
            <img
              src={TEMPLATE_THUMBNAILS[template.id]}
              alt=""
              width={64}
              height={72}
              className="h-auto w-full rounded-sm"
            />
            {t(`generator.customize.templates.${template.id}`)}
          </button>
        </li>
      ))}
    </ul>
  );
}

/** The user's own styles, kept on the device (localStorage): save the current design, reuse it. */
export function SavedStyles({
  design,
  onChange,
}: {
  design: Design;
  onChange: (patch: DesignPatch) => void;
}) {
  const t = useTranslations();
  // The panel is only rendered in the browser (loaded with ssr: false): storage is there.
  const [styles, setStyles] = useState<SavedStyle[]>(loadStyles);
  const [failed, setFailed] = useState(false);

  function update(next: SavedStyle[]) {
    const ok = storeStyles(next);
    setFailed(!ok);
    if (ok) setStyles(next);
  }

  return (
    <div className="flex flex-col gap-3">
      {styles.length > 0 && (
        <ul className="grid grid-cols-4 gap-2">
          {styles.map((style) => {
            const name = t('generator.customize.saved.name', { number: style.number });
            return (
              <li key={style.id} className="relative">
                <button
                  type="button"
                  className={tileClass}
                  onClick={() => {
                    const { preset: _preset, pngSize: _pngSize, ...look } = style.design;
                    onChange(look);
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element -- a generated data URL */}
                  <img
                    src={thumbnail(style.design)}
                    alt=""
                    width={64}
                    height={64}
                    className="h-auto w-full rounded-sm"
                  />
                  {name}
                </button>
                <button
                  type="button"
                  onClick={() => update(removeStyle(styles, style.id))}
                  aria-label={t('generator.customize.saved.remove', { name })}
                  title={t('generator.customize.saved.remove', { name })}
                  className="absolute -end-2 -top-2 inline-flex size-7 items-center justify-center rounded-full border border-zinc-300 bg-white shadow-sm hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-accent dark:border-zinc-700 dark:bg-zinc-900 dark:hover:bg-zinc-800"
                >
                  <X className="size-4" aria-hidden="true" />
                </button>
              </li>
            );
          })}
        </ul>
      )}
      <button
        type="button"
        onClick={() => update(addStyle(styles, design, crypto.randomUUID()))}
        className="inline-flex min-h-11 items-center gap-2 self-start rounded-(--radius-input) border border-zinc-300 bg-white px-4 text-sm font-semibold hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent dark:border-zinc-700 dark:bg-zinc-900 dark:hover:bg-zinc-800"
      >
        <BookmarkPlus className="size-5" aria-hidden="true" />
        {t('generator.customize.saved.save')}
      </button>
      <p aria-live="polite" className="text-sm text-zinc-600 dark:text-zinc-400">
        {failed
          ? t('generator.customize.saved.failed')
          : t('generator.customize.saved.hint', { max: MAX_STYLES })}
      </p>
    </div>
  );
}
