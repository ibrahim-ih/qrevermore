import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';

import { CloudNotice } from '@/components/CloudNotice.tsx';
import { Generator } from '@/components/generator/Generator.tsx';
import { JsonLd } from '@/components/JsonLd.tsx';
import { Faq } from '@/components/seo/Faq.tsx';
import { Section } from '@/components/seo/Prose.tsx';
import { TypeLinks } from '@/components/seo/TypeLinks.tsx';
import { GuideLinks } from '@/components/seo/GuideLinks.tsx';
import { Link } from '@/i18n/navigation.ts';
import { typePages } from '@/content/types/index.ts';
import type { Locale } from '@/i18n/config.ts';
import { alternatesFor } from '@/lib/alternates.ts';
import { BRAND } from '@/lib/brand.ts';
import { faqPage, webApplication } from '@/lib/seo/jsonld.ts';

export async function generateMetadata({ params }: PageProps<'/[locale]'>): Promise<Metadata> {
  const { locale } = await params;
  return { alternates: alternatesFor(locale as Locale, '/') };
}

/**
 * The home page is the tool: headline, the tool, then short answer-first content that search
 * engines and AI answers can quote (how it works, FAQ), crawlable without JavaScript.
 */
const linkClass =
  'font-medium text-accent underline underline-offset-2 hover:no-underline dark:text-accent-on-dark';

export default async function HomePage({ params }: PageProps<'/[locale]'>) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  const t = await getTranslations();
  const steps = [t('home.how.step1'), t('home.how.step2'), t('home.how.step3')];
  const faq = [1, 2, 3, 4].map((n) => ({ q: t(`home.faq.q${n}`), a: t(`home.faq.a${n}`) }));

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-6 px-4 py-6 sm:py-10">
      <JsonLd
        data={[
          webApplication(locale as Locale, '/', BRAND.name, t('metadata.description')),
          faqPage(faq, locale as Locale),
        ]}
      />
      <div className="flex flex-col items-center gap-2 text-center">
        <h1 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
          {t('home.hero.title')}
        </h1>
        <p className="text-pretty text-zinc-600 dark:text-zinc-400">{t('home.hero.subtitle')}</p>
        <p className="text-sm font-medium text-accent dark:text-accent-on-dark">
          {t('home.hero.free')}
        </p>
      </div>
      <Generator />
      <div className="mt-6 flex w-full max-w-3xl flex-col gap-10">
        <CloudNotice />
        <Section id="why" title={t('home.why.title')}>
          <ul className="flex list-disc flex-col gap-2 ps-5">
            {[
              t('home.why.free'),
              t('home.why.forever'),
              t('home.why.private'),
              t('home.why.checked'),
            ].map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Section>
        <Section id="how-it-works" title={t('home.how.title')}>
          <ol className="flex list-decimal flex-col gap-2 ps-5">
            {steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </Section>
        <Section id="tools" title={t('home.tools.title')}>
          <ul className="flex list-disc flex-col gap-2 ps-5">
            {(['batch', 'reader'] as const).map((tool) => (
              <li key={tool}>
                {t.rich(`home.tools.${tool}`, {
                  link: (chunks) => (
                    <Link
                      href={tool === 'batch' ? '/batch' : '/qr-code-reader'}
                      className={linkClass}
                    >
                      {chunks}
                    </Link>
                  ),
                })}
              </li>
            ))}
            <li>{t('home.tools.print')}</li>
            <li>{t('home.tools.offline')}</li>
          </ul>
        </Section>
        <Faq title={t('home.faq.title')} items={faq} />
        <GuideLinks locale={locale as Locale} />
        <TypeLinks
          locale={locale as Locale}
          current="url"
          title={typePages(locale as Locale).ui.otherTypes}
        />
      </div>
    </div>
  );
}
