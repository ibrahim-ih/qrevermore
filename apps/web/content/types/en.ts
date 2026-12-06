import type { TypePagesContent } from './types.ts';

export const en: TypePagesContent = {
  ui: {
    home: 'QR code generator',
    faqTitle: 'Frequently asked questions',
    otherTypes: 'Other QR codes you can make',
  },
  pages: {
    url: {
      title: 'Free QR code for a link or website',
      description:
        'Turn any link into a QR code that never expires: menus, websites, forms, videos. Free, no sign-up, made on your device, PNG or SVG.',
      h1: 'QR code for a link',
      name: 'Link QR code',
      intro:
        'A link QR code opens a web page when someone points their phone camera at it. The link is stored in the code itself, so it keeps working as long as the page exists.',
      how: {
        title: 'How do I make a QR code for a link?',
        steps: [
          'Paste or type the address of the page. https:// is added if you leave it out.',
          'Check the preview, and change the colors or add your logo if you like.',
          'Download it as PNG or SVG, then print it or add it to your design.',
        ],
      },
      tips: {
        title: 'Tips for a link that scans well',
        items: [
          'Shorter links make smaller, easier codes: remove tracking parameters you don’t need.',
          'Test the link on your phone before printing hundreds of copies.',
          'If the address may change, link to a page you control and update that page instead.',
        ],
      },
      faq: [
        {
          q: 'Will my link QR code expire?',
          a: 'No. The link is written into the code itself, with no redirect in between. It works for as long as the web page it points to exists.',
        },
        {
          q: 'Can I change the link after printing?',
          a: 'Not with a static code: the link is part of the pattern. To change it later, point the code to a page you control and update that page.',
        },
        {
          q: 'Does the QR code track who scans it?',
          a: 'No. A static code is read by the phone and opens the link directly. Nobody, including us, sees who scans it.',
        },
      ],
    },
    text: {
      title: 'Free QR code for plain text',
      description:
        'Put any text in a QR code: a message, a serial number, instructions. It shows up on the phone without internet. Free, private, PNG or SVG.',
      h1: 'QR code for text',
      name: 'Text QR code',
      intro:
        'A text QR code shows a piece of text on the phone that scans it, with no internet needed. It suits short messages, codes, instructions or labels.',
      how: {
        title: 'How do I put text in a QR code?',
        steps: [
          'Type or paste your text. Line breaks are kept.',
          'Watch the preview: the more text, the denser the code.',
          'Download it as PNG or SVG and print it where it’s needed.',
        ],
      },
      tips: {
        title: 'Tips for text codes',
        items: [
          'Keep it under a few hundred characters so the code stays easy to scan.',
          'For long texts, put them on a web page and make a link code instead.',
          'Accents, Arabic and emoji work: the text is stored as UTF-8.',
        ],
      },
      faq: [
        {
          q: 'Do people need internet to read a text QR code?',
          a: 'No. The text is inside the code, so the phone shows it even offline.',
        },
        {
          q: 'How much text fits in a QR code?',
          a: 'Up to about 2,900 letters in theory, but codes get hard to scan long before that. A few hundred characters is a good limit for print.',
        },
        {
          q: 'Is my text sent to your server?',
          a: 'No. The code is made in your browser and the text never leaves your device.',
        },
      ],
    },
    wifi: {
      title: 'Free Wi-Fi QR code generator',
      description:
        'Let guests join your Wi-Fi by scanning a QR code, no password to type. Works on iPhone and Android. Free, and your password never leaves your device.',
      h1: 'Wi-Fi QR code',
      name: 'Wi-Fi QR code',
      intro:
        'A Wi-Fi QR code lets guests join your network by pointing their camera at it: no password to spell out. iPhone and Android cameras both read it.',
      how: {
        title: 'How do I make a Wi-Fi QR code?',
        steps: [
          'Enter the network name exactly as it appears, and its password.',
          'Choose the security type: WPA for almost every home and office network.',
          'Download the code and print it for the fridge, the reception desk or the table.',
        ],
      },
      tips: {
        title: 'Tips for a Wi-Fi code that works',
        items: [
          'Network names and passwords are case-sensitive: copy them exactly.',
          'For a business, make a separate guest network and share that one.',
          'If you change the password, make and print a new code: the old one stops working.',
        ],
      },
      faq: [
        {
          q: 'Is it safe to share Wi-Fi with a QR code?',
          a: 'As safe as writing the password on a card: anyone who scans it can join. Share a guest network if you want to keep your main one private.',
        },
        {
          q: 'Does it work on iPhone and Android?',
          a: 'Yes. The built-in camera on iPhone and Android recognizes Wi-Fi codes and offers to join the network.',
        },
        {
          q: 'Does QRevermore see my Wi-Fi password?',
          a: 'No. The code is made in your browser: your password never leaves your device and is never sent to us.',
        },
      ],
    },
    vcard: {
      title: 'Free vCard QR code for a contact card',
      description:
        'Share your contact details with a QR code: phone, email, company, address. Phones save it to contacts in one tap. Free, private, PNG or SVG.',
      h1: 'Contact card QR code (vCard)',
      name: 'Contact QR code',
      intro:
        'A contact QR code holds a digital business card (vCard). When someone scans it, their phone offers to save your name, phone, email and address to their contacts.',
      how: {
        title: 'How do I make a QR code for my contact details?',
        steps: [
          'Fill in your name and the details you want to share. Empty fields are left out.',
          'Add your logo or brand colors if the code goes on a business card.',
          'Download it as SVG for your printer, or PNG for an email signature.',
        ],
      },
      tips: {
        title: 'Tips for business cards',
        items: [
          'Fewer fields make a smaller code: keep what people really need.',
          'Print it at least 2 cm (0.8 in) wide on a business card.',
          'Use the international format for phone numbers, like +33 6 12 34 56 78.',
        ],
      },
      faq: [
        {
          q: 'What happens when someone scans my contact QR code?',
          a: 'Their phone shows your contact card and offers to add it to their contacts, without typing anything.',
        },
        {
          q: 'Can I update my details later?',
          a: 'The details are stored in the code itself, so a new version means a new code. That’s also why it keeps working forever.',
        },
        {
          q: 'Are accents and non-Latin names supported?',
          a: 'Yes. Names in Arabic, with accents or in any script are stored in UTF-8 and show correctly on phones.',
        },
      ],
    },
    email: {
      title: 'Free email QR code generator',
      description:
        'Make a QR code that opens a new email with the address, subject and message ready to send. Free, no sign-up, made on your device.',
      h1: 'Email QR code',
      name: 'Email QR code',
      intro:
        'An email QR code opens the phone’s mail app with a new message already addressed, and optionally a subject and a text. The person only has to press send.',
      how: {
        title: 'How do I make an email QR code?',
        steps: [
          'Enter the email address that should receive the messages.',
          'Add a subject and a message to save people the typing (optional).',
          'Download the code and put it on your flyer, poster or packaging.',
        ],
      },
      tips: {
        title: 'Tips for email codes',
        items: [
          'A clear subject like “Table booking” helps you sort the replies.',
          'Keep the prefilled message short: people can still edit it.',
          'Use an address you check often, or a dedicated one for the campaign.',
        ],
      },
      faq: [
        {
          q: 'Which mail app opens when the code is scanned?',
          a: 'The phone’s default mail app, such as Mail on iPhone or Gmail on Android.',
        },
        {
          q: 'Is the email sent automatically?',
          a: 'No. The message is only prepared: the person decides whether to send it.',
        },
        {
          q: 'Can I add several recipients?',
          a: 'This generator uses one address, which is what phones handle most reliably.',
        },
      ],
    },
    sms: {
      title: 'Free SMS QR code generator',
      description:
        'Make a QR code that opens a text message to your number, with the message already written. Great for sign-ups and orders. Free and private.',
      h1: 'SMS QR code',
      name: 'SMS QR code',
      intro:
        'An SMS QR code opens the phone’s messages app with your number and a ready-made text. People just press send to reach you.',
      how: {
        title: 'How do I make an SMS QR code?',
        steps: [
          'Enter the phone number that receives the messages.',
          'Write the message people will send, like “Book a table for 2”.',
          'Download the code and print it where people need it.',
        ],
      },
      tips: {
        title: 'Tips for SMS codes',
        items: [
          'Use the international format so it works for visitors from abroad.',
          'A keyword in the message (“MENU”, “INFO”) makes replies easy to sort.',
          'Remember that standard SMS rates may apply to the sender.',
        ],
      },
      faq: [
        {
          q: 'Is the text message sent automatically?',
          a: 'No. The phone opens the message ready to send, and the person chooses to send it or not.',
        },
        {
          q: 'Does it work on iPhone and Android?',
          a: 'Yes. Both cameras recognize SMS codes and open the messages app.',
        },
        {
          q: 'Can I leave the message empty?',
          a: 'Yes. The code then just opens a new message to your number.',
        },
      ],
    },
    phone: {
      title: 'Free QR code to call a phone number',
      description:
        'Make a QR code that calls your phone number in one tap: shops, taxis, help lines, posters. Free, no sign-up, PNG or SVG, made on your device.',
      h1: 'Phone call QR code',
      name: 'Phone QR code',
      intro:
        'A phone QR code shows your number on the screen of whoever scans it, ready to call in one tap. No typing, no wrong digits.',
      how: {
        title: 'How do I make a QR code that calls a number?',
        steps: [
          'Enter the phone number, ideally with the country code.',
          'Customize the colors to match your poster or shop window.',
          'Download the code and print it next to the number.',
        ],
      },
      tips: {
        title: 'Tips for call codes',
        items: [
          'Write the number in text next to the code for people without a camera app.',
          'Use a frame with “Scan to call us” so people know what the code does.',
          'Use the international format if visitors from abroad may call.',
        ],
      },
      faq: [
        {
          q: 'Does scanning the code start the call right away?',
          a: 'No. The phone shows the number and asks before calling.',
        },
        {
          q: 'Can I use a landline number?',
          a: 'Yes. Any number that can be dialed works, landline or mobile.',
        },
        {
          q: 'Will the code still work if I change number?',
          a: 'The number is in the code, so a new number means a new code.',
        },
      ],
    },
    whatsapp: {
      title: 'Free WhatsApp QR code generator',
      description:
        'Make a QR code that opens a WhatsApp chat with you, with a message ready to send. For shops, restaurants and freelancers. Free and private.',
      h1: 'WhatsApp QR code',
      name: 'WhatsApp QR code',
      intro:
        'A WhatsApp QR code opens a chat with your number in WhatsApp, with a first message already written. Customers reach you without saving your number.',
      how: {
        title: 'How do I make a WhatsApp QR code?',
        steps: [
          'Enter your WhatsApp number with the country code, like +33 6 12 34 56 78.',
          'Write a first message, like “Hello, I’d like to order”.',
          'Download the code for your counter, flyers or delivery bags.',
        ],
      },
      tips: {
        title: 'Tips for WhatsApp codes',
        items: [
          'The number must include the country code: local numbers like 06… don’t work.',
          'A prefilled message tells you where the customer found the code.',
          'Use a WhatsApp Business number to keep work and personal chats apart.',
        ],
      },
      faq: [
        {
          q: 'Does the person need to save my number?',
          a: 'No. The code opens the chat directly, without adding you to their contacts.',
        },
        {
          q: 'What if WhatsApp isn’t installed?',
          a: 'The link opens a WhatsApp web page that offers to install the app or continue in the browser.',
        },
        {
          q: 'Is this an official WhatsApp tool?',
          a: 'No. It uses the public wa.me link format that WhatsApp provides for click-to-chat.',
        },
      ],
    },
    location: {
      title: 'Free QR code for a location on a map',
      description:
        'Make a QR code that opens an address or GPS coordinates in the phone’s map app, ready for directions. Free, works on iPhone and Android.',
      h1: 'Location QR code',
      name: 'Location QR code',
      intro:
        'A location QR code opens a place in the phone’s map app, ready for directions. Use an address or GPS coordinates.',
      how: {
        title: 'How do I make a QR code for a location?',
        steps: [
          'Enter an address, a place name or coordinates like “48.8584, 2.2945”.',
          'Keep the map link (iPhone and Android), or choose a geo: link for Android.',
          'Download the code for invitations, signs or delivery notes.',
        ],
      },
      tips: {
        title: 'Tips for location codes',
        items: [
          'Coordinates are the most precise: copy them from your map app.',
          'For a venue, add its name to the address so the map finds the right place.',
          'Test the code once: make sure the pin lands at the entrance, not behind the building.',
        ],
      },
      faq: [
        {
          q: 'Which map app opens?',
          a: 'The map link opens Google Maps or the phone’s default map app on iPhone and Android.',
        },
        {
          q: 'What is the geo: option?',
          a: 'A standard location link that Android opens in the map app of the person’s choice. iPhone cameras don’t support it.',
        },
        {
          q: 'How do I find the coordinates of a place?',
          a: 'In most map apps, touch and hold the spot: the latitude and longitude appear and can be copied.',
        },
      ],
    },
    event: {
      title: 'Free QR code to add an event to a calendar',
      description:
        'Make a QR code that adds your event to the phone’s calendar: title, date, time, place. For posters, invitations and tickets. Free and private.',
      h1: 'Calendar event QR code',
      name: 'Event QR code',
      intro:
        'An event QR code offers to add your event to the calendar of whoever scans it, with its date, time, place and details. Nobody forgets the date.',
      how: {
        title: 'How do I make a QR code for an event?',
        steps: [
          'Give the event a name, a start date and time, and optionally an end.',
          'Add the place and a short description.',
          'Download the code for your poster, invitation or ticket.',
        ],
      },
      tips: {
        title: 'Tips for event codes',
        items: [
          'Times are local: the event shows at the printed time on every phone.',
          'Use “All day” for fairs, holidays and festivals.',
          'Keep the description short: details belong on your website.',
        ],
      },
      faq: [
        {
          q: 'Does it work with Apple Calendar and Google Calendar?',
          a: 'Yes. The code uses the standard iCalendar format that both understand.',
        },
        {
          q: 'What about time zones?',
          a: 'The time is “floating”: the event appears at the printed time wherever the phone is, which is what a poster means.',
        },
        {
          q: 'Can I update the event after printing?',
          a: 'No, the details are in the code. Print a new code if the date changes.',
        },
      ],
    },
    social: {
      title: 'Free QR code for Instagram, TikTok and more',
      description:
        'Make a QR code that opens your Instagram, TikTok, Facebook, YouTube, LinkedIn, X or Telegram profile. Free, no sign-up, never expires.',
      h1: 'QR code for social media',
      name: 'Social media QR code',
      intro:
        'A social media QR code opens your profile in the Instagram, TikTok, Facebook, YouTube, LinkedIn, X or Telegram app, so people can follow you in one scan instead of searching for your name.',
      how: {
        title: 'How do I make a QR code for my social media?',
        steps: [
          'Choose the network, then type your username, with or without @.',
          'Check the preview, and add the network’s logo or a “Follow us” frame if you like.',
          'Download it as PNG, SVG or PDF and put it on your shop window, flyers or packaging.',
        ],
      },
      tips: {
        title: 'Tips for social media codes',
        items: [
          'Scan the code with your phone before printing: it should open your own profile.',
          'If you change your username, the old code stops finding you: make a new one.',
          'One code per network keeps things simple. For several profiles, link to a page that lists them.',
        ],
      },
      faq: [
        {
          q: 'Does a social media QR code expire?',
          a: 'No. The code holds the link to your profile itself, with no service in between. It works as long as your profile exists under that username.',
        },
        {
          q: 'Does it open the app or the website?',
          a: 'On a phone with the app installed, Instagram, TikTok, YouTube and the others open the profile in their app. Otherwise the profile opens in the browser.',
        },
        {
          q: 'Can I use it for a page, a channel or a group?',
          a: 'Yes. Paste the link of the page, the channel or the group instead of a username, and the code opens it.',
        },
      ],
    },
    review: {
      title: 'Free Google review QR code',
      description:
        'Get more Google reviews: a QR code that opens the review box of your business on Google. Free, no sign-up, no subscription, never expires.',
      h1: 'QR code for Google reviews',
      name: 'Google review QR code',
      intro:
        'A Google review QR code opens the “write a review” box of your business on Google, with the stars ready to tap. Customers leave a review in a few seconds, without searching for you.',
      how: {
        title: 'How do I make a QR code for Google reviews?',
        steps: [
          'Find the Place ID of your business with Google’s Place ID Finder, or copy the review link from your Google Business Profile.',
          'Paste it here: the preview shows the code at once.',
          'Add a “Leave a review” frame, download it, and put it on the counter, the receipt or the table.',
        ],
      },
      tips: {
        title: 'Tips to get more reviews',
        items: [
          'Ask at the right moment: on the bill, the receipt, or the bag at checkout.',
          'Scan the code once yourself: it should open the review box of your business.',
          'Google doesn’t allow rewards for reviews: just ask, and reply to the reviews you get.',
        ],
      },
      faq: [
        {
          q: 'Where do I find my Place ID?',
          a: 'Search for your business in Google’s Place ID Finder: the ID starts with ChIJ. You can also use the “Ask for reviews” link from your Google Business Profile.',
        },
        {
          q: 'Will the review code stop working?',
          a: 'No. It holds Google’s own review link, with no redirect from us or anyone else. It works as long as your business is listed on Google.',
        },
        {
          q: 'Do customers need a Google account?',
          a: 'Yes, Google asks people to be signed in to leave a review. Most Android phones and many iPhones already are.',
        },
      ],
    },
    sepa: {
      title: 'Free SEPA payment QR code (EPC, GiroCode)',
      description:
        'Make an EPC QR code for SEPA transfers: banking apps fill in the IBAN, the name, the amount and the reference. Free, private, never expires.',
      h1: 'QR code for a SEPA payment',
      name: 'SEPA payment QR code',
      intro:
        'A SEPA payment QR code (the EPC standard, also called GiroCode) fills in a bank transfer in the payer’s banking app: your name, your IBAN, the amount and the reference. Nobody types an IBAN by hand.',
      how: {
        title: 'How do I make a QR code for a bank transfer?',
        steps: [
          'Type the beneficiary’s name and IBAN. The IBAN is checked as you type.',
          'Add the amount and a reference if you know them, or leave them for the payer.',
          'Download the code and put it on your invoice, your donation flyer or your door.',
        ],
      },
      tips: {
        title: 'Tips for payment codes',
        items: [
          'Test it with your own banking app before you print it on invoices.',
          'Many banking apps in Germany, Austria, the Netherlands and Belgium read it; elsewhere support varies by bank.',
          'Leave the amount empty for donations, so people choose what to give.',
        ],
      },
      faq: [
        {
          q: 'Is a SEPA QR code safe?',
          a: 'Scanning it pays nothing: it only fills in the transfer, and the payer checks and confirms it in their banking app. Your IBAN stays on your device while you make the code.',
        },
        {
          q: 'Which banks read the EPC QR code?',
          a: 'It is a European Payments Council standard. Most banking apps in Germany, Austria, the Netherlands, Belgium and Finland read it, and more banks add it every year.',
        },
        {
          q: 'Can I use it for payments in another currency?',
          a: 'No. The EPC QR code is for SEPA transfers in euros. For other payments, a link code to your payment page works better.',
        },
      ],
    },
  },
};
