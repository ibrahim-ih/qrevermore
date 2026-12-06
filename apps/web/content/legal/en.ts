import type { LegalContent } from './types.ts';

const en: LegalContent = {
  privacy: {
    title: 'Privacy policy',
    description:
      'How {name} handles your data: QR codes are made on your device, nothing you enter is sent to us, analytics cookies only if you accept, no account.',
    intro:
      '{name} has no accounts, asks for no email address and sells nothing. This page explains exactly what happens to what you enter and to the little data the service needs to run. {name} is a personal, non-commercial open-source project; its code is public at {repo}.',
    sections: [
      {
        heading: 'What you enter in the tool',
        body: [
          'The tool runs in your browser: what you type or open is processed on your device and never sent to us, unless you choose a feature that says it uses our server.',
          'When you use a server feature, your input travels over an encrypted connection to our server, is processed right away, and:',
          {
            list: [
              'the result is deleted after {ttl} minutes at most, and the tool deletes it as soon as it has been shown to you;',
              'jobs are stored under random identifiers, never linked to you, and nobody looks at them;',
              'your input is never used for anything other than what you asked for: no analysis, no training, no sharing.',
            ],
          },
        ],
      },
      {
        heading: 'Data needed to run the service',
        body: [
          'To protect the server against abuse, your IP address is used in memory for one minute to limit the number of requests. The free daily limit of {quota} server jobs is counted with a hash of your IP address mixed with a secret that changes every day, so it cannot be traced back to you or linked from one day to the next.',
          'Our server logs record errors and technical events. They never contain what you entered, download links or your IP address.',
        ],
      },
      {
        heading: 'Cookies and storage in your browser',
        body: [
          '{name} sets one functional cookie, NEXT_LOCALE, only if you choose a language with the language button; it remembers that choice for one year. Google Analytics cookies (_ga and _ga_…) are set only if you accept them in the banner shown on your first visit, and last 13 months at most. Refusing is as easy as accepting and changes nothing in the tool. Your answer is kept in your browser for six months, and you can change it at any time with “Cookie settings” at the bottom of every page. There are no advertising cookies.',
          'Your browser also keeps your light or dark theme on your device only. You can clear it at any time from your browser settings. The last 10 codes you download are also kept there, so you can reopen them; they never leave your device, and the “Clear history” button removes them. The styles you save under “My styles” are kept there too, and you can remove each one.',
          'When you copy a link to a design, the content and style are written after the # in the address. Browsers never send that part to any server, and the link leaves out Wi-Fi passwords and logos.',
        ],
      },
      {
        heading: 'Audience measurement and error reports',
        body: [
          'We count visits with Cloudflare Web Analytics, which uses no cookies, keeps no IP address and gives us only aggregated numbers. If you accept, Google Analytics also measures how the site is used: pages visited, where visitors come from, and a few events: the type of code chosen, a download (with its format, whether it has a logo and the style used), a code that may not scan (with the reason) and a language change. Google signals and ad personalization are off, the data is kept for 14 months, and Google may process it in the United States under the EU–US Data Privacy Framework. What you put in your codes, your logo and the part of the address after the # are never sent.',
          'When the site or the server hits an error, a technical report (the error, the page, the browser version) may be sent to our error monitoring service so we can fix it. These reports contain nothing you entered and no IP address.',
        ],
      },
      {
        heading: 'Service providers',
        body: [
          'These companies process data on our behalf, only to provide the service. The table below lists them with the country where the data is processed.',
        ],
        processors: true,
      },
      {
        heading: 'Legal basis and your rights',
        body: [
          'Under the GDPR, server jobs are based on your request (you start them), Google Analytics on your consent, which you can withdraw at any time, and abuse protection, visit counts and error reports on our legitimate interest in running a reliable service.',
          'Since we keep no account and no personal profile, we usually hold nothing that identifies you. You still have the right to access, correct or erase your data, and to object to its processing: write to {email}. You can also lodge a complaint with your data protection authority (in France, the CNIL).',
        ],
      },
      {
        heading: 'Changes',
        body: [
          'If this policy changes, the new version is published here with its date. Last update: {updated}.',
        ],
      },
    ],
  },
  terms: {
    title: 'Terms of use',
    description:
      'The rules for using {name}: a free QR code generator with no account, your rights over your codes, fair use and our limits.',
    intro:
      '{name} is a free online QR code generator, without account or subscription. By using it, you accept these simple terms.',
    sections: [
      {
        heading: 'The service',
        body: [
          '{name} runs in your browser, and some optional features use our server. It is offered free of charge, without registration, advertising or paid options.',
          'Server features are limited to {quota} jobs per day per connection. What runs in your browser has no limit.',
        ],
      },
      {
        heading: 'Your content',
        body: [
          'You keep every right over what you enter in the tool, and we claim none. You are responsible for having the right to use it. Results of server jobs are deleted as described in the privacy policy, within {ttl} minutes at most: keep your own copies.',
        ],
      },
      {
        heading: 'Fair use',
        body: [
          'Please do not:',
          {
            list: [
              'process content that is illegal or infringes someone else’s rights;',
              'make codes that lead to scams, malware, phishing or other harmful content;',
              'try to get around the limits, overload the server or automate requests at scale;',
              'attack the service, its security or other people’s data.',
            ],
          },
          'We may block access from a connection that breaks these rules, without notice.',
        ],
      },
      {
        heading: 'No warranty',
        body: [
          'We do our best to give accurate and reliable results, but the service is provided as it is, without any warranty of availability or results.',
          'Every code is read back on your device before you download it, but phones and reader apps differ: test your code on a few phones before printing it in quantity.',
          'To the extent permitted by law, we cannot be held liable for indirect damage, loss of data or loss of profit resulting from the use of the service. Nothing in these terms limits the rights you have as a consumer.',
        ],
      },
      {
        heading: 'Open source',
        body: [
          '{name} is a personal, non-commercial open-source project, run by a private individual rather than a company. Its source code is published under the MIT license at {repo}: anyone can read how it works. The name and logo of {name} are not covered by that license.',
        ],
      },
      {
        heading: 'Changes and applicable law',
        body: [
          'These terms may change; the version published here applies from its date. Last update: {updated}. They are governed by French law. For any question, write to {email}.',
        ],
      },
    ],
  },
  local: {
    privacy: {
      '0': [
        'QR codes are made entirely in your browser. The links, texts, Wi-Fi passwords, contact details and logos you enter are processed on your device and never sent to us. Logos are turned into an image on your device too. Nothing is uploaded, so there is nothing for us to store, look at or delete.',
        'The codes are static: what you enter is inside the code itself, not behind a redirect. Scanning one of your codes never goes through us, and we can’t see who scans it.',
        'Features that would need a server (codes you can edit after printing, scan statistics) are announced as coming soon, and nothing is sent anywhere in the meantime.',
      ],
      '1': [
        '{name} has no server that receives what you enter. Like any website, the pages are delivered by our host and its network, which process technical data such as your IP address only to serve the pages and protect them against attacks.',
      ],
      '5': [
        'Under the GDPR, Google Analytics is based on your consent, which you can withdraw at any time with “Cookie settings”; visit counts and error reports are based on our legitimate interest in running a reliable service. What you enter in the tool is never processed by us.',
        'Since we keep no account and no personal profile, we hold nothing that identifies you. You still have the right to access, correct or erase your data, and to object to its processing: write to {email}. You can also lodge a complaint with your data protection authority (in France, the CNIL).',
      ],
    },
    terms: {
      '0': [
        '{name} makes QR codes in your browser. It is offered free of charge, without registration, advertising, watermark or paid options, and without limits.',
        'Codes you can edit after printing and scan statistics are coming soon.',
      ],
      '1': [
        'You keep every right over what you enter in the tool, and we claim none. You are responsible for having the right to use it. Your content stays on your device: we never receive it.',
      ],
    },
  },
};

export default en;
