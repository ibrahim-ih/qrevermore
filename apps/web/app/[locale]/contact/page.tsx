import { Bug, Mail } from 'lucide-react';
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';

import { JsonLd } from '@/components/JsonLd.tsx';
import { Section } from '@/components/seo/Prose.tsx';
import type { Locale } from '@/i18n/config.ts';
import { alternatesFor } from '@/lib/alternates.ts';
import { BRAND } from '@/lib/brand.ts';
import { absoluteUrl } from '@/lib/seo/jsonld.ts';

export async function generateMetadata({
  params,
}: PageProps<'/[locale]/contact'>): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale });
  return {
    title: t('contact.title'),
    description: t('contact.description'),
    alternates: alternatesFor(locale as Locale, '/contact'),
  };
}

const buttonClass =
  'inline-flex min-h-11 items-center gap-2 self-start rounded-(--radius-input) px-4 font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent';

/** `/contact`: how to reach the publisher. No form: v1 has no server, email does the job. */
export default async function ContactPage({ params }: PageProps<'/[locale]/contact'>) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  const t = await getTranslations();
  const issues = `${BRAND.repository}/issues`;

  return (
    <article className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-4 py-8 sm:py-12">
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'ContactPage',
          name: t('contact.title'),
          url: absoluteUrl(locale as Locale, '/contact'),
          inLanguage: locale,
          mainEntity: {
            '@type': 'Organization',
            name: BRAND.name,
            email: BRAND.email,
            url: absoluteUrl(locale as Locale, '/'),
          },
        }}
      />
      <header className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">{t('contact.h1')}</h1>
        <p className="text-pretty text-zinc-600 dark:text-zinc-400">{t('contact.intro')}</p>
      </header>
      <Section id="email" title={t('contact.emailTitle')}>
        <p>{t('contact.emailText', { email: BRAND.email })}</p>
        <a
          href={`mailto:${BRAND.email}`}
          className={`${buttonClass} bg-accent text-white hover:bg-accent-hover`}
        >
          <Mail className="size-5" aria-hidden="true" />
          {t('contact.emailButton')}
        </a>
      </Section>
      <Section id="issues" title={t('contact.issuesTitle')}>
        <p>{t('contact.issuesText', { name: BRAND.name })}</p>
        <a
          href={issues}
          className={`${buttonClass} border border-zinc-300 hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800`}
        >
          <Bug className="size-5" aria-hidden="true" />
          {t('contact.issuesButton')}
        </a>
      </Section>
      <p className="text-sm text-zinc-600 dark:text-zinc-400">{t('contact.privacy')}</p>
    </article>
  );
}
