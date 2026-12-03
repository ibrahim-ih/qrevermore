import { CONTENT_TYPES, type QrContentType } from '@qrevermore/qr';

import { typePages } from '@/content/types/index.ts';
import type { Locale } from '@/i18n/config.ts';
import { Link } from '@/i18n/navigation.ts';

/** Plain links to every content type's page: internal linking that crawlers can follow. */
export function TypeLinks({
  locale,
  current,
  title,
}: {
  locale: Locale;
  current?: QrContentType;
  title: string;
}) {
  const { pages } = typePages(locale);
  return (
    <nav aria-labelledby="type-links">
      <h2 id="type-links" className="text-xl font-semibold">
        {title}
      </h2>
      <ul className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
        {CONTENT_TYPES.filter((type) => type !== current).map((type) => (
          <li key={type}>
            <Link
              href={`/${type}`}
              className="flex min-h-11 items-center rounded-(--radius-input) border border-zinc-200 px-3 text-sm font-medium hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent dark:border-zinc-800 dark:hover:text-accent-on-dark"
            >
              {pages[type].name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
