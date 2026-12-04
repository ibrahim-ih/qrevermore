# @qrevermore/qr

The QR engine, in pure TypeScript. Everything runs on the device: nothing is sent anywhere.

```ts
import { createQrSvg, qrFileName, svgToPng } from '@qrevermore/qr';

const content = { type: 'wifi', ssid: 'Home', password: 'secret123', security: 'WPA' } as const;
const { payload, matrix, svg } = createQrSvg(content, { foreground: '#111827', quietZone: 4 });
const png = await svgToPng(svg, 1024); // browser only
const name = qrFileName(content, 'png'); // qrevermore-wifi-home.png
```

| Module        | Role                                                                                                     |
| ------------- | -------------------------------------------------------------------------------------------------------- |
| `payload/`    | One builder per content type (URL, text, Wi-Fi, vCard 3.0, email, SMS, phone, WhatsApp, location, event) |
| `encode.ts`   | Payload → module matrix with [`uqr`](https://github.com/unjs/uqr), error correction L/M/Q/H              |
| `svg.ts`      | Matrix → SVG: colors, eye color, quiet zone (2–8), size, accessible name                                 |
| `png.ts`      | SVG → PNG blob through a canvas (64–4096 px)                                                             |
| `filename.ts` | `qrevermore-<type>-<slug>.<ext>`                                                                         |
| `errors.ts`   | `QrError` with a code the UI translates                                                                  |

Text outside the QR numeric and alphanumeric sets is stored as UTF-8 bytes (no ECI header), which
phone cameras read correctly for Arabic, accents and emoji.

## Tests

`pnpm test` runs the unit tests and `test/roundtrip.test.ts`: every content type, in several
styles, is rendered to SVG, rasterized with resvg and decoded with jsQR, and must give back its
exact payload.
