import type { QrContentType } from '@qrevermore/qr';

export const GUIDE_SLUGS = [
  'print-size',
  'colors',
  'static-vs-dynamic',
  'wifi-security',
  'qr-code-not-working',
  'restaurant-menu-qr-code',
  'qr-code-with-logo',
] as const;
export type GuideSlug = (typeof GUIDE_SLUGS)[number];

export interface GuideSection {
  /** An H2, phrased as the question it answers. */
  title: string;
  paragraphs: string[];
  list?: string[];
}

/** One guide (`/guides/print-size`…) in one language. */
export interface Guide {
  /** Page title, before " | QRevermore": 47 characters at most. */
  title: string;
  /** Meta description: 155 characters at most. */
  description: string;
  h1: string;
  /** The answer in one or two sentences, before the details. */
  intro: string;
  sections: GuideSection[];
  /** The generator page the guide leads to. */
  cta: { type: QrContentType; label: string };
}

export interface GuidesContent {
  ui: {
    /** Index page and breadcrumb name. */
    title: string;
    description: string;
    intro: string;
  };
  guides: Record<GuideSlug, Guide>;
}
