import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';

import { JsonLd } from '@/components/JsonLd.tsx';
import { QrReader } from '@/components/reader/QrReader.tsx';
import { Faq } from '@/components/seo/Faq.tsx';
import { GuideLinks } from '@/components/seo/GuideLinks.tsx';
import { Section } from '@/components/seo/Prose.tsx';
import { READER_PATH, readerPage } from '@/content/reader/index.ts';
import type { Locale } from '@/i18n/config.ts';
import { alternatesFor } from '@/lib/alternates.ts';
import { BRAND } from '@/lib/brand.ts';
import { breadcrumbs, faqPage, howTo, webApplication } from '@/lib/seo/jsonld.ts';

export async function generateMetadata({
  params,
}: PageProps<'/[locale]/qr-code-reader'>): Promise<Metadata> {
  const { locale } = await params;
  const page = readerPage(locale as Locale);
  return {
    title: page.title,
    description: page.description,
    alternates: alternatesFor(locale as Locale, READER_PATH),
    openGraph: { title: page.title, description: page.description },
  };
}

/**
 * `/qr-code-reader`: reads a QR code on the device and tells whether it will keep working
 * (dynamic-code redirectors, link shorteners), then offers a static replacement.
 */
export default async function ReaderPageRoute({ params }: PageProps<'/[locale]/qr-code-reader'>) {
  const { locale: raw } = await params;
  const locale = raw as Locale;
  setRequestLocale(locale);
  const page = readerPage(locale);

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-6 px-4 py-6 sm:py-10">
      <JsonLd
        data={[
          webApplication(locale, READER_PATH, `${BRAND.name}: ${page.h1}`, page.description),
          howTo(page.how.title, page.how.steps, locale, READER_PATH),
          faqPage(page.faq, locale),
          breadcrumbs(locale, [
            { name: page.home, path: '/' },
            { name: page.name, path: READER_PATH },
          ]),
        ]}
      />
      <div className="flex flex-col items-center gap-2 text-center">
        <h1 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">{page.h1}</h1>
        <p className="max-w-3xl text-pretty text-zinc-600 dark:text-zinc-400">{page.intro}</p>
      </div>
      <QrReader />
      <div className="mt-6 flex w-full max-w-3xl flex-col gap-10">
        <Section id="how" title={page.how.title}>
          <ol className="flex list-decimal flex-col gap-2 ps-5">
            {page.how.steps.map((step, i) => (
              <li key={step} id={`step-${i + 1}`}>
                {step}
              </li>
            ))}
          </ol>
        </Section>
        <Section id="expiry" title={page.expiry.title}>
          {page.expiry.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </Section>
        <Faq title={page.faqTitle} items={page.faq} />
        <GuideLinks locale={locale} />
      </div>
    </div>
  );
}
