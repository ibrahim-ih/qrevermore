/**
 * Everything that names the product, in one place: change these (or set the variables in
 * .env / the hosting dashboard). Read directly from
 * `process.env` (inlined at build) so client components can import this file without Zod.
 */
const env = (value: string | undefined, fallback: string) => value?.trim() || fallback;

export const BRAND = {
  /** Product name: header, titles, manifest, structured data, legal pages. */
  name: env(process.env.NEXT_PUBLIC_BRAND_NAME, 'QRevermore'),
  /** Short name for the home screen icon (12 characters or fewer). */
  shortName: env(process.env.NEXT_PUBLIC_BRAND_SHORT_NAME, 'QRevermore'),
  /** One English sentence: web app manifest, llms.txt, Open Graph image. */
  tagline: env(
    process.env.NEXT_PUBLIC_BRAND_TAGLINE,
    'Beautiful QR codes that work forever. Free, private, no sign-up.',
  ),
  /** Public source code (footer, legal pages, structured data). */
  repository: env(
    process.env.NEXT_PUBLIC_REPOSITORY_URL,
    'https://github.com/ibrahim-ih/qrevermore',
  ),
  /** Contact address for privacy requests, legal notices and security reports. */
  email: env(process.env.NEXT_PUBLIC_CONTACT_EMAIL, 'contact@qrevermore.com'),
  /** Accent color of the manifest and the Open Graph image (Tailwind's `--color-accent`). */
  themeColor: '#059669',
} as const;

/**
 * The logo, as served at /icon.svg (app/icon.svg). Inlined where a file can't be read at render
 * time (Open Graph image). lib/brand.test.ts keeps the two identical.
 */
export const LOGO_SVG =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#059669"/><rect x="13" y="13" width="38" height="38" rx="11" fill="none" stroke="#fff" stroke-width="5"/><path d="M32 32c-2.5-3.5-5-5-7.5-5a5 5 0 0 0 0 10c2.5 0 5-1.5 7.5-5s5-5 7.5-5a5 5 0 0 1 0 10c-2.5 0-5-1.5-7.5-5z" fill="none" stroke="#fff" stroke-width="3.5" stroke-linejoin="round"/></svg>';
