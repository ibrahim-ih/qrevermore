import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';

import { JsonLd } from '@/components/JsonLd.tsx';
import { GUIDE_SLUGS, guides } from '@/content/guides/index.ts';
import { typePages } from '@/content/types/index.ts';
import type { Locale } from '@/i18n/config.ts';
import { Link } from '@/i18n/navigation.ts';
import { alternatesFor } from '@/lib/alternates.ts';
import { breadcrumbs } from '@/lib/seo/jsonld.ts';

export async function generateMetadata({
  params,
}: PageProps<'/[locale]/guides'>): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const { ui } = guides(locale);
  return {
    title: ui.title,
    description: ui.description,
    alternates: alternatesFor(locale, '/guides'),
  };
}

/** `/guides`: the list of guides, each with its short answer. */
export default async function GuidesPage({ params }: PageProps<'/[locale]/guides'>) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const content = guides(locale);

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-4 py-8 sm:py-12">
      <JsonLd
        data={breadcrumbs(locale, [
          { name: typePages(locale).ui.home, path: '/' },
          { name: content.ui.title, path: '/guides' },
        ])}
      />
      <header className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">{content.ui.title}</h1>
        <p className="text-pretty text-zinc-600 dark:text-zinc-400">{content.ui.intro}</p>
      </header>
      <ul className="flex flex-col gap-4">
        {GUIDE_SLUGS.map((slug) => {
          const guide = content.guides[slug];
          return (
            <li
              key={slug}
              className="rounded-(--radius-card) border border-zinc-200 p-5 dark:border-zinc-800"
            >
              <h2 className="text-lg font-semibold">
                <Link
                  href={`/guides/${slug}`}
                  className="hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent dark:hover:text-accent-on-dark"
                >
                  {guide.h1}
                </Link>
              </h2>
              <p className="mt-2 text-zinc-700 dark:text-zinc-300">{guide.intro}</p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
