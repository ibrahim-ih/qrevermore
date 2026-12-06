import type { GuidesContent } from './types.ts';

export const de: GuidesContent = {
  ui: {
    title: 'Ratgeber zu QR-Codes',
    description:
      'Kurze, praktische Ratgeber: wie groß man QR-Codes druckt, welche Farben scannbar sind, statisch oder dynamisch, WLAN sicher teilen.',
    intro: 'Kurze Antworten auf die Fragen, die man sich vor dem Drucken eines QR-Codes stellt.',
  },
  guides: {
    'print-size': {
      title: 'Wie groß sollte ein QR-Code gedruckt werden?',
      description:
        'Die 10-zu-1-Regel: Ein QR-Code sollte mindestens ein Zehntel der Scan-Entfernung groß sein. Größen für Visitenkarten, Speisekarten, Plakate, Schilder.',
      h1: 'Wie groß sollte man einen QR-Code drucken?',
      intro:
        'Der Code sollte mindestens ein Zehntel der Entfernung messen, aus der er gescannt wird: 2 cm auf einer Visitenkarte in der Hand, 10 cm auf einem Plakat in 1 m Abstand, 30 cm auf einem Schild in 3 m Abstand.',
      sections: [
        {
          title: 'Was ist die 10-zu-1-Regel?',
          paragraphs: [
            'Handykameras lesen einen QR-Code mühelos, wenn seine Breite etwa ein Zehntel des Abstands zwischen Handy und Code beträgt. Doppelter Abstand heißt doppelte Größe.',
          ],
          list: [
            'Visitenkarte oder Etikett, in der Hand gescannt (20 cm): 2 cm.',
            'Tischaufsteller oder Speisekarte (30–50 cm): 3–5 cm.',
            'Flyer oder Plakat auf Armlänge (1 m): 10 cm.',
            'Schaufenster oder Schild (3 m): 30 cm.',
          ],
        },
        {
          title: 'Ändert der Inhalt die nötige Größe?',
          paragraphs: [
            'Ja. Je mehr der Code enthält, desto mehr Punkte hat er und desto kleiner wird jeder Punkt bei gleicher Größe. Ein kurzer Link ergibt einen einfachen Code, eine volle Visitenkarte einen dichten. Rechnen Sie bei dichten Codes 30 bis 50 % auf die obigen Größen auf.',
          ],
        },
        {
          title: 'Wie viel weißen Rand braucht ein QR-Code?',
          paragraphs: [
            'Lassen Sie rund um den Code einen leeren Rand von mindestens vier Punkten in einer hellen Farbe. Ohne ihn findet die Kamera die Kanten schlecht. QRevermore fügt ihn standardmäßig hinzu: Schneiden Sie ihn im Layout nicht ab.',
          ],
        },
        {
          title: 'PNG oder SVG für den Druck?',
          paragraphs: [
            'SVG bleibt in jeder Größe scharf und wird von Druckereien bevorzugt. Wenn Sie PNG nutzen, laden Sie es für große Formate mit 2048 oder 4096 Pixeln herunter und vergrößern Sie nie ein kleines Bild.',
          ],
        },
      ],
      cta: { type: 'url', label: 'QR-Code erstellen' },
    },
    colors: {
      title: 'QR-Code-Farben, die sich scannen lassen',
      description:
        'Welche Farben für QR-Codes funktionieren: dunkle Punkte auf hellem Grund, genug Kontrast, Vorsicht mit Logos. So gestalten Sie ohne Lesefehler.',
      h1: 'Welche Farben darf ein QR-Code haben?',
      intro:
        'Alle Farben funktionieren, solange die Punkte deutlich dunkler sind als der Hintergrund. Streben Sie einen Kontrast von mindestens 4,5 zu 1 an, halten Sie den Hintergrund hell und testen Sie den Code vor dem Druck.',
      sections: [
        {
          title: 'Warum müssen die Punkte dunkler sein als der Hintergrund?',
          paragraphs: [
            'Scanner suchen dunkle Module auf hellem Grund. Viele Handys lesen auch invertierte Codes (helle Punkte auf dunklem Grund), manche ältere Scanner und Apps aber nicht: Für den Druck ist das ein Risiko.',
          ],
        },
        {
          title: 'Wie viel Kontrast reicht?',
          paragraphs: [
            'Ein Kontrastverhältnis von 4,5:1 oder mehr ist sicher. Marineblau, Dunkelgrün, Bordeaux oder tiefes Violett auf Weiß sind gut; gelbe, hellgraue oder pastellfarbene Punkte nicht. QRevermore zeigt das Verhältnis und warnt unterhalb des sicheren Werts.',
          ],
          list: [
            'Gut: #111827 auf Weiß (17:1), #064e3b auf Weiß (10:1).',
            'Riskant: #9ca3af auf Weiß (2,5:1), Pastellfarben auf Creme.',
          ],
        },
        {
          title: 'Kann ich mein Logo einfügen?',
          paragraphs: [
            'Ja, bis etwa 30 % der Codebreite. Das Logo verdeckt Punkte: Nutzen Sie die höchste Fehlerkorrektur (H), die QRevermore automatisch einschaltet, sobald Sie ein Logo hinzufügen. Eine weiße Fläche hinter dem Logo hilft beim Lesen.',
          ],
        },
        {
          title: 'Was macht einen gestalteten Code noch unlesbar?',
          paragraphs: [
            'Unruhige Hintergrundbilder, Verläufe, die an einem Ende zu hell werden, und Ecken (die drei großen Quadrate) in blassen Farben. Prüfen Sie nach jeder Änderung, ob der Code scannbar bleibt: QRevermore liest ihn auf Ihrem Gerät nach und schlägt bei Bedarf eine Korrektur vor.',
          ],
        },
      ],
      cta: { type: 'url', label: 'QR-Code gestalten' },
    },
    'static-vs-dynamic': {
      title: 'Statischer oder dynamischer QR-Code?',
      description:
        'Statische QR-Codes enthalten den Inhalt und laufen nie ab. Dynamische gehen über einen Dienst und können ausfallen. Der Unterschied und wann man was nutzt.',
      h1: 'Statischer oder dynamischer QR-Code: der Unterschied',
      intro:
        'Ein statischer QR-Code enthält den Inhalt selbst und funktioniert für immer. Ein dynamischer enthält einen Kurzlink zu einem Dienst, der weiterleitet: Sie können das Ziel ändern, aber der Code funktioniert nur, solange der Dienst existiert.',
      sections: [
        {
          title: 'Was ist ein statischer QR-Code?',
          paragraphs: [
            'Link, Text oder WLAN-Daten stehen im Muster selbst. Beim Scannen ist kein Server beteiligt: Nichts kann ablaufen, pausiert werden oder den Scan verfolgen. Für einen neuen Inhalt erstellt man einen neuen Code.',
          ],
        },
        {
          title: 'Was ist ein dynamischer QR-Code?',
          paragraphs: [
            'Der Code zeigt auf eine Kurzadresse eines QR-Dienstes, die auf Ihren echten Link weiterleitet. Sie können das Ziel nach dem Druck ändern und Scans zählen. Endet aber das Abo oder schließt der Dienst, funktioniert kein gedruckter Code mehr.',
          ],
        },
        {
          title: 'Warum funktionieren manche „kostenlosen“ QR-Codes plötzlich nicht mehr?',
          paragraphs: [
            'Viele Generatoren erstellen standardmäßig dynamische Codes, die nur während einer Testphase kostenlos sind. Danach wird die Weiterleitung abgeschaltet oder zeigt Werbung, bis man zahlt. Restaurants und Geschäfte merken das oft erst nach Hunderten gedruckter Exemplare.',
          ],
        },
        {
          title: 'Welchen soll ich nehmen?',
          paragraphs: [
            'Nehmen Sie statisch, wenn sich der Inhalt nicht ändert: WLAN, Visitenkarte, eine eigene Speisekarten-Seite, eine Adresse. Nehmen Sie dynamisch nur, wenn Sie das Ziel wirklich ändern oder Scans zählen müssen, und nur bei einem Anbieter, der gedruckte Codes nie als Geisel nimmt.',
          ],
          list: [
            'Tipp: Um die Flexibilität eines dynamischen Codes mit einem statischen zu bekommen, verlinken Sie eine Seite Ihrer eigenen Website und ändern Sie diese Seite.',
          ],
        },
      ],
      cta: { type: 'url', label: 'Statischen QR-Code erstellen' },
    },
    'wifi-security': {
      title: 'Ist ein WLAN-QR-Code sicher?',
      description:
        'Ein WLAN-QR-Code enthält Ihr Passwort im Klartext. Wer es lesen kann, warum ein Gastnetz sicherer ist und was beim Passwortwechsel zu tun ist.',
      h1: 'Ist es sicher, das WLAN per QR-Code zu teilen?',
      intro:
        'Ein WLAN-QR-Code ist so sicher wie ein Passwort auf einer Karte: Wer ihn scannt oder fotografiert, kann sich verbinden. Teilen Sie ein Gastnetz, hängen Sie den Code dort auf, wo nur Gäste ihn sehen, und drucken Sie ihn neu, wenn sich das Passwort ändert.',
      sections: [
        {
          title: 'Was steht in einem WLAN-QR-Code?',
          paragraphs: [
            'Netzwerkname, Sicherheitstyp und Passwort, im Klartext. Jeder QR-Scanner zeigt sie an: Behandeln Sie den Code wie das Passwort selbst.',
          ],
        },
        {
          title: 'Wie teile ich mein WLAN sicher?',
          paragraphs: ['Ein paar Gewohnheiten halten Ihr Hauptnetz privat:'],
          list: [
            'Richten Sie am Router ein Gastnetz ein und teilen Sie nur dieses.',
            'Nutzen Sie WPA2 oder WPA3 mit einem langen Passwort.',
            'Hängen Sie den Code drinnen auf, nicht ins Schaufenster oder ins Internet.',
            'Ändern Sie das Gastpasswort ab und zu und drucken Sie einen neuen Code.',
          ],
        },
        {
          title: 'Ist ein verstecktes Netzwerk sicherer?',
          paragraphs: [
            'Kaum. Ein verstecktes Netzwerk sendet genug, um von jedem gefunden zu werden, der danach sucht. Der Code kann sich trotzdem verbinden: QRevermore hat dafür die Option „Verstecktes Netzwerk“.',
          ],
        },
        {
          title: 'Sieht QRevermore mein WLAN-Passwort?',
          paragraphs: [
            'Nein. Der Code wird in Ihrem Browser erstellt, nichts wird an einen Server gesendet. Auch der Design-Link, den Sie kopieren können, lässt das Passwort weg: Ein geteilter Link teilt nie Ihr WLAN.',
          ],
        },
      ],
      cta: { type: 'wifi', label: 'WLAN-QR-Code erstellen' },
    },
    'qr-code-not-working': {
      title: 'Warum funktioniert mein QR-Code nicht mehr?',
      description:
        'Ein QR-Code, der nicht mehr geht, war meist dynamisch: Sein Dienst hat die Weiterleitung beendet. So prüfen Sie Ihren und ersetzen ihn dauerhaft.',
      h1: 'Warum funktioniert mein QR-Code nicht mehr?',
      intro:
        'Meist war der Code dynamisch: Er lief über einen QR-Dienst, der auf Ihre Seite weiterleitete, und die Weiterleitung endete mit der Testphase oder dem Abo. Ein statischer Code enthält Ihren Link selbst, niemand kann ihn abschalten.',
      sections: [
        {
          title: 'War mein Code dynamisch?',
          paragraphs: [
            'Scannen Sie ihn oder öffnen Sie ein Foto in einem QR-Code-Scanner und sehen Sie sich die Adresse vor dem Öffnen an. Beginnt sie mit der Domain eines QR-Dienstes oder Linkkürzers statt Ihrer Website, hängt jeder Scan von diesem Dienst ab.',
          ],
          list: [
            'Ein dynamischer Code zeigt eine kurze Adresse auf fremder Domain.',
            'Ein statischer Code zeigt Ihre eigene Adresse oder direkt das WLAN, den Kontakt oder den Text.',
          ],
        },
        {
          title: 'Was kann einen Code sonst stoppen?',
          paragraphs: ['Stimmt die Adresse, liegt das Problem an der Seite oder am Druck.'],
          list: [
            'Die Seite wurde verschoben oder gelöscht: Der Code öffnet weiter die alte Adresse.',
            'Der Code ist für den Scanabstand zu klein.',
            'Zu wenig Kontrast, ein abgeschnittener Rand oder ein Logo, das zu viel verdeckt.',
          ],
        },
        {
          title: 'Wie repariere ich das, ohne alles neu zu drucken?',
          paragraphs: [
            'Wenn Sie die Zieladresse noch kontrollieren, leiten Sie sie auf die richtige Seite um. Läuft der Code über einen Dienst, den Sie nicht mehr bezahlen, lässt er sich nicht ändern: Erstellen Sie einen statischen Code mit der endgültigen Adresse und ersetzen Sie die Drucke, die meistgescannten zuerst.',
          ],
        },
        {
          title: 'Wie sorge ich dafür, dass der neue Code hält?',
          paragraphs: [
            'Machen Sie ihn statisch, mit einer Adresse, die Ihnen gehört, und testen Sie ihn vor dem Druck: QRevermore liest jeden Code auf Ihrem Gerät zurück und kann einen Scan aus der Ferne, unscharf oder beschädigt simulieren.',
          ],
        },
      ],
      cta: {
        type: 'url',
        label: 'Statischen Ersatzcode erstellen',
      },
    },
    'restaurant-menu-qr-code': {
      title: 'QR-Code für die Speisekarte erstellen',
      description:
        'Speisekarte online stellen, kostenlosen QR-Code ohne Ablauf erstellen, auf einen Tischaufsteller drucken und testen. Mit Größen und Tipps.',
      h1: 'Wie erstelle ich einen QR-Code für meine Speisekarte?',
      intro:
        'Stellen Sie die Speisekarte online (eine Seite Ihrer Website oder ein selbst gehostetes PDF), erstellen Sie einen statischen QR-Code mit dieser Adresse, drucken Sie ihn mindestens 3 cm breit auf einen Tischaufsteller und scannen Sie ihn einmal vom Stuhl aus, bevor Sie den Rest drucken.',
      sections: [
        {
          title: 'Wo sollte die Speisekarte liegen?',
          paragraphs: [
            'Unter einer Adresse, die Sie kontrollieren: eine Seite Ihrer Website oder ein PDF in Ihrem eigenen Speicher mit festem Link. So ändern Sie die Karte, ohne den Code anzufassen, und er funktioniert, solange die Adresse besteht.',
          ],
        },
        {
          title: 'Wie sollte der Code aussehen?',
          paragraphs: [
            'Dunkle Punkte auf hellem Grund, Ihre Farben im Rahmen und eine Aufforderung wie „Scannen für die Speisekarte“. Die Restaurant-Vorlage von QRevermore stellt das mit einem Klick ein, und der Text unter dem Code zeigt die Adresse für alle, die nicht scannen können.',
          ],
        },
        {
          title: 'Wie groß sollte ich ihn drucken?',
          paragraphs: [
            'Am Tisch wird aus 30 bis 50 cm gescannt, der Code braucht also 3 bis 5 cm. Ein gefalteter Tischaufsteller zeigt ihn zu beiden Tischseiten; ein Schaufensteraufkleber, der von der Straße gelesen wird, braucht 15 cm oder mehr.',
          ],
          list: [
            'Tischaufsteller oder Karte: 3–5 cm.',
            'Theke oder Wandplakat: 10 cm.',
            'Schaufenster: 15–30 cm.',
          ],
        },
        {
          title: 'Was prüfe ich vor dem Druck?',
          paragraphs: [
            'Scannen Sie einen Testdruck mit zwei verschiedenen Handys im Licht des Restaurants. Ein dunkler Gastraum ist die typische Falle: hoher Kontrast, und keine glänzende Laminierung, die spiegelt.',
          ],
        },
      ],
      cta: {
        type: 'url',
        label: 'QR-Code für die Speisekarte',
      },
    },
    'qr-code-with-logo': {
      title: 'QR-Code mit Logo erstellen',
      description:
        'Logo in einen QR-Code einfügen, ohne ihn unlesbar zu machen: unter 30 % der Breite, hohe Fehlerkorrektur, heller Hintergrund und ein Test. Kostenlos.',
      h1: 'Wie füge ich einem QR-Code ein Logo hinzu?',
      intro:
        'Halten Sie das Logo unter etwa 30 % der Codebreite, stellen Sie die Fehlerkorrektur auf H, legen Sie eine helle Fläche dahinter und prüfen Sie, ob der Code noch scannt. QRevermore stellt die Korrektur ein und prüft für Sie.',
      sections: [
        {
          title: 'Warum scannt ein QR-Code trotz fehlender Punkte?',
          paragraphs: [
            'QR-Codes enthalten redundante Daten, die Fehlerkorrektur. Auf Stufe H dürfen bis zu etwa 30 % des Codes fehlen, der Scanner rekonstruiert den Inhalt. Ein Logo verbraucht einen Teil dieser Reserve, deshalb muss es klein bleiben.',
          ],
        },
        {
          title: 'Wohin gehört das Logo?',
          paragraphs: [
            'In die Mitte. Verdecken Sie nie die drei großen Eckquadrate, an denen der Scanner den Code erkennt, und lassen Sie den Rand frei.',
          ],
        },
        {
          title: 'Welche Logodatei eignet sich?',
          paragraphs: [
            'Eine quadratische, einfache und klein gut lesbare Version: ein Symbol oder Initialen statt des vollen Schriftzugs. SVG oder ein PNG mit transparentem Hintergrund ergibt im Druck das sauberste Ergebnis.',
          ],
        },
        {
          title: 'Woher weiß ich, dass er noch scannt?',
          paragraphs: [
            'Testen Sie vor dem Druck. QRevermore liest den Code nach jeder Änderung auf Ihrem Gerät zurück, und der Robustheitstest simuliert einen Scan aus der Ferne, unscharf, bei wenig Licht oder beschädigt. Hakt es, verkleinern Sie das Logo oder kürzen den Inhalt.',
          ],
        },
      ],
      cta: {
        type: 'url',
        label: 'Logo in QR-Code einfügen',
      },
    },
  },
};
