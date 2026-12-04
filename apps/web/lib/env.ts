import { z } from 'zod';

// No eval: Zod's JIT probes `new Function`, which the content security policy forbids.
z.config({ jitless: true });

/**
 * Public env vars, inlined at build time. Validated once here. The brand variables
 * (NEXT_PUBLIC_BRAND_*, NEXT_PUBLIC_CONTACT_EMAIL, NEXT_PUBLIC_REPOSITORY_URL) are read by
 * lib/brand.ts, with placeholders when empty.
 */
const PublicEnvSchema = z.object({
  NEXT_PUBLIC_SITE_URL: z.url().default('http://localhost:3000'),
  NEXT_PUBLIC_CONTACT_EMAIL: z.union([z.email(), z.literal('')]).default(''),
  NEXT_PUBLIC_REPOSITORY_URL: z.union([z.url(), z.literal('')]).default(''),
  NEXT_PUBLIC_ENV: z.enum(['development', 'staging', 'production']).default('development'),
  /** The API (apps/api), for the work the browser can't do. Used when the cloud flag is on. */
  NEXT_PUBLIC_API_URL: z.url().default('http://localhost:4000/v1'),
  /** Server features (lib/flags.ts): off by default, everything runs on the device. */
  NEXT_PUBLIC_CLOUD_ENABLED: z.enum(['true', 'false']).default('false'),
  /** Google Analytics 4 measurement ID (G-…), loaded only after consent; off when empty. */
  NEXT_PUBLIC_GA_ID: z.union([z.string().regex(/^G-[A-Z0-9]{4,}$/), z.literal('')]).default(''),
  /** Cloudflare Web Analytics beacon token (cookieless visit counts); off when empty. */
  NEXT_PUBLIC_CF_ANALYTICS_TOKEN: z
    .union([z.string().regex(/^[a-f0-9]{32}$/), z.literal('')])
    .default(''),
  /** Sentry DSN for browser errors, off when empty. */
  NEXT_PUBLIC_SENTRY_DSN: z.union([z.url(), z.literal('')]).default(''),
  /** Release name sent with error reports: the git tag in production. */
  NEXT_PUBLIC_RELEASE: z.string().default('dev'),
});

const parsed = PublicEnvSchema.safeParse({
  // Each variable must be read explicitly for Next.js to inline it.
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL || undefined,
  NEXT_PUBLIC_CONTACT_EMAIL: process.env.NEXT_PUBLIC_CONTACT_EMAIL || undefined,
  NEXT_PUBLIC_REPOSITORY_URL: process.env.NEXT_PUBLIC_REPOSITORY_URL || undefined,
  NEXT_PUBLIC_ENV: process.env.NEXT_PUBLIC_ENV || undefined,
  NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL || undefined,
  NEXT_PUBLIC_CLOUD_ENABLED: process.env.NEXT_PUBLIC_CLOUD_ENABLED || undefined,
  NEXT_PUBLIC_GA_ID: process.env.NEXT_PUBLIC_GA_ID || undefined,
  NEXT_PUBLIC_CF_ANALYTICS_TOKEN: process.env.NEXT_PUBLIC_CF_ANALYTICS_TOKEN || undefined,
  NEXT_PUBLIC_SENTRY_DSN: process.env.NEXT_PUBLIC_SENTRY_DSN || undefined,
  NEXT_PUBLIC_RELEASE: process.env.NEXT_PUBLIC_RELEASE || undefined,
});

if (!parsed.success) {
  throw new Error(
    `Invalid public environment variables:\n${parsed.error.issues
      .map((i) => `  - ${i.path.join('.')}: ${i.message}`)
      .join('\n')}`,
  );
}

export const publicEnv = parsed.data;

/** Only production is indexed; staging and previews are noindex. */
export const isIndexable = publicEnv.NEXT_PUBLIC_ENV === 'production';
