import { GUIDE_SLUGS, guides } from '@/content/guides/index.ts';
import type { Locale } from '@/i18n/config.ts';
import { Link } from '@/i18n/navigation.ts';

/** The guides as plain links, for the home and type pages. */
export function GuideLinks({ locale }: { locale: Locale }) {
  const content = guides(locale);
  return (
    <nav aria-labelledby="guide-links">
      <h2 id="guide-links" className="text-xl font-semibold">
        {content.ui.title}
      </h2>
      <ul className="mt-3 flex flex-col gap-1">
        {GUIDE_SLUGS.map((slug) => (
          <li key={slug}>
            <Link
              href={`/guides/${slug}`}
              className="inline-flex min-h-11 items-center font-medium text-accent hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent dark:text-accent-on-dark"
            >
              {content.guides[slug].h1}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
