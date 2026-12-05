import type { ReaderPage } from './types.ts';

export const de: ReaderPage = {
  title: 'QR-Code-Leser: Läuft dieser QR-Code ab?',
  description:
    'Lesen Sie jeden QR-Code aus einem Foto, Screenshot oder mit der Kamera und sehen Sie, ob er aufhören kann zu funktionieren. Kostenlos, ohne Upload.',
  h1: 'QR-Code-Leser und Ablauf-Check',
  name: 'QR-Code-Leser',
  intro:
    'Lesen Sie einen QR-Code aus einem Bild oder mit der Kamera, direkt im Browser. Wir zeigen Ihnen auch, ob der Code über einen kostenpflichtigen Dienst läuft und ausfallen kann, und helfen Ihnen, ihn durch einen Code zu ersetzen, der nie abläuft.',
  how: {
    title: 'Wie lese ich einen QR-Code aus einem Bild?',
    steps: [
      'Wählen Sie ein Foto oder einen Screenshot des Codes, ziehen Sie ihn hierher oder fügen Sie ihn ein. Auf dem Handy geht es auch mit der Kamera.',
      'Sehen Sie, was der Code enthält: einen Link, ein WLAN, einen Kontakt, einen Text …',
      'Prüfen Sie das Ergebnis. Hängt der Code von einem QR-Dienst ab, erstellen Sie einen statischen Code, der direkt auf die Zieladresse zeigt.',
    ],
  },
  expiry: {
    title: 'Warum funktionieren manche QR-Codes plötzlich nicht mehr?',
    paragraphs: [
      'Viele QR-Generatoren erstellen standardmäßig „dynamische“ Codes. Der gedruckte Code enthält nicht Ihre Adresse, sondern einen Kurzlink auf der Domain des Anbieters, der dann auf Ihre Seite weiterleitet.',
      'Diese Weiterleitung funktioniert nur, solange das Konto aktiv ist, das sie erstellt hat. Endet die Testphase, wird das Abo nicht verlängert oder schließt der Dienst, zeigt der Code einen Fehler oder Werbung statt Ihrer Seite, obwohl er schon auf Speisekarten oder Flyern gedruckt ist.',
      'Ein statischer Code enthält die Zieladresse selbst. Kein Server steht dazwischen, also kann nichts ablaufen. Dieser Leser erkennt die Kurzdomains von über 25 dynamischen QR-Diensten und Linkkürzern.',
    ],
  },
  faq: [
    {
      q: 'Wird mein Bild hochgeladen?',
      a: 'Nein. Ihr Browser liest das Bild auf Ihrem Gerät, und das Kamerabild verlässt es nie. Nichts vom Code wird an uns oder an andere gesendet.',
    },
    {
      q: 'Wie finde ich heraus, wohin ein dynamischer Code wirklich führt?',
      a: 'Öffnen Sie den Link einmal: Ihr Browser folgt der Weiterleitung und zeigt die Zieladresse. Kopieren Sie sie in das Feld unter dem Ergebnis, um einen statischen Code zu erstellen.',
    },
    {
      q: 'Kann ein Code mit einem Link zu meiner eigenen Website ablaufen?',
      a: 'Nein. Ein statischer Code, der direkt auf Ihre Website zeigt, funktioniert, solange es die Website gibt, ohne Konto oder Abo.',
    },
    {
      q: 'Warum findet der Leser nichts?',
      a: 'Das Foto ist vielleicht unscharf, zu klein oder schräg aufgenommen. Versuchen Sie ein schärferes Foto näher am Code, mit dem ganzen Code im Bild, oder nutzen Sie die Kamera.',
    },
  ],
  home: 'QR-Code-Generator',
  faqTitle: 'Häufige Fragen',
};
