'use client';

import {
  AlertTriangle,
  Camera,
  CameraOff,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  ImageUp,
  Loader2,
  QrCode,
  ShieldAlert,
} from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import {
  type DragEvent,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';

import type { Locale } from '@/i18n/config.ts';
import { localizedPath } from '@/lib/alternates.ts';
import { encodeDesign } from '@/lib/generator/link.ts';
import { INITIAL_STATE } from '@/lib/generator/state.ts';
import { analyze, type ReadResult } from '@/lib/reader/analyze.ts';

import { inputClass } from '../generator/forms/Field.tsx';

type Status =
  | { kind: 'idle' }
  | { kind: 'reading' }
  | { kind: 'camera' }
  | { kind: 'notFound' }
  | { kind: 'cameraError' }
  | { kind: 'done'; result: ReadResult };

const buttonClass =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-(--radius-input) px-4 font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-50';
const primaryClass = `${buttonClass} bg-accent text-white hover:bg-accent-hover`;
const secondaryClass = `${buttonClass} border border-zinc-300 bg-white hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:hover:bg-zinc-800`;

const noSubscribe = () => () => {};
/** Whether the browser can open a camera (false while rendering on the build machine). */
const hasCamera = () => Boolean(navigator.mediaDevices?.getUserMedia);

/** The generator, opened on a copy of the code: a link code, or the exact text otherwise. */
function generatorLink(locale: Locale, result: ReadResult, finalUrl?: string): string {
  const url = finalUrl ?? (result.durability.status === 'link' ? result.text.trim() : null);
  const state = url
    ? { ...INITIAL_STATE, type: 'url' as const, url: { url } }
    : { ...INITIAL_STATE, type: 'text' as const, text: { text: result.text } };
  return `${localizedPath(locale, '/')}${encodeDesign(state)}`;
}

/**
 * Reads any QR code on the device (image file, pasted screenshot or camera), shows what it
 * holds and whether it will keep working, and offers a static copy. Nothing is uploaded.
 */
export function QrReader() {
  const t = useTranslations();
  const locale = useLocale() as Locale;
  const inputId = useId();
  const [status, setStatus] = useState<Status>({ kind: 'idle' });
  const cameraAvailable = useSyncExternalStore(noSubscribe, hasCamera, () => false);
  const [dragging, setDragging] = useState(false);
  const [copied, setCopied] = useState(false);
  const [finalUrl, setFinalUrl] = useState('');
  const video = useRef<HTMLVideoElement>(null);
  const stream = useRef<MediaStream | null>(null);
  const resultHeading = useRef<HTMLHeadingElement>(null);

  const stopCamera = useCallback(() => {
    for (const track of stream.current?.getTracks() ?? []) track.stop();
    stream.current = null;
  }, []);

  useEffect(() => stopCamera, [stopCamera]);

  const show = useCallback((text: string | null) => {
    setCopied(false);
    setFinalUrl('');
    setStatus(text === null ? { kind: 'notFound' } : { kind: 'done', result: analyze(text) });
  }, []);

  useEffect(() => {
    if (status.kind === 'done') resultHeading.current?.focus();
  }, [status]);

  const readFile = useCallback(
    async (file: Blob) => {
      stopCamera();
      setStatus({ kind: 'reading' });
      try {
        const { decodeImageFile } = await import('@/lib/reader/decode.ts');
        show(await decodeImageFile(file));
      } catch {
        show(null);
      }
    },
    [show, stopCamera],
  );

  // A screenshot pasted anywhere on the page is read.
  useEffect(() => {
    const onPaste = (event: ClipboardEvent) => {
      const file = [...(event.clipboardData?.files ?? [])].find((f) => f.type.startsWith('image/'));
      if (!file) return;
      event.preventDefault();
      void readFile(file);
    };
    window.addEventListener('paste', onPaste);
    return () => window.removeEventListener('paste', onPaste);
  }, [readFile]);

  // While the camera runs, a few frames a second are read until a code is found.
  useEffect(() => {
    if (status.kind !== 'camera') return;
    let active = true;
    const timer = setInterval(async () => {
      if (!video.current) return;
      const { decodeVideoFrame } = await import('@/lib/reader/decode.ts');
      const text = await decodeVideoFrame(video.current);
      if (text !== null && active) {
        stopCamera();
        show(text);
      }
    }, 250);
    return () => {
      active = false;
      clearInterval(timer);
    };
  }, [status.kind, show, stopCamera]);

  async function startCamera() {
    try {
      const media = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' },
        audio: false,
      });
      stream.current = media;
      setStatus({ kind: 'camera' });
      requestAnimationFrame(() => {
        if (!video.current) return;
        video.current.srcObject = media;
        void video.current.play().catch(() => undefined);
      });
    } catch {
      stopCamera();
      setStatus({ kind: 'cameraError' });
    }
  }

  function onDrop(event: DragEvent) {
    event.preventDefault();
    setDragging(false);
    const file = [...event.dataTransfer.files].find((f) => f.type.startsWith('image/'));
    if (file) void readFile(file);
  }

  async function copy(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  const result = status.kind === 'done' ? status.result : null;
  const durability = result?.durability;
  const warn = durability?.status === 'dynamic' || durability?.status === 'shortener';

  return (
    <div className="flex w-full max-w-3xl flex-col gap-5" data-testid="qr-reader">
      {status.kind === 'camera' ? (
        <div className="flex flex-col items-center gap-3">
          <video
            ref={video}
            muted
            playsInline
            className="aspect-square w-full max-w-sm rounded-(--radius-card) bg-zinc-900 object-cover"
            aria-label={t('reader.tool.cameraHint')}
          />
          <p className="text-sm text-zinc-600 dark:text-zinc-400">{t('reader.tool.cameraHint')}</p>
          <button
            type="button"
            className={secondaryClass}
            onClick={() => {
              stopCamera();
              setStatus({ kind: 'idle' });
            }}
          >
            <CameraOff className="size-5" aria-hidden="true" />
            {t('reader.tool.stopCamera')}
          </button>
        </div>
      ) : (
        <div
          onDragOver={(event) => {
            event.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={onDrop}
          className={`flex flex-col items-center gap-4 rounded-(--radius-card) border-2 border-dashed px-4 py-8 text-center transition-colors ${
            dragging
              ? 'border-accent bg-emerald-50 dark:bg-emerald-950/30'
              : 'border-zinc-300 dark:border-zinc-700'
          }`}
        >
          <QrCode className="size-10 text-zinc-400" aria-hidden="true" />
          <p className="font-medium">{t('reader.tool.drop')}</p>
          <div className="flex flex-wrap justify-center gap-2">
            <label htmlFor={inputId} className={`${primaryClass} cursor-pointer`}>
              <ImageUp className="size-5" aria-hidden="true" />
              {t('reader.tool.choose')}
            </label>
            <input
              id={inputId}
              type="file"
              accept="image/*"
              className="sr-only"
              data-testid="reader-file"
              onChange={(event) => {
                const file = event.target.files?.[0];
                event.target.value = '';
                if (file) void readFile(file);
              }}
            />
            {cameraAvailable && (
              <button type="button" className={secondaryClass} onClick={startCamera}>
                <Camera className="size-5" aria-hidden="true" />
                {t('reader.tool.camera')}
              </button>
            )}
          </div>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">{t('reader.tool.paste')}</p>
        </div>
      )}

      <div aria-live="polite" className="flex flex-col gap-4">
        {status.kind === 'reading' && (
          <p className="flex items-center gap-2 text-sm">
            <Loader2 className="size-4 motion-safe:animate-spin" aria-hidden="true" />
            {t('reader.tool.reading')}
          </p>
        )}
        {status.kind === 'notFound' && (
          <p role="alert" className="font-medium text-amber-900 dark:text-amber-200">
            {t('reader.tool.notFound')}
          </p>
        )}
        {status.kind === 'cameraError' && (
          <p role="alert" className="font-medium text-amber-900 dark:text-amber-200">
            {t('reader.tool.cameraError')}
          </p>
        )}
        {result && durability && (
          <section
            className="flex flex-col gap-4 rounded-(--radius-card) bg-white p-5 shadow-(--shadow-card) ring-1 ring-zinc-900/5 dark:bg-zinc-900 dark:ring-white/10"
            data-testid="reader-result"
            data-durability={durability.status}
          >
            <h2 ref={resultHeading} tabIndex={-1} className="text-lg font-semibold outline-none">
              {t('reader.tool.resultTitle', { kind: t(`reader.tool.kinds.${result.kind}`) })}
            </h2>
            <p
              dir="auto"
              className="rounded-(--radius-input) bg-zinc-100 p-3 font-mono text-sm break-all whitespace-pre-wrap dark:bg-zinc-800"
              data-testid="reader-text"
            >
              {result.text}
            </p>
            <div className="flex flex-wrap gap-2">
              <button type="button" className={secondaryClass} onClick={() => copy(result.text)}>
                {copied ? (
                  <Check className="size-5" aria-hidden="true" />
                ) : (
                  <Copy className="size-5" aria-hidden="true" />
                )}
                {copied ? t('reader.tool.copied') : t('reader.tool.copy')}
              </button>
              {result.url && (
                <a
                  href={result.url}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className={secondaryClass}
                >
                  <ExternalLink className="size-5" aria-hidden="true" />
                  {t('reader.tool.open')}
                </a>
              )}
            </div>

            {result.safety.level !== 'ok' && (
              <div
                role="alert"
                data-testid="reader-safety"
                data-level={result.safety.level}
                className={`flex items-start gap-3 rounded-(--radius-input) p-4 ${
                  result.safety.level === 'danger'
                    ? 'bg-red-50 text-red-950 dark:bg-red-950/40 dark:text-red-100'
                    : 'bg-amber-50 text-amber-950 dark:bg-amber-950/40 dark:text-amber-100'
                }`}
              >
                <ShieldAlert className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
                <div className="flex flex-col gap-1">
                  <p className="font-semibold">{t(`reader.tool.safety.${result.safety.level}`)}</p>
                  <ul className="flex list-disc flex-col gap-1 ps-5 text-sm">
                    {result.safety.signs.map((sign) => (
                      <li key={sign}>
                        {t(`reader.tool.safety.signs.${sign}`, {
                          brand: result.safety.brand ?? '',
                        })}
                      </li>
                    ))}
                  </ul>
                  <p className="text-xs">{t('reader.tool.safety.note')}</p>
                </div>
              </div>
            )}

            <div
              className={`flex items-start gap-3 rounded-(--radius-input) p-4 ${
                warn
                  ? 'bg-amber-50 text-amber-950 dark:bg-amber-950/40 dark:text-amber-100'
                  : result.safety.level !== 'ok'
                    ? // Lasting doesn't make it safe: no reassuring green next to a phishing sign.
                      'bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-100'
                    : 'bg-emerald-50 text-emerald-950 dark:bg-emerald-950/40 dark:text-emerald-100'
              }`}
            >
              {warn ? (
                <AlertTriangle className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
              ) : result.safety.level !== 'ok' ? (
                <Clock className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
              ) : (
                <CheckCircle2 className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
              )}
              <div className="flex flex-col gap-1">
                <p className="font-semibold" data-testid="reader-verdict">
                  {t(`reader.tool.durability.${durability.status}.title`)}
                </p>
                <p className="text-sm">
                  {durability.status === 'dynamic' || durability.status === 'shortener'
                    ? t(`reader.tool.durability.${durability.status}.text`, {
                        service: durability.service,
                        host: durability.host,
                      })
                    : durability.status === 'link'
                      ? t('reader.tool.durability.link.text', { host: durability.host })
                      : t('reader.tool.durability.self-contained.text')}
                </p>
              </div>
            </div>

            {warn ? (
              <form
                className="flex flex-col gap-2"
                onSubmit={(event) => {
                  event.preventDefault();
                  if (finalUrl.trim())
                    window.location.assign(generatorLink(locale, result, finalUrl.trim()));
                }}
              >
                <label htmlFor={`${inputId}-final`} className="text-sm font-medium">
                  {t('reader.tool.finalUrl')}
                </label>
                <p
                  id={`${inputId}-final-hint`}
                  className="text-sm text-zinc-600 dark:text-zinc-400"
                >
                  {t('reader.tool.finalUrlHint')}
                </p>
                <div className="flex flex-col gap-2 sm:flex-row">
                  <input
                    id={`${inputId}-final`}
                    type="text"
                    inputMode="url"
                    dir="ltr"
                    autoComplete="off"
                    placeholder="https://"
                    aria-describedby={`${inputId}-final-hint`}
                    value={finalUrl}
                    onChange={(event) => setFinalUrl(event.target.value)}
                    className={inputClass}
                  />
                  <button type="submit" className={primaryClass} disabled={!finalUrl.trim()}>
                    {t('reader.tool.makeStatic')}
                  </button>
                </div>
              </form>
            ) : result.safety.level === 'danger' ? null : (
              // No copy offered of a link that looks like phishing.
              <a href={generatorLink(locale, result)} className={`${primaryClass} self-start`}>
                {t('reader.tool.makeCopy')}
              </a>
            )}
          </section>
        )}
      </div>
      <p className="text-center text-sm text-zinc-600 dark:text-zinc-400">
        {t('reader.tool.privacy')}
      </p>
    </div>
  );
}
