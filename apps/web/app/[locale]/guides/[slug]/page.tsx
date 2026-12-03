import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';

import { JsonLd } from '@/components/JsonLd.tsx';
import { Section } from '@/components/seo/Prose.tsx';
import { TypeLinks } from '@/components/seo/TypeLinks.tsx';
import { GUIDE_SLUGS, type GuideSlug, guides, GUIDES_UPDATED } from '@/content/guides/index.ts';
import { typePages } from '@/content/types/index.ts';
import { LOCALE_CODES, type Locale } from '@/i18n/config.ts';
import { Link } from '@/i18n/navigation.ts';
import { alternatesFor } from '@/lib/alternates.ts';
import { BRAND } from '@/lib/brand.ts';
import { absoluteUrl, breadcrumbs } from '@/lib/seo/jsonld.ts';

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALE_CODES.flatMap((locale) => GUIDE_SLUGS.map((slug) => ({ locale, slug })));
}

const isGuide = (value: string): value is GuideSlug =>
  (GUIDE_SLUGS as readonly string[]).includes(value);

export async function generateMetadata({
  params,
}: PageProps<'/[locale]/guides/[slug]'>): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isGuide(slug)) return {};
  const guide = guides(locale as Locale).guides[slug];
  return {
    title: guide.title,
    description: guide.description,
    alternates: alternatesFor(locale as Locale, `/guides/${slug}`),
    openGraph: { type: 'article', title: guide.title, description: guide.description },
  };
}

/** One guide: the answer first, then sections titled with the questions people ask. */
export default async function GuidePage({ params }: PageProps<'/[locale]/guides/[slug]'>) {
  const { locale: raw, slug } = await params;
  if (!isGuide(slug)) notFound();
  const locale = raw as Locale;
  setRequestLocale(locale);
  const content = guides(locale);
  const guide = content.guides[slug];
  const path = `/guides/${slug}`;
  const others = GUIDE_SLUGS.filter((other) => other !== slug);

  return (
    <article className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-4 py-8 sm:py-12">
      <JsonLd
        data={[
          {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: guide.h1,
            description: guide.description,
            inLanguage: locale,
            url: absoluteUrl(locale, path),
            datePublished: GUIDES_UPDATED,
            dateModified: GUIDES_UPDATED,
            author: { '@type': 'Organization', name: BRAND.name },
            publisher: { '@id': `${absoluteUrl('en', '/')}#organization` },
          },
          breadcrumbs(locale, [
            { name: typePages(locale).ui.home, path: '/' },
            { name: content.ui.title, path: '/guides' },
            { name: guide.h1, path },
          ]),
        ]}
      />
      <nav aria-label={content.ui.title} className="text-sm">
        <Link
          href="/guides"
          className="inline-flex min-h-11 items-center font-medium text-accent hover:underline dark:text-accent-on-dark"
        >
          {content.ui.title}
        </Link>
      </nav>
      <header className="flex flex-col gap-3">
        <h1 className="text-3xl font-bold tracking-tight text-balance">{guide.h1}</h1>
        <p className="text-lg text-pretty text-zinc-700 dark:text-zinc-300">{guide.intro}</p>
      </header>
      {guide.sections.map((section, i) => (
        <Section key={section.title} id={`section-${i + 1}`} title={section.title}>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          {section.list && (
            <ul className="flex list-disc flex-col gap-2 ps-5">
              {section.list.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}
        </Section>
      ))}
      <Link
        href={guide.cta.type === 'url' ? '/' : `/${guide.cta.type}`}
        className="inline-flex min-h-12 items-center justify-center self-start rounded-(--radius-input) bg-accent px-5 font-semibold text-white hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        {guide.cta.label}
      </Link>
      <nav aria-labelledby="other-guides" className="flex flex-col gap-3">
        <h2 id="other-guides" className="text-xl font-semibold">
          {content.ui.title}
        </h2>
        <ul className="flex flex-col gap-2">
          {others.map((other) => (
            <li key={other}>
              <Link
                href={`/guides/${other}`}
                className="inline-flex min-h-11 items-center font-medium text-accent hover:underline dark:text-accent-on-dark"
              >
                {content.guides[other].h1}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <TypeLinks locale={locale} title={typePages(locale).ui.otherTypes} />
    </article>
  );
}
