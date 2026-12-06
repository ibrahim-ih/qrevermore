import type { BatchPage } from './types.ts';

export const de: BatchPage = {
  title: 'QR-Codes in großer Menge erstellen: CSV zu ZIP',
  description:
    'Erstellen Sie Hunderte QR-Codes auf einmal aus einer CSV-Datei oder einer Linkliste. Ein Stil für alle, PNG, SVG oder PDF in einem ZIP. Kostenlos, ohne Konto.',
  h1: 'QR-Codes in großer Menge erstellen',
  name: 'Massenerstellung',
  intro:
    'Fügen Sie eine Liste von Links ein oder öffnen Sie eine CSV-Datei: Sie erhalten einen QR-Code pro Zeile, alle im selben Stil, zusammen als ZIP heruntergeladen. Die Codes entstehen in Ihrem Browser und laufen nie ab.',
  how: {
    title: 'Wie erstelle ich viele QR-Codes auf einmal?',
    steps: [
      'Fügen Sie Ihre Links ein, einen pro Zeile, oder öffnen Sie eine CSV-Datei aus Excel, Google Sheets oder Numbers.',
      'Wählen Sie einen Stil (einen von uns oder einen im Generator gespeicherten), das Dateiformat und auf Wunsch den Text unter jedem Code.',
      'Laden Sie das ZIP herunter: Jeder Code ist eine Datei mit dem Namen seiner Zeile, bereit für die Druckerei oder Ihre Website.',
    ],
  },
  csv: {
    title: 'Wie muss meine CSV-Datei aussehen?',
    paragraphs: [
      'Die einfachste Datei ist eine Liste von Links, einer pro Zeile. Mit einer zweiten Spalte benennen Sie jede Datei, zum Beispiel „Tisch 12“ oder eine Artikelnummer.',
      'Mit einer Kopfzeile dürfen die Spalten in beliebiger Reihenfolge stehen: „url“ (oder „link“, „inhalt“, „text“) für den Inhalt des Codes, „dateiname“ oder „name“ für den Dateinamen und „beschriftung“ für eine Textzeile unter dem Code.',
      'Kommas, Semikolons und Tabulatoren funktionieren, Umlaute bleiben erhalten. Eine Zeile ohne gültigen Link wird zu einem Textcode; bis zu 500 Zeilen werden auf einmal erstellt.',
    ],
  },
  faq: [
    {
      q: 'Wird meine Liste irgendwo hochgeladen?',
      a: 'Nein. Ihr Browser liest die Datei und zeichnet jeden Code auf Ihrem Gerät. Nichts wird an uns gesendet, Ihre Produktlinks oder Gästelisten bleiben privat.',
    },
    {
      q: 'Laufen diese QR-Codes ab?',
      a: 'Nie. Es sind statische Codes: Jeder enthält seinen Link oder Text selbst, ohne Weiterleitung über unsere Server. Sie funktionieren, solange die Zieladresse existiert.',
    },
    {
      q: 'Kann ich mein Logo und meine Farben verwenden?',
      a: 'Ja. Gestalten Sie den Code einmal im Generator mit Logo und Farben, speichern Sie ihn unter „Meine Stile“ und wählen Sie diesen Stil hier: Alle Codes der Liste erhalten ihn.',
    },
    {
      q: 'Welches Format soll ich wählen?',
      a: 'PNG für Dokumente, Präsentationen und Websites; SVG oder PDF für Druckereien und Grafikprogramme, da sie in jeder Größe scharf bleiben.',
    },
  ],
  home: 'QR-Code-Generator',
  faqTitle: 'Häufige Fragen',
};
