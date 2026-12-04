import { CONTENT_TYPES, type QrContentType } from '@qrevermore/qr';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';

import { CloudNotice } from '@/components/CloudNotice.tsx';
import { Generator } from '@/components/generator/Generator.tsx';
import { JsonLd } from '@/components/JsonLd.tsx';
import { Faq } from '@/components/seo/Faq.tsx';
import { Section } from '@/components/seo/Prose.tsx';
import { GuideLinks } from '@/components/seo/GuideLinks.tsx';
import { TypeLinks } from '@/components/seo/TypeLinks.tsx';
import { typePage, typePages } from '@/content/types/index.ts';
import { LOCALE_CODES, type Locale } from '@/i18n/config.ts';
import { alternatesFor } from '@/lib/alternates.ts';
import { BRAND } from '@/lib/brand.ts';
import { breadcrumbs, faqPage, howTo, webApplication } from '@/lib/seo/jsonld.ts';

// Every type in every language, built at export time; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALE_CODES.flatMap((locale) => CONTENT_TYPES.map((type) => ({ locale, type })));
}

const isType = (value: string): value is QrContentType =>
  (CONTENT_TYPES as readonly string[]).includes(value);

export async function generateMetadata({
  params,
}: PageProps<'/[locale]/[type]'>): Promise<Metadata> {
  const { locale, type } = await params;
  if (!isType(type)) return {};
  const page = typePage(locale as Locale, type);
  const og = `/og/${type}.png`;
  return {
    title: page.title,
    description: page.description,
    alternates: alternatesFor(locale as Locale, `/${type}`),
    openGraph: {
      title: page.title,
      description: page.description,
      images: [{ url: og, width: 1200, height: 630, alt: page.h1 }],
    },
    twitter: { card: 'summary_large_image', images: [og] },
  };
}

/**
 * One page per content type (`/wifi`, `/fr/wifi`…): the generator preset to that type, then
 * answer-first copy that search engines and AI assistants can quote, readable without JavaScript.
 */
export default async function TypePageRoute({ params }: PageProps<'/[locale]/[type]'>) {
  const { locale: raw, type } = await params;
  if (!isType(type)) notFound();
  const locale = raw as Locale;
  setRequestLocale(locale);
  const t = await getTranslations();
  const page = typePage(locale, type);
  const { ui } = typePages(locale);
  const path = `/${type}`;

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-6 px-4 py-6 sm:py-10">
      <JsonLd
        data={[
          webApplication(locale, path, `${BRAND.name}: ${page.h1}`, page.description),
          howTo(page.how.title, page.how.steps, locale, path),
          faqPage(page.faq, locale),
          breadcrumbs(locale, [
            { name: ui.home, path: '/' },
            { name: page.name, path },
          ]),
        ]}
      />
      <div className="flex flex-col items-center gap-2 text-center">
        <h1 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">{page.h1}</h1>
        <p className="max-w-3xl text-pretty text-zinc-600 dark:text-zinc-400">{page.intro}</p>
        <p className="text-sm font-medium text-accent dark:text-accent-on-dark">
          {t('home.hero.free')}
        </p>
      </div>
      <Generator initialType={type} />
      <div className="mt-6 flex w-full max-w-3xl flex-col gap-10">
        <CloudNotice />
        <Section id="how" title={page.how.title}>
          <ol className="flex list-decimal flex-col gap-2 ps-5">
            {page.how.steps.map((step, i) => (
              <li key={step} id={`step-${i + 1}`}>
                {step}
              </li>
            ))}
          </ol>
        </Section>
        <Section id="tips" title={page.tips.title}>
          <ul className="flex list-disc flex-col gap-2 ps-5">
            {page.tips.items.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
        </Section>
        <Faq title={ui.faqTitle} items={page.faq} />
        <GuideLinks locale={locale} />
        <TypeLinks locale={locale} current={type} title={ui.otherTypes} />
      </div>
    </div>
  );
}
