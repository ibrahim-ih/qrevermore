import type { ReaderPage } from './types.ts';

export const en: ReaderPage = {
  title: 'QR code reader: will this QR code expire?',
  description:
    'Read any QR code from a photo, a screenshot or your camera, and see if it will stop working. Free, nothing uploaded, works in your browser.',
  h1: 'QR code reader and expiry check',
  name: 'QR code reader',
  intro:
    'Read a QR code from an image or your camera, right in your browser. We also tell you if the code goes through a paid QR service and could stop working, and help you replace it with a code that never expires.',
  how: {
    title: 'How do I read a QR code from an image?',
    steps: [
      'Choose a photo or a screenshot of the code, drop it here, or paste it. On a phone, you can also use the camera.',
      'Read what the code holds: a link, a Wi-Fi network, a contact, a text…',
      'Check the verdict. If the code depends on a QR service, make a static code that points straight to the final address.',
    ],
  },
  expiry: {
    title: 'Why do some QR codes stop working?',
    paragraphs: [
      'Many QR code generators make “dynamic” codes by default. The printed code does not hold your address: it holds a short link on the generator’s own domain, which then redirects to your page.',
      'That redirect only works while the account that created it is active. When the free trial ends, a subscription is not renewed or the service shuts down, the code shows an error or an advert instead of your page, even though it is already printed on your menus or flyers.',
      'A static code holds the final address itself. No server sits in between, so nothing can expire. This reader recognizes the short domains of more than 25 dynamic QR services and link shorteners.',
    ],
  },
  faq: [
    {
      q: 'Is my image uploaded?',
      a: 'No. The image is read by your browser on your device, and the camera picture never leaves it. Nothing about the code is sent to us or anyone else.',
    },
    {
      q: 'How do I know where a dynamic code really leads?',
      a: 'Open its link once: your browser follows the redirect and shows the final address. Copy that address into the field under the verdict to make a static code for it.',
    },
    {
      q: 'Is a code with a link to my own website safe from expiring?',
      a: 'Yes. A static code that points straight to your website keeps working as long as the website does, with no account or subscription involved.',
    },
    {
      q: 'Why does the reader say nothing was found?',
      a: 'The photo may be blurred, too small or taken at a sharp angle. Try a sharper photo, closer to the code, with the whole code in the picture, or use the camera.',
    },
  ],
  home: 'QR code generator',
  faqTitle: 'Frequently asked questions',
};
