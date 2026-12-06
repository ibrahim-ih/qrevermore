import type { Qa } from '../types/types.ts';

/** The copy of the bulk generator page (`/batch`), in one language. */
export interface BatchPage {
  /** Page title, before " | QRevermore": 47 characters at most. */
  title: string;
  /** Meta description: 155 characters at most. */
  description: string;
  h1: string;
  intro: string;
  /** Short name for links and breadcrumbs. */
  name: string;
  how: { title: string; steps: [string, string, string] };
  csv: { title: string; paragraphs: [string, string, string] };
  faq: [Qa, Qa, Qa, Qa];
  /** Breadcrumb root: the home page. */
  home: string;
  faqTitle: string;
}
