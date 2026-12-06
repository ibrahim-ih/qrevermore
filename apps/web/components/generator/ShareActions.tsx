import { qrFileName, renderSvg, svgToPng } from '@qrevermore/qr';
import { Check, ClipboardCopy, Link2, Share2 } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { type ReactNode, useEffect, useState } from 'react';

import { type Design, svgOptionsOf } from '@/lib/generator/design.ts';
import type { GenerateResult } from '@/lib/generator/result.ts';
import { captionOf } from '@/lib/generator/subject.ts';
import { copyPng, sharePng, useShareSupport } from '@/lib/generator/share.ts';

type Action = 'copy' | 'share' | 'link';

interface ShareActionsProps {
  result: GenerateResult;
  latest: () => { result: GenerateResult; label: string; design: Design };
  /** Address of the current design (URL with its #d= fragment). */
  link: () => Promise<string>;
}

/** Copy the image, share it (phones) or copy a link to the design. Each only where supported. */
export function ShareActions({ result, latest, link }: ShareActionsProps) {
  const t = useTranslations();
  const support = useShareSupport();
  const [state, setState] = useState<{ action: Action; status: 'done' | 'error' } | null>(null);
  const ready = result.status === 'ready';

  useEffect(() => {
    if (state?.status !== 'done') return;
    const timer = setTimeout(() => setState(null), 2500);
    return () => clearTimeout(timer);
  }, [state]);

  if (!support.copy && !support.share && !support.link) return null;

  /** The PNG at the chosen size, made from what is typed right now. */
  function png() {
    const { result: current, label, design } = latest();
    if (current.status !== 'ready') return null;
    const svg = renderSvg(current.matrix, {
      ...svgOptionsOf(design, captionOf(current)),
      size: design.pngSize,
      label,
    });
    return { blob: svgToPng(svg, design.pngSize), name: qrFileName(current.content, 'png'), label };
  }

  async function act(action: Action) {
    try {
      if (action === 'link') {
        // Safari wants the clipboard write inside the click: hand it a promise of the text.
        if (
          typeof ClipboardItem !== 'undefined' &&
          typeof navigator.clipboard.write === 'function'
        ) {
          await navigator.clipboard.write([
            new ClipboardItem({
              'text/plain': link().then((url) => new Blob([url], { type: 'text/plain' })),
            }),
          ]);
        } else {
          await navigator.clipboard.writeText(await link());
        }
      } else {
        const image = png();
        if (!image) return;
        if (action === 'copy') await copyPng(image.blob);
        else if (!(await sharePng(await image.blob, image.name, image.label))) return;
      }
      setState({ action, status: 'done' });
    } catch {
      setState({ action, status: 'error' });
    }
  }

  const button = (action: Action, icon: ReactNode, label: string, done: string) => (
    <button
      type="button"
      onClick={() => void act(action)}
      disabled={!ready}
      className="inline-flex min-h-11 items-center gap-2 rounded-(--radius-input) px-3 text-sm font-medium text-zinc-700 hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-50 dark:text-zinc-300 dark:hover:bg-zinc-800"
    >
      {state?.action === action && state.status === 'done' ? (
        <Check
          className="size-4 text-accent motion-safe:animate-pop dark:text-accent-on-dark"
          aria-hidden="true"
        />
      ) : (
        icon
      )}
      {state?.action === action && state.status === 'done' ? done : label}
    </button>
  );

  return (
    <div className="flex flex-col items-center gap-1">
      <div className="flex flex-wrap justify-center gap-1">
        {support.share &&
          button(
            'share',
            <Share2 className="size-4" aria-hidden="true" />,
            t('generator.share.share'),
            t('generator.share.shared'),
          )}
        {support.copy &&
          button(
            'copy',
            <ClipboardCopy className="size-4" aria-hidden="true" />,
            t('generator.share.copy'),
            t('generator.share.copied'),
          )}
        {support.link &&
          button(
            'link',
            <Link2 className="size-4" aria-hidden="true" />,
            t('generator.share.link'),
            t('generator.share.linkCopied'),
          )}
      </div>
      <p aria-live="polite" className="text-center text-xs text-zinc-600 dark:text-zinc-400">
        {state?.status === 'error' ? (
          <span className="font-medium text-red-700 dark:text-red-300">
            {t('generator.share.error')}
          </span>
        ) : state?.action === 'link' && state.status === 'done' ? (
          t('generator.share.linkNote')
        ) : null}
      </p>
    </div>
  );
}
