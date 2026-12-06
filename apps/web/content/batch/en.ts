import type { BatchPage } from './types.ts';

export const en: BatchPage = {
  title: 'Bulk QR code generator: CSV to ZIP, free',
  description:
    'Make hundreds of QR codes at once from a CSV file or a list of links. Same style for all, PNG, SVG or PDF in one ZIP. Free, no sign-up, nothing uploaded.',
  h1: 'Bulk QR code generator',
  name: 'Bulk generator',
  intro:
    'Paste a list of links or open a CSV file: you get one QR code per row, all in the same style, downloaded together as a ZIP. The codes are made in your browser and never expire.',
  how: {
    title: 'How do I make many QR codes at once?',
    steps: [
      'Paste your links, one per line, or open a CSV file exported from Excel, Google Sheets or Numbers.',
      'Pick a style (one of ours or one you saved in the generator), the file format and, if you like, the text under each code.',
      'Download the ZIP: each code is a file named after its row, ready for your printer or your website.',
    ],
  },
  csv: {
    title: 'What should my CSV file look like?',
    paragraphs: [
      'The simplest file is a list of links, one per line. Add a second column to name each file, for example “Table 12” or a product reference.',
      'With a header row, the columns can be in any order: “url” (or “link”, “content”, “text”) for what the code holds, “name” for the file name and “caption” for a line of text printed under the code.',
      'Commas, semicolons and tabs all work, and accents are kept. A row that isn’t a valid link becomes a text code; up to 500 rows are made at once.',
    ],
  },
  faq: [
    {
      q: 'Is my list uploaded anywhere?',
      a: 'No. The file is read and every code is drawn by your browser on your device. Nothing is sent to us, so your product links or guest lists stay private.',
    },
    {
      q: 'Will these QR codes expire?',
      a: 'Never. They are static codes: each one holds its link or text itself, with no redirect through our servers, so they work for as long as the address they point to.',
    },
    {
      q: 'Can I use my logo and colors?',
      a: 'Yes. Design the code once in the generator with your logo and colors, save it under “My styles”, then choose that style here: every code in the batch gets it.',
    },
    {
      q: 'Which format should I pick?',
      a: 'PNG for documents, slides and websites; SVG or PDF for printers and design software, as they stay sharp at any size.',
    },
  ],
  home: 'QR code generator',
  faqTitle: 'Frequently asked questions',
};
