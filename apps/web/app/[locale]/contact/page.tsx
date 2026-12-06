import { Bug, Lightbulb, Mail, ScanLine, ShieldAlert } from 'lucide-react';
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { ComponentType } from 'react';

import { JsonLd } from '@/components/JsonLd.tsx';
import { Section } from '@/components/seo/Prose.tsx';
import { READER_PATH } from '@/content/reader/index.ts';
import type { Locale } from '@/i18n/config.ts';
import { Link } from '@/i18n/navigation.ts';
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
  'mt-auto inline-flex min-h-11 items-center gap-2 self-start rounded-(--radius-input) px-4 font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent';
const primary = `${buttonClass} bg-accent text-white hover:bg-accent-hover`;
const secondary = `${buttonClass} border border-zinc-300 hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800`;
const linkClass =
  'font-medium text-accent underline underline-offset-2 hover:no-underline dark:text-accent-on-dark';

type Topic = 'scan' | 'idea' | 'bug' | 'security' | 'other';

/**
 * `/contact`: how to reach the publisher, by email or on GitHub. No form: the site has no server
 * for it, and an email or an issue says more. Each reason to write leads to the right place.
 */
export default async function ContactPage({ params }: PageProps<'/[locale]/contact'>) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  const t = await getTranslations();
  const mail = (subject?: string) =>
    `mailto:${BRAND.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`;

  const topics: Array<{ id: Topic; icon: ComponentType<{ className?: string }>; href: string }> = [
    { id: 'scan', icon: ScanLine, href: mail(t('contact.topics.scan.subject')) },
    { id: 'bug', icon: Bug, href: `${BRAND.repository}/issues/new?template=bug.yml` },
    { id: 'idea', icon: Lightbulb, href: `${BRAND.repository}/issues/new?template=feature.yml` },
    { id: 'security', icon: ShieldAlert, href: `${BRAND.repository}/security/advisories/new` },
    { id: 'other', icon: Mail, href: mail() },
  ];

  return (
    <article className="mx-auto flex w-full max-w-4xl flex-col gap-10 px-4 py-8 sm:py-12">
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'ContactPage',
          name: t('contact.title'),
          description: t('contact.description'),
          url: absoluteUrl(locale as Locale, '/contact'),
          inLanguage: locale,
          mainEntity: {
            '@type': 'Organization',
            name: BRAND.name,
            url: absoluteUrl(locale as Locale, '/'),
            email: BRAND.email,
            sameAs: [BRAND.repository],
            contactPoint: {
              '@type': 'ContactPoint',
              contactType: 'customer support',
              email: BRAND.email,
              availableLanguage: ['en', 'fr', 'es', 'de', 'pt', 'ar'],
            },
          },
        }}
      />
      <header className="flex max-w-3xl flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">{t('contact.h1')}</h1>
        <p className="text-pretty text-zinc-600 dark:text-zinc-400">{t('contact.intro')}</p>
      </header>

      <Section id="topics" title={t('contact.topicsTitle')}>
        <ul className="grid gap-4 sm:grid-cols-2">
          {topics.map(({ id, icon: Icon, href }) => (
            <li
              key={id}
              data-topic={id}
              className={`flex flex-col gap-3 rounded-(--radius-card) border border-zinc-200 p-5 dark:border-zinc-800 ${
                id === 'other' ? 'sm:col-span-2' : ''
              }`}
            >
              <h3 className="flex items-center gap-2 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                <Icon
                  className="size-5 shrink-0 text-accent dark:text-accent-on-dark"
                  aria-hidden="true"
                />
                {t(`contact.topics.${id}.title`)}
              </h3>
              <p>{t(`contact.topics.${id}.text`, { name: BRAND.name, email: BRAND.email })}</p>
              <a href={href} className={id === 'scan' || id === 'other' ? primary : secondary}>
                {t(`contact.topics.${id}.button`)}
              </a>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="before" title={t('contact.beforeTitle')}>
        <ul className="flex list-disc flex-col gap-2 ps-5">
          <li>
            {t.rich('contact.before.reader', {
              link: (chunks) => (
                <Link href={READER_PATH} className={linkClass}>
                  {chunks}
                </Link>
              ),
            })}
          </li>
          <li>
            {t.rich('contact.before.print', {
              link: (chunks) => (
                <Link href="/guides/print-size" className={linkClass}>
                  {chunks}
                </Link>
              ),
            })}
          </li>
          <li>
            {t.rich('contact.before.expire', {
              link: (chunks) => (
                <Link href="/guides/static-vs-dynamic" className={linkClass}>
                  {chunks}
                </Link>
              ),
            })}
          </li>
        </ul>
      </Section>

      <p className="text-sm text-zinc-600 dark:text-zinc-400">{t('contact.privacy')}</p>
    </article>
  );
}
