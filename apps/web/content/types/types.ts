import type { QrContentType } from '@qrevermore/qr';

/** The SEO copy of one content type's page (`/wifi`, `/fr/wifi`…), in one language. */
export interface TypePage {
  /** Page title, before " | QRevermore": 47 characters at most. */
  title: string;
  /** Meta description: 155 characters at most. */
  description: string;
  h1: string;
  /** One or two sentences that answer "what is it" first. */
  intro: string;
  /** Short name for links and breadcrumbs ("Wi-Fi QR code"). */
  name: string;
  how: { title: string; steps: [string, string, string] };
  tips: { title: string; items: [string, string, string] };
  faq: [Qa, Qa, Qa];
}

export interface Qa {
  q: string;
  a: string;
}

/** Words shared by all type pages in one language. */
export interface TypePagesUi {
  /** Breadcrumb root: the home page. */
  home: string;
  faqTitle: string;
  otherTypes: string;
}

export interface TypePagesContent {
  ui: TypePagesUi;
  pages: Record<QrContentType, TypePage>;
}
