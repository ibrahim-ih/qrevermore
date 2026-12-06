import type { TypePagesContent } from './types.ts';

export const de: TypePagesContent = {
  ui: {
    home: 'QR-Code-Generator',
    faqTitle: 'Häufige Fragen',
    otherTypes: 'Weitere QR-Codes, die Sie erstellen können',
  },
  pages: {
    url: {
      title: 'Kostenloser QR-Code für Link oder Website',
      description:
        'Machen Sie aus jedem Link einen QR-Code, der nie abläuft: Speisekarte, Website, Formular, Video. Kostenlos, ohne Anmeldung, auf Ihrem Gerät.',
      h1: 'QR-Code für einen Link',
      name: 'Link-QR-Code',
      intro:
        'Ein Link-QR-Code öffnet eine Webseite, sobald jemand die Handykamera darauf richtet. Der Link steckt im Code selbst und funktioniert, solange die Seite existiert.',
      how: {
        title: 'Wie erstelle ich einen QR-Code für einen Link?',
        steps: [
          'Fügen Sie die Adresse der Seite ein oder tippen Sie sie. https:// wird ergänzt, wenn es fehlt.',
          'Prüfen Sie die Vorschau und ändern Sie bei Bedarf Farben oder fügen Sie Ihr Logo hinzu.',
          'Laden Sie ihn als PNG oder SVG herunter und drucken Sie ihn oder bauen Sie ihn in Ihr Layout ein.',
        ],
      },
      tips: {
        title: 'Tipps für einen gut scannbaren Link',
        items: [
          'Kurze Links ergeben einfachere Codes: Entfernen Sie unnötige Tracking-Parameter.',
          'Testen Sie den Link auf Ihrem Handy, bevor Sie Hunderte Exemplare drucken.',
          'Wenn sich die Adresse ändern kann, verlinken Sie eine eigene Seite und ändern Sie diese.',
        ],
      },
      faq: [
        {
          q: 'Läuft mein Link-QR-Code ab?',
          a: 'Nein. Der Link steht im Code selbst, ohne Weiterleitung dazwischen. Er funktioniert, solange die Zielseite existiert.',
        },
        {
          q: 'Kann ich den Link nach dem Druck ändern?',
          a: 'Nicht bei einem statischen Code: Der Link ist Teil des Musters. Um ihn später zu ändern, verlinken Sie eine eigene Seite und ändern Sie diese.',
        },
        {
          q: 'Verfolgt der QR-Code, wer ihn scannt?',
          a: 'Nein. Ein statischer Code wird vom Handy gelesen, das den Link direkt öffnet. Niemand, auch wir nicht, sieht, wer ihn scannt.',
        },
      ],
    },
    text: {
      title: 'Kostenloser QR-Code für Text',
      description:
        'Speichern Sie Text in einem QR-Code: Nachricht, Seriennummer, Anleitung. Er erscheint auf dem Handy, auch ohne Internet. Kostenlos und privat.',
      h1: 'QR-Code für Text',
      name: 'Text-QR-Code',
      intro:
        'Ein Text-QR-Code zeigt einen Text auf dem Handy an, das ihn scannt, ganz ohne Internet. Ideal für kurze Nachrichten, Codes, Anleitungen oder Etiketten.',
      how: {
        title: 'Wie speichere ich Text in einem QR-Code?',
        steps: [
          'Tippen oder fügen Sie Ihren Text ein. Zeilenumbrüche bleiben erhalten.',
          'Achten Sie auf die Vorschau: Je mehr Text, desto dichter der Code.',
          'Laden Sie ihn als PNG oder SVG herunter und drucken Sie ihn dort, wo er gebraucht wird.',
        ],
      },
      tips: {
        title: 'Tipps für Text-Codes',
        items: [
          'Bleiben Sie unter einigen Hundert Zeichen, damit der Code leicht scannbar bleibt.',
          'Lange Texte gehören auf eine Webseite: Erstellen Sie dann einen Link-Code.',
          'Umlaute, Arabisch und Emoji funktionieren: Der Text wird als UTF-8 gespeichert.',
        ],
      },
      faq: [
        {
          q: 'Braucht man Internet, um einen Text-QR-Code zu lesen?',
          a: 'Nein. Der Text steckt im Code, das Handy zeigt ihn auch offline an.',
        },
        {
          q: 'Wie viel Text passt in einen QR-Code?',
          a: 'Theoretisch etwa 2.900 Buchstaben, aber der Code wird schon viel früher schwer scannbar. Einige Hundert Zeichen sind für den Druck eine gute Grenze.',
        },
        {
          q: 'Wird mein Text an Ihren Server gesendet?',
          a: 'Nein. Der Code wird in Ihrem Browser erstellt, der Text verlässt nie Ihr Gerät.',
        },
      ],
    },
    wifi: {
      title: 'Kostenloser WLAN-QR-Code-Generator',
      description:
        'Gäste verbinden sich per QR-Code mit Ihrem WLAN, ohne das Passwort zu tippen. iPhone und Android. Kostenlos, das Passwort bleibt auf Ihrem Gerät.',
      h1: 'WLAN-QR-Code',
      name: 'WLAN-QR-Code',
      intro:
        'Mit einem WLAN-QR-Code verbinden sich Gäste mit Ihrem Netzwerk, indem sie die Kamera darauf richten, ohne das Passwort zu buchstabieren. iPhone- und Android-Kameras lesen ihn beide.',
      how: {
        title: 'Wie erstelle ich einen WLAN-QR-Code?',
        steps: [
          'Geben Sie den Netzwerknamen genau so ein, wie er erscheint, und das Passwort.',
          'Wählen Sie die Sicherheit: WPA für fast alle Netzwerke zu Hause und im Büro.',
          'Laden Sie den Code herunter und drucken Sie ihn für den Kühlschrank, den Empfang oder den Tisch.',
        ],
      },
      tips: {
        title: 'Tipps für einen funktionierenden WLAN-Code',
        items: [
          'Netzwerkname und Passwort unterscheiden Groß- und Kleinschreibung: Übernehmen Sie sie exakt.',
          'Im Geschäft: Richten Sie ein Gastnetz ein und teilen Sie dieses.',
          'Wenn Sie das Passwort ändern, drucken Sie einen neuen Code: Der alte funktioniert dann nicht mehr.',
        ],
      },
      faq: [
        {
          q: 'Ist es sicher, das WLAN per QR-Code zu teilen?',
          a: 'So sicher, wie das Passwort auf eine Karte zu schreiben: Wer ihn scannt, kann sich verbinden. Teilen Sie ein Gastnetz, damit Ihr Hauptnetz privat bleibt.',
        },
        {
          q: 'Funktioniert das auf iPhone und Android?',
          a: 'Ja. Die eingebaute Kamera von iPhone und Android erkennt WLAN-Codes und bietet an, dem Netzwerk beizutreten.',
        },
        {
          q: 'Sieht QRevermore mein WLAN-Passwort?',
          a: 'Nein. Der Code wird in Ihrem Browser erstellt: Ihr Passwort verlässt nie Ihr Gerät und wird uns nie gesendet.',
        },
      ],
    },
    vcard: {
      title: 'Kostenloser vCard-QR-Code für Kontakte',
      description:
        'Teilen Sie Ihre Kontaktdaten per QR-Code: Telefon, E-Mail, Firma, Adresse. Das Handy speichert sie mit einem Tipp. Kostenlos und privat.',
      h1: 'QR-Code für Visitenkarten (vCard)',
      name: 'Kontakt-QR-Code',
      intro:
        'Ein Kontakt-QR-Code enthält eine digitale Visitenkarte (vCard). Beim Scannen bietet das Handy an, Ihren Namen, Ihre Telefonnummer, E-Mail und Adresse in die Kontakte zu übernehmen.',
      how: {
        title: 'Wie erstelle ich einen QR-Code mit meinen Kontaktdaten?',
        steps: [
          'Geben Sie Ihren Namen und die Angaben ein, die Sie teilen möchten. Leere Felder entfallen.',
          'Fügen Sie Ihr Logo oder Ihre Farben hinzu, wenn der Code auf eine Visitenkarte kommt.',
          'Laden Sie ihn als SVG für die Druckerei oder als PNG für die E-Mail-Signatur herunter.',
        ],
      },
      tips: {
        title: 'Tipps für Visitenkarten',
        items: [
          'Weniger Felder ergeben einen kleineren Code: Behalten Sie das Wesentliche.',
          'Drucken Sie ihn auf einer Visitenkarte mindestens 2 cm breit.',
          'Nutzen Sie das internationale Format für Telefonnummern, z. B. +49 151 23456789.',
        ],
      },
      faq: [
        {
          q: 'Was passiert, wenn jemand meinen Kontakt-QR-Code scannt?',
          a: 'Das Handy zeigt Ihre Visitenkarte und bietet an, sie zu den Kontakten hinzuzufügen, ganz ohne Tippen.',
        },
        {
          q: 'Kann ich meine Daten später ändern?',
          a: 'Die Daten stecken im Code, also braucht eine neue Version einen neuen Code. Deshalb funktioniert er auch für immer.',
        },
        {
          q: 'Werden Umlaute und nicht-lateinische Namen unterstützt?',
          a: 'Ja. Namen auf Arabisch, mit Umlauten oder in jeder Schrift werden als UTF-8 gespeichert und korrekt angezeigt.',
        },
      ],
    },
    email: {
      title: 'Kostenloser E-Mail-QR-Code-Generator',
      description:
        'Erstellen Sie einen QR-Code, der eine neue E-Mail mit Adresse, Betreff und Nachricht öffnet, bereit zum Senden. Kostenlos, ohne Anmeldung.',
      h1: 'E-Mail-QR-Code',
      name: 'E-Mail-QR-Code',
      intro:
        'Ein E-Mail-QR-Code öffnet die Mail-App des Handys mit einer neuen, schon adressierten Nachricht, auf Wunsch mit Betreff und Text. Man muss nur noch auf Senden tippen.',
      how: {
        title: 'Wie erstelle ich einen E-Mail-QR-Code?',
        steps: [
          'Geben Sie die Adresse ein, an die die Nachrichten gehen sollen.',
          'Fügen Sie einen Betreff und eine Nachricht hinzu, um Tipparbeit zu sparen (optional).',
          'Laden Sie den Code herunter und setzen Sie ihn auf Flyer, Plakat oder Verpackung.',
        ],
      },
      tips: {
        title: 'Tipps für E-Mail-Codes',
        items: [
          'Ein klarer Betreff wie „Tischreservierung“ hilft beim Sortieren der Antworten.',
          'Halten Sie die vorausgefüllte Nachricht kurz: Sie kann noch bearbeitet werden.',
          'Nutzen Sie eine Adresse, die Sie oft lesen, oder eine eigene für die Aktion.',
        ],
      },
      faq: [
        {
          q: 'Welche Mail-App öffnet sich beim Scannen?',
          a: 'Die Standard-Mail-App des Handys, etwa Mail auf dem iPhone oder Gmail auf Android.',
        },
        {
          q: 'Wird die E-Mail automatisch gesendet?',
          a: 'Nein. Die Nachricht wird nur vorbereitet: Die Person entscheidet, ob sie sie sendet.',
        },
        {
          q: 'Kann ich mehrere Empfänger angeben?',
          a: 'Dieser Generator verwendet eine Adresse, was Handys am zuverlässigsten verarbeiten.',
        },
      ],
    },
    sms: {
      title: 'Kostenloser SMS-QR-Code-Generator',
      description:
        'Erstellen Sie einen QR-Code, der eine SMS an Ihre Nummer öffnet, mit fertigem Text. Ideal für Anmeldungen und Bestellungen. Kostenlos und privat.',
      h1: 'SMS-QR-Code',
      name: 'SMS-QR-Code',
      intro:
        'Ein SMS-QR-Code öffnet die Nachrichten-App des Handys mit Ihrer Nummer und einem fertigen Text. Ein Tipp auf Senden genügt.',
      how: {
        title: 'Wie erstelle ich einen SMS-QR-Code?',
        steps: [
          'Geben Sie die Nummer ein, die die Nachrichten empfängt.',
          'Schreiben Sie den Text, den die Leute senden, etwa „Tisch für 2 reservieren“.',
          'Laden Sie den Code herunter und drucken Sie ihn dort, wo er gebraucht wird.',
        ],
      },
      tips: {
        title: 'Tipps für SMS-Codes',
        items: [
          'Nutzen Sie das internationale Format, damit es auch für Gäste aus dem Ausland funktioniert.',
          'Ein Stichwort in der Nachricht („MENÜ“, „INFO“) erleichtert das Sortieren.',
          'Für die sendende Person können die üblichen SMS-Kosten anfallen.',
        ],
      },
      faq: [
        {
          q: 'Wird die SMS automatisch gesendet?',
          a: 'Nein. Das Handy öffnet die fertige Nachricht, und die Person entscheidet, ob sie sie sendet.',
        },
        {
          q: 'Funktioniert das auf iPhone und Android?',
          a: 'Ja. Beide Kameras erkennen SMS-Codes und öffnen die Nachrichten-App.',
        },
        {
          q: 'Kann ich die Nachricht leer lassen?',
          a: 'Ja. Der Code öffnet dann einfach eine neue Nachricht an Ihre Nummer.',
        },
      ],
    },
    phone: {
      title: 'Kostenloser QR-Code zum Anrufen',
      description:
        'Erstellen Sie einen QR-Code, der Ihre Nummer mit einem Tipp anruft: Geschäft, Taxi, Hotline, Plakat. Kostenlos, ohne Anmeldung, PNG oder SVG.',
      h1: 'QR-Code für einen Anruf',
      name: 'Telefon-QR-Code',
      intro:
        'Ein Telefon-QR-Code zeigt Ihre Nummer auf dem Bildschirm der scannenden Person an, bereit zum Anrufen mit einem Tipp. Kein Tippen, keine Zahlendreher.',
      how: {
        title: 'Wie erstelle ich einen QR-Code, der eine Nummer anruft?',
        steps: [
          'Geben Sie die Nummer ein, am besten mit Ländervorwahl.',
          'Passen Sie die Farben an Ihr Plakat oder Schaufenster an.',
          'Laden Sie den Code herunter und drucken Sie ihn neben die Nummer.',
        ],
      },
      tips: {
        title: 'Tipps für Anruf-Codes',
        items: [
          'Schreiben Sie die Nummer auch als Text neben den Code, für alle ohne Kamera-App.',
          'Ein Rahmen mit „Scannen, um uns anzurufen“ zeigt, wofür der Code da ist.',
          'Nutzen Sie das internationale Format, wenn auch Gäste aus dem Ausland anrufen.',
        ],
      },
      faq: [
        {
          q: 'Startet der Scan den Anruf sofort?',
          a: 'Nein. Das Handy zeigt die Nummer und fragt, bevor es anruft.',
        },
        {
          q: 'Kann ich eine Festnetznummer nutzen?',
          a: 'Ja. Jede anrufbare Nummer funktioniert, Festnetz oder Mobil.',
        },
        {
          q: 'Funktioniert der Code noch, wenn ich die Nummer wechsle?',
          a: 'Die Nummer steckt im Code: Eine neue Nummer braucht einen neuen Code.',
        },
      ],
    },
    whatsapp: {
      title: 'Kostenloser WhatsApp-QR-Code-Generator',
      description:
        'Erstellen Sie einen QR-Code, der einen WhatsApp-Chat mit Ihnen öffnet, mit fertiger Nachricht. Für Geschäfte, Restaurants und Selbstständige.',
      h1: 'WhatsApp-QR-Code',
      name: 'WhatsApp-QR-Code',
      intro:
        'Ein WhatsApp-QR-Code öffnet einen Chat mit Ihrer Nummer in WhatsApp, mit einer schon geschriebenen ersten Nachricht. Kunden schreiben Ihnen, ohne Ihre Nummer zu speichern.',
      how: {
        title: 'Wie erstelle ich einen WhatsApp-QR-Code?',
        steps: [
          'Geben Sie Ihre WhatsApp-Nummer mit Ländervorwahl ein, z. B. +49 151 23456789.',
          'Schreiben Sie eine erste Nachricht, etwa „Hallo, ich möchte bestellen“.',
          'Laden Sie den Code für Theke, Flyer oder Liefertüten herunter.',
        ],
      },
      tips: {
        title: 'Tipps für WhatsApp-Codes',
        items: [
          'Die Nummer braucht die Ländervorwahl: Lokale Nummern wie 0151… funktionieren nicht.',
          'Eine vorausgefüllte Nachricht verrät Ihnen, wo der Kunde den Code gefunden hat.',
          'Nutzen Sie eine WhatsApp-Business-Nummer, um Arbeit und Privates zu trennen.',
        ],
      },
      faq: [
        {
          q: 'Muss die Person meine Nummer speichern?',
          a: 'Nein. Der Code öffnet den Chat direkt, ohne Sie zu den Kontakten hinzuzufügen.',
        },
        {
          q: 'Und wenn WhatsApp nicht installiert ist?',
          a: 'Der Link öffnet eine WhatsApp-Seite, die anbietet, die App zu installieren oder im Browser weiterzumachen.',
        },
        {
          q: 'Ist das ein offizielles WhatsApp-Werkzeug?',
          a: 'Nein. Es nutzt das öffentliche Linkformat wa.me, das WhatsApp für Click-to-Chat anbietet.',
        },
      ],
    },
    location: {
      title: 'Kostenloser QR-Code für einen Ort',
      description:
        'Erstellen Sie einen QR-Code, der eine Adresse oder GPS-Koordinaten in der Karten-App öffnet, bereit für die Route. Kostenlos, iPhone und Android.',
      h1: 'Standort-QR-Code',
      name: 'Standort-QR-Code',
      intro:
        'Ein Standort-QR-Code öffnet einen Ort in der Karten-App des Handys, bereit für die Route. Nutzen Sie eine Adresse oder GPS-Koordinaten.',
      how: {
        title: 'Wie erstelle ich einen QR-Code für einen Ort?',
        steps: [
          'Geben Sie eine Adresse, einen Ortsnamen oder Koordinaten wie „52.5163, 13.3777“ ein.',
          'Behalten Sie den Kartenlink (iPhone und Android) oder wählen Sie einen geo:-Link für Android.',
          'Laden Sie den Code für Einladungen, Schilder oder Lieferscheine herunter.',
        ],
      },
      tips: {
        title: 'Tipps für Standort-Codes',
        items: [
          'Koordinaten sind am genauesten: Kopieren Sie sie aus Ihrer Karten-App.',
          'Bei einem Lokal hilft der Name in der Adresse, damit die Karte den richtigen Ort findet.',
          'Testen Sie den Code einmal: Die Markierung sollte am Eingang liegen, nicht hinter dem Gebäude.',
        ],
      },
      faq: [
        {
          q: 'Welche Karten-App öffnet sich?',
          a: 'Der Kartenlink öffnet Google Maps oder die Standard-Karten-App auf iPhone und Android.',
        },
        {
          q: 'Was ist die geo:-Option?',
          a: 'Ein Standard-Ortslink, den Android in der Karten-App nach Wahl öffnet. Die iPhone-Kamera unterstützt ihn nicht.',
        },
        {
          q: 'Wie finde ich die Koordinaten eines Ortes?',
          a: 'In den meisten Karten-Apps lange auf die Stelle drücken: Breiten- und Längengrad erscheinen und lassen sich kopieren.',
        },
      ],
    },
    event: {
      title: 'Kostenloser QR-Code für Kalendertermine',
      description:
        'Erstellen Sie einen QR-Code, der Ihren Termin in den Handykalender einträgt: Titel, Datum, Uhrzeit, Ort. Für Plakate, Einladungen und Tickets.',
      h1: 'QR-Code für Kalendertermine',
      name: 'Termin-QR-Code',
      intro:
        'Ein Termin-QR-Code bietet an, Ihre Veranstaltung mit Datum, Uhrzeit, Ort und Details in den Kalender der scannenden Person einzutragen. So vergisst niemand den Termin.',
      how: {
        title: 'Wie erstelle ich einen QR-Code für einen Termin?',
        steps: [
          'Geben Sie dem Termin einen Namen, Datum und Uhrzeit des Beginns und bei Bedarf ein Ende.',
          'Fügen Sie den Ort und eine kurze Beschreibung hinzu.',
          'Laden Sie den Code für Plakat, Einladung oder Ticket herunter.',
        ],
      },
      tips: {
        title: 'Tipps für Termin-Codes',
        items: [
          'Uhrzeiten sind lokal: Der Termin erscheint auf jedem Handy zur gedruckten Uhrzeit.',
          'Nutzen Sie „Ganztägig“ für Messen, Feiertage und Festivals.',
          'Halten Sie die Beschreibung kurz: Details gehören auf Ihre Website.',
        ],
      },
      faq: [
        {
          q: 'Funktioniert das mit Apple Kalender und Google Kalender?',
          a: 'Ja. Der Code nutzt das Standardformat iCalendar, das beide verstehen.',
        },
        {
          q: 'Und die Zeitzonen?',
          a: 'Die Uhrzeit ist „gleitend“: Der Termin erscheint zur gedruckten Uhrzeit, wo auch immer das Handy ist, so wie es ein Plakat meint.',
        },
        {
          q: 'Kann ich den Termin nach dem Druck ändern?',
          a: 'Nein, die Angaben stecken im Code. Drucken Sie einen neuen Code, wenn sich das Datum ändert.',
        },
      ],
    },
    social: {
      title: 'Gratis QR-Code für Instagram, TikTok und mehr',
      description:
        'Erstellen Sie einen QR-Code, der Ihr Instagram-, TikTok-, Facebook-, YouTube-, LinkedIn-, X- oder Telegram-Profil öffnet. Gratis, ohne Ablauf.',
      h1: 'QR-Code für Social Media',
      name: 'Social-Media-QR-Code',
      intro:
        'Ein Social-Media-QR-Code öffnet Ihr Profil in der App von Instagram, TikTok, Facebook, YouTube, LinkedIn, X oder Telegram: Man folgt Ihnen mit einem Scan, ohne nach Ihrem Namen zu suchen.',
      how: {
        title: 'Wie erstelle ich einen QR-Code für meine Social-Media-Profile?',
        steps: [
          'Wählen Sie das Netzwerk und geben Sie Ihren Benutzernamen ein, mit oder ohne @.',
          'Prüfen Sie die Vorschau und fügen Sie bei Bedarf das Logo des Netzwerks oder einen Rahmen „Folgen Sie uns“ hinzu.',
          'Laden Sie ihn als PNG, SVG oder PDF für Schaufenster, Flyer oder Verpackung herunter.',
        ],
      },
      tips: {
        title: 'Tipps für Social-Media-Codes',
        items: [
          'Scannen Sie den Code vor dem Druck mit Ihrem Handy: Er muss Ihr eigenes Profil öffnen.',
          'Wenn Sie Ihren Benutzernamen ändern, findet der alte Code Sie nicht mehr: Erstellen Sie einen neuen.',
          'Ein Code pro Netzwerk ist am einfachsten. Für mehrere Profile verlinken Sie eine Seite, die alle auflistet.',
        ],
      },
      faq: [
        {
          q: 'Läuft ein Social-Media-QR-Code ab?',
          a: 'Nein. Der Code enthält den Link zu Ihrem Profil selbst, ohne Dienst dazwischen. Er funktioniert, solange Ihr Profil unter diesem Benutzernamen existiert.',
        },
        {
          q: 'Öffnet er die App oder die Website?',
          a: 'Auf einem Handy mit installierter App öffnen Instagram, TikTok, YouTube und die anderen das Profil in ihrer App. Sonst öffnet es sich im Browser.',
        },
        {
          q: 'Geht das auch für eine Seite, einen Kanal oder eine Gruppe?',
          a: 'Ja. Fügen Sie statt des Benutzernamens den Link der Seite, des Kanals oder der Gruppe ein, und der Code öffnet sie.',
        },
      ],
    },
    review: {
      title: 'Kostenloser QR-Code für Google-Bewertungen',
      description:
        'Mehr Google-Bewertungen: ein QR-Code, der das Bewertungsfenster Ihres Unternehmens öffnet. Kostenlos, ohne Anmeldung und Abo, läuft nie ab.',
      h1: 'QR-Code für Google-Bewertungen',
      name: 'Google-Bewertungs-QR-Code',
      intro:
        'Ein QR-Code für Google-Bewertungen öffnet das Fenster „Rezension schreiben“ Ihres Unternehmens bei Google, mit den Sternen zum Antippen. Kunden bewerten Sie in Sekunden, ohne Sie zu suchen.',
      how: {
        title: 'Wie erstelle ich einen QR-Code für Google-Bewertungen?',
        steps: [
          'Suchen Sie die Place ID Ihres Unternehmens mit dem Tool von Google, oder kopieren Sie den Bewertungslink aus Ihrem Google-Unternehmensprofil.',
          'Fügen Sie ihn hier ein: Die Vorschau zeigt den Code sofort.',
          'Fügen Sie einen Rahmen „Scannen und bewerten“ hinzu, laden Sie ihn herunter und legen Sie ihn auf Theke, Beleg oder Tisch.',
        ],
      },
      tips: {
        title: 'Tipps für mehr Bewertungen',
        items: [
          'Fragen Sie im richtigen Moment: auf der Rechnung, dem Kassenbon oder der Tüte an der Kasse.',
          'Scannen Sie den Code einmal selbst: Er muss das Bewertungsfenster Ihres Unternehmens öffnen.',
          'Google verbietet Belohnungen für Bewertungen: Fragen Sie einfach und antworten Sie auf die Bewertungen.',
        ],
      },
      faq: [
        {
          q: 'Wo finde ich meine Place ID?',
          a: 'Suchen Sie Ihr Unternehmen im Place ID Finder von Google: Die ID beginnt mit ChIJ. Sie können auch den Link „Nach Rezensionen fragen“ aus Ihrem Google-Unternehmensprofil nehmen.',
        },
        {
          q: 'Kann der Bewertungscode aufhören zu funktionieren?',
          a: 'Nein. Er enthält den offiziellen Bewertungslink von Google, ohne Weiterleitung durch uns oder andere. Er funktioniert, solange Ihr Unternehmen bei Google steht.',
        },
        {
          q: 'Brauchen Kunden ein Google-Konto?',
          a: 'Ja, Google verlangt eine Anmeldung, um eine Bewertung abzugeben. Die meisten Android-Handys und viele iPhones sind bereits angemeldet.',
        },
      ],
    },
    sepa: {
      title: 'Kostenloser GiroCode: SEPA-QR-Code (EPC)',
      description:
        'Erstellen Sie einen GiroCode für SEPA-Überweisungen: Die Banking-App übernimmt IBAN, Name, Betrag und Verwendungszweck. Gratis, privat, ohne Ablauf.',
      h1: 'QR-Code für eine SEPA-Zahlung',
      name: 'SEPA-Zahlungs-QR-Code',
      intro:
        'Ein SEPA-QR-Code (EPC-Standard, in Deutschland als GiroCode bekannt) füllt eine Überweisung in der Banking-App des Zahlers aus: Ihr Name, Ihre IBAN, der Betrag und der Verwendungszweck. Niemand tippt mehr eine IBAN ab.',
      how: {
        title: 'Wie erstelle ich einen QR-Code für eine Überweisung?',
        steps: [
          'Geben Sie Namen und IBAN des Empfängers ein. Die IBAN wird beim Tippen geprüft.',
          'Ergänzen Sie Betrag und Verwendungszweck, wenn Sie sie kennen, oder überlassen Sie sie dem Zahler.',
          'Laden Sie den Code herunter und drucken Sie ihn auf Rechnung, Spendenaufruf oder Tür.',
        ],
      },
      tips: {
        title: 'Tipps für Zahlungscodes',
        items: [
          'Testen Sie ihn mit Ihrer eigenen Banking-App, bevor Sie ihn auf Rechnungen drucken.',
          'Die meisten Banking-Apps in Deutschland, Österreich, den Niederlanden und Belgien lesen ihn; anderswo hängt es von der Bank ab.',
          'Lassen Sie den Betrag bei Spenden leer, damit jeder selbst wählt.',
        ],
      },
      faq: [
        {
          q: 'Ist ein SEPA-QR-Code sicher?',
          a: 'Das Scannen bezahlt nichts: Es füllt nur die Überweisung aus, die der Zahler in seiner Banking-App prüft und bestätigt. Ihre IBAN bleibt beim Erstellen auf Ihrem Gerät.',
        },
        {
          q: 'Welche Banken lesen den EPC-QR-Code?',
          a: 'Er ist ein Standard des European Payments Council. Die meisten Banking-Apps in Deutschland, Österreich, den Niederlanden, Belgien und Finnland lesen ihn, und jedes Jahr kommen Banken dazu.',
        },
        {
          q: 'Geht das auch für andere Währungen?',
          a: 'Nein. Der EPC-QR-Code ist für SEPA-Überweisungen in Euro. Für andere Zahlungen eignet sich ein Link-Code zu Ihrer Zahlungsseite besser.',
        },
      ],
    },
  },
};
