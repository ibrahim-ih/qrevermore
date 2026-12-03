import type { GuidesContent } from './types.ts';

export const en: GuidesContent = {
  ui: {
    title: 'QR code guides',
    description:
      'Short, practical guides to QR codes: how big to print them, which colors scan, static vs dynamic codes, and sharing Wi-Fi safely.',
    intro: 'Short answers to the questions people ask before printing a QR code.',
  },
  guides: {
    'print-size': {
      title: 'How big should a QR code be printed?',
      description:
        'The 10-to-1 rule: a QR code should be at least a tenth of the scanning distance. Sizes for business cards, menus, posters and signs.',
      h1: 'How big should a QR code be printed?',
      intro:
        'Make the code at least one tenth of the distance it will be scanned from: 2 cm for a business card held in the hand, 10 cm for a poster read from 1 m, 30 cm for a sign 3 m away.',
      sections: [
        {
          title: 'What is the 10-to-1 rule?',
          paragraphs: [
            'Phone cameras read a QR code comfortably when its width is about a tenth of the distance between the phone and the code. Twice the distance means twice the size.',
          ],
          list: [
            'Business card or label, scanned in the hand (20 cm): 2 cm (0.8 in).',
            'Table stand or menu (30–50 cm): 3–5 cm.',
            'Flyer or poster at arm’s length (1 m): 10 cm.',
            'Shop window or sign (3 m): 30 cm.',
          ],
        },
        {
          title: 'Does the content change the size I need?',
          paragraphs: [
            'Yes. The more you put in the code, the more dots it has, and the smaller each dot becomes at a given size. A short link makes a simple code; a full contact card makes a dense one. For dense codes, add 30 to 50 % to the sizes above.',
          ],
        },
        {
          title: 'How much white space does a QR code need?',
          paragraphs: [
            'Keep a blank margin of at least four dots around the code, in a light color. Without it, cameras struggle to find the edges. QRevermore adds it by default; don’t crop it in your layout.',
          ],
        },
        {
          title: 'PNG or SVG for print?',
          paragraphs: [
            'SVG stays sharp at any size and is what print shops prefer. If you use PNG, download it at 2048 or 4096 pixels for large formats, and never enlarge a small image.',
          ],
        },
      ],
      cta: { type: 'url', label: 'Make a QR code' },
    },
    colors: {
      title: 'QR code colors that scan: dos and don’ts',
      description:
        'Which colors work for a QR code: dark dots on a light background, enough contrast, care with logos. How to brand a code without breaking it.',
      h1: 'Which colors can a QR code use?',
      intro:
        'Any colors work as long as the dots are clearly darker than the background. Aim for a contrast of at least 4.5 to 1, keep the background light, and test the code before printing.',
      sections: [
        {
          title: 'Why must the dots be darker than the background?',
          paragraphs: [
            'Readers look for dark modules on a light background. Many phones also read inverted codes (light dots on dark), but some older readers and apps don’t, so it’s a gamble for print.',
          ],
        },
        {
          title: 'How much contrast is enough?',
          paragraphs: [
            'A contrast ratio of 4.5:1 or more is safe. Navy, dark green, burgundy or deep purple on white all pass; yellow, light gray or pastel dots don’t. QRevermore shows the ratio and warns you below the safe level.',
          ],
          list: [
            'Good: #111827 on white (17:1), #064e3b on white (10:1).',
            'Risky: #9ca3af on white (2.5:1), pastel colors on cream.',
          ],
        },
        {
          title: 'Can I add my logo?',
          paragraphs: [
            'Yes, up to about 30 % of the code’s width. The logo hides some dots, so use the highest error correction (H), which QRevermore turns on automatically when you add a logo. A white plate behind the logo helps readers.',
          ],
        },
        {
          title: 'What else breaks a branded code?',
          paragraphs: [
            'Busy background images, gradients that get too light at one end, and corners (the three big squares) in a pale color. Check that the code still scans after each change: QRevermore reads it back on your device and offers a fix if needed.',
          ],
        },
      ],
      cta: { type: 'url', label: 'Design a QR code' },
    },
    'static-vs-dynamic': {
      title: 'Static vs dynamic QR codes: which to choose?',
      description:
        'Static QR codes hold the content and never expire. Dynamic ones redirect through a service and can stop working. The difference, and when to use each.',
      h1: 'Static or dynamic QR code: what’s the difference?',
      intro:
        'A static QR code contains the content itself and works forever. A dynamic QR code contains a short link to a service that redirects to your content: you can change the destination, but the code only works as long as the service does.',
      sections: [
        {
          title: 'What is a static QR code?',
          paragraphs: [
            'The link, text or Wi-Fi details are written into the pattern. No server is involved when someone scans it, so nothing can expire, be paused or track the scan. To change the content, you make a new code.',
          ],
        },
        {
          title: 'What is a dynamic QR code?',
          paragraphs: [
            'The code points to a short address owned by a QR service, which forwards to your real link. You can edit the destination after printing and count scans. But if the subscription ends or the service closes, every printed code stops working.',
          ],
        },
        {
          title: 'Why do some “free” QR codes stop working?',
          paragraphs: [
            'Many generators make dynamic codes by default and offer them free for a trial. When the trial ends, the redirect is switched off or shows an ad until you pay. Restaurants and shops often find out after printing hundreds of copies.',
          ],
        },
        {
          title: 'Which one should I use?',
          paragraphs: [
            'Choose static when the content won’t change: Wi-Fi, contact cards, a menu page you control, an address. Choose dynamic only if you really need to change the destination or count scans, from a provider that never holds printed codes hostage.',
          ],
          list: [
            'Tip: to keep the freedom of a dynamic code with a static one, link to a page on your own website and update that page.',
          ],
        },
      ],
      cta: { type: 'url', label: 'Make a static QR code' },
    },
    'wifi-security': {
      title: 'Is a Wi-Fi QR code safe? How to share it well',
      description:
        'A Wi-Fi QR code holds your password in plain form. Who can read it, why a guest network is safer, and what to do when you change the password.',
      h1: 'Is it safe to share Wi-Fi with a QR code?',
      intro:
        'A Wi-Fi QR code is as safe as writing the password on a card: anyone who scans or photographs it can join. Share a guest network, keep the code where only your guests see it, and reprint it when the password changes.',
      sections: [
        {
          title: 'What does a Wi-Fi QR code contain?',
          paragraphs: [
            'The network name, the security type and the password, in plain text. Any QR reader shows them, so treat the code like the password itself.',
          ],
        },
        {
          title: 'How do I share Wi-Fi safely?',
          paragraphs: ['A few habits keep your main network private:'],
          list: [
            'Create a guest network on your router and share that one only.',
            'Use WPA2 or WPA3 security with a long password.',
            'Display the code inside, not in a window or online.',
            'Change the guest password from time to time, and print a new code.',
          ],
        },
        {
          title: 'Does a hidden network make it safer?',
          paragraphs: [
            'Not really. A hidden network still broadcasts enough to be found by anyone who looks for it. The code can still join it: QRevermore has a “Hidden network” option for that.',
          ],
        },
        {
          title: 'Does QRevermore see my Wi-Fi password?',
          paragraphs: [
            'No. The code is made in your browser and nothing is sent to a server. The design link you can copy also leaves the password out, so sharing a link never shares your Wi-Fi.',
          ],
        },
      ],
      cta: { type: 'wifi', label: 'Make a Wi-Fi QR code' },
    },
  },
};
