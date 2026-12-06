import type { LegalContent } from './types.ts';

const de: LegalContent = {
  privacy: {
    title: 'Datenschutzerklärung',
    description:
      'Was {name} mit deinen Daten macht: QR-Codes entstehen auf deinem Gerät, nichts wird an uns gesendet, Analyse-Cookies nur mit deiner Zustimmung.',
    intro:
      '{name} hat keine Konten, fragt nach keiner E-Mail-Adresse und verkauft nichts. Hier steht genau, was mit deinen Eingaben geschieht und welche wenigen Daten der Dienst zum Betrieb braucht. {name} ist ein privates, nicht kommerzielles Open-Source-Projekt; der Code ist öffentlich unter {repo}.',
    sections: [
      {
        heading: 'Was du in das Tool eingibst',
        body: [
          'Das Tool läuft in deinem Browser: Was du eintippst oder öffnest, wird auf deinem Gerät verarbeitet und nie an uns gesendet – außer du wählst eine Funktion, die ausdrücklich unseren Server nutzt.',
          'Nutzt du eine Serverfunktion, wird deine Eingabe über eine verschlüsselte Verbindung an unseren Server übertragen, sofort verarbeitet, und:',
          {
            list: [
              'das Ergebnis wird spätestens nach {ttl} Minuten gelöscht, und das Tool löscht es, sobald es dir angezeigt wurde;',
              'Aufträge werden unter zufälligen Kennungen gespeichert, nie mit dir verknüpft, und niemand sieht sie sich an;',
              'deine Eingabe wird nur für das verwendet, worum du gebeten hast: keine Analyse, kein Training, keine Weitergabe.',
            ],
          },
        ],
      },
      {
        heading: 'Daten für den Betrieb des Dienstes',
        body: [
          'Zum Schutz des Servers vor Missbrauch wird deine IP-Adresse eine Minute lang im Arbeitsspeicher genutzt, um die Zahl der Anfragen zu begrenzen. Das kostenlose Tageslimit von {quota} Serveraufträgen wird über einen Hash deiner IP-Adresse gezählt, gemischt mit einem täglich wechselnden Geheimnis: Er lässt sich weder dir zuordnen noch von einem Tag zum nächsten verknüpfen.',
          'Unsere Serverprotokolle erfassen Fehler und technische Ereignisse. Sie enthalten nie deine Eingaben, Download-Links oder deine IP-Adresse.',
        ],
      },
      {
        heading: 'Cookies und Speicher in deinem Browser',
        body: [
          '{name} setzt ein Funktions-Cookie, NEXT_LOCALE, und nur, wenn du über die Sprachauswahl eine Sprache wählst; es merkt sich diese Wahl ein Jahr lang. Cookies von Google Analytics (_ga und _ga_…) werden nur gesetzt, wenn du sie im Banner bei deinem ersten Besuch akzeptierst, und gelten höchstens 13 Monate. Ablehnen ist so einfach wie Akzeptieren und ändert nichts am Tool. Deine Antwort wird sechs Monate in deinem Browser gespeichert, und du kannst sie jederzeit über „Cookie-Einstellungen“ unten auf jeder Seite ändern. Es gibt keine Werbe-Cookies.',
          'Dein Browser speichert außerdem dein helles oder dunkles Design, nur auf deinem Gerät. Du kannst es jederzeit in den Browsereinstellungen löschen. Dort bleiben auch die 10 zuletzt heruntergeladenen Codes, damit du sie wieder öffnen kannst; sie verlassen nie dein Gerät, und die Schaltfläche „Verlauf löschen“ entfernt sie. Auch die Stile, die du unter „Meine Stile“ speicherst, bleiben dort, und du kannst jeden einzeln entfernen.',
          'Wenn du einen Link zu einem Design kopierst, stehen Inhalt und Stil hinter dem # der Adresse. Browser senden diesen Teil nie an einen Server, und der Link lässt WLAN-Passwörter und Logos weg.',
        ],
      },
      {
        heading: 'Reichweitenmessung und Fehlerberichte',
        body: [
          'Wir zählen Besuche mit Cloudflare Web Analytics: ohne Cookies, ohne Speicherung von IP-Adressen und nur mit zusammengefassten Zahlen. Wenn du zustimmst, misst Google Analytics außerdem, wie die Website genutzt wird: aufgerufene Seiten, Herkunft der Besucher und einige Ereignisse: den gewählten Codetyp, einen Download (mit Format, ob ein Logo dabei ist und dem verwendeten Stil), einen Code, der eventuell nicht scannbar ist (mit Grund), und einen Sprachwechsel. Google-Signale und personalisierte Werbung sind deaktiviert, die Daten werden 14 Monate aufbewahrt, und Google kann sie im Rahmen des EU-US Data Privacy Framework in den USA verarbeiten. Der Inhalt deiner Codes, dein Logo und der Teil der Adresse nach dem # werden nie gesendet.',
          'Tritt auf der Website oder dem Server ein Fehler auf, kann ein technischer Bericht (Fehler, Seite, Browserversion) an unseren Dienst zur Fehlerüberwachung gesendet werden, damit wir ihn beheben können. Diese Berichte enthalten nichts von deinen Eingaben und keine IP-Adresse.',
        ],
      },
      {
        heading: 'Dienstleister',
        body: [
          'Diese Unternehmen verarbeiten Daten in unserem Auftrag, nur um den Dienst bereitzustellen. Die Tabelle nennt sie mit dem Land, in dem die Daten verarbeitet werden.',
        ],
        processors: true,
      },
      {
        heading: 'Rechtsgrundlage und deine Rechte',
        body: [
          'Nach der DSGVO beruhen Serveraufträge auf deiner Anfrage (du startest sie), Google Analytics auf deiner Einwilligung, die du jederzeit widerrufen kannst, und Missbrauchsschutz, Besuchszählung und Fehlerberichte auf unserem berechtigten Interesse an einem zuverlässigen Dienst.',
          'Da wir weder Konten noch Profile führen, haben wir in der Regel nichts, was dich identifiziert. Du hast dennoch das Recht auf Auskunft, Berichtigung, Löschung und Widerspruch: Schreib an {email}. Du kannst dich auch bei deiner Datenschutzbehörde beschweren (in Frankreich bei der CNIL).',
        ],
      },
      {
        heading: 'Änderungen',
        body: [
          'Ändert sich diese Erklärung, wird die neue Fassung hier mit Datum veröffentlicht. Letzte Aktualisierung: {updated}.',
        ],
      },
    ],
  },
  terms: {
    title: 'Nutzungsbedingungen',
    description:
      'Die Regeln für {name}: ein kostenloser QR-Code-Generator ohne Konto, deine Rechte an deinen Codes, faire Nutzung und unsere Grenzen.',
    intro:
      '{name} ist ein kostenloser Online-QR-Code-Generator ohne Konto und ohne Abo. Mit der Nutzung akzeptierst du diese einfachen Bedingungen.',
    sections: [
      {
        heading: 'Der Dienst',
        body: [
          '{name} läuft in deinem Browser, einige optionale Funktionen nutzen unseren Server. Der Dienst ist kostenlos, ohne Registrierung, ohne Werbung und ohne kostenpflichtige Optionen.',
          'Serverfunktionen sind auf {quota} Aufträge pro Tag und Verbindung begrenzt. Was in deinem Browser läuft, ist unbegrenzt.',
        ],
      },
      {
        heading: 'Deine Inhalte',
        body: [
          'Alle Rechte an deinen Eingaben bleiben bei dir, wir beanspruchen keine. Du bist dafür verantwortlich, sie verwenden zu dürfen. Ergebnisse von Serveraufträgen werden wie in der Datenschutzerklärung beschrieben spätestens nach {ttl} Minuten gelöscht: Behalte eigene Kopien.',
        ],
      },
      {
        heading: 'Faire Nutzung',
        body: [
          'Bitte nicht:',
          {
            list: [
              'rechtswidrige oder fremde Rechte verletzende Inhalte verarbeiten;',
              'Codes erstellen, die zu Betrug, Schadsoftware, Phishing oder anderen schädlichen Inhalten führen;',
              'die Grenzen umgehen, den Server überlasten oder Anfragen massenhaft automatisieren;',
              'den Dienst, seine Sicherheit oder die Daten anderer angreifen.',
            ],
          },
          'Wir können den Zugang einer Verbindung, die gegen diese Regeln verstößt, ohne Vorwarnung sperren.',
        ],
      },
      {
        heading: 'Keine Gewährleistung',
        body: [
          'Wir geben unser Bestes für genaue und zuverlässige Ergebnisse, aber der Dienst wird so bereitgestellt, wie er ist, ohne Gewähr für Verfügbarkeit oder Ergebnisse.',
          'Jeder Code wird vor dem Download auf deinem Gerät nachgelesen, aber Handys und Scanner-Apps sind verschieden: Teste deinen Code auf einigen Handys, bevor du ihn in großer Zahl druckst.',
          'Soweit gesetzlich zulässig, haften wir nicht für mittelbare Schäden, Datenverluste oder entgangenen Gewinn aus der Nutzung des Dienstes. Deine Rechte als Verbraucher bleiben von diesen Bedingungen unberührt.',
        ],
      },
      {
        heading: 'Open Source',
        body: [
          '{name} ist ein privates, nicht kommerzielles Open-Source-Projekt einer Privatperson, keines Unternehmens. Der Quellcode ist unter der MIT-Lizenz unter {repo} veröffentlicht: Jeder kann nachlesen, wie er funktioniert. Name und Logo von {name} fallen nicht unter diese Lizenz.',
        ],
      },
      {
        heading: 'Änderungen und anwendbares Recht',
        body: [
          'Diese Bedingungen können sich ändern; es gilt die hier veröffentlichte Fassung ab ihrem Datum. Letzte Aktualisierung: {updated}. Es gilt französisches Recht. Bei Fragen schreib an {email}.',
        ],
      },
    ],
  },
  local: {
    privacy: {
      '0': [
        'QR-Codes entstehen vollständig in deinem Browser. Links, Texte, WLAN-Passwörter, Kontaktdaten und Logos, die du eingibst, werden auf deinem Gerät verarbeitet und nie an uns gesendet. Auch Logos werden auf deinem Gerät in ein Bild umgewandelt. Nichts wird hochgeladen, also gibt es für uns nichts zu speichern, anzusehen oder zu löschen.',
        'Die Codes sind statisch: Was du eingibst, steckt im Code selbst, ohne Weiterleitung. Das Scannen deiner Codes läuft nie über uns, und wir sehen nicht, wer sie scannt.',
        'Funktionen, die einen Server bräuchten (nach dem Druck änderbare Codes, Scan-Statistiken), sind als „bald verfügbar“ angekündigt, und bis dahin wird nichts irgendwohin gesendet.',
      ],
      '1': [
        '{name} hat keinen Server, der deine Eingaben empfängt. Wie bei jeder Website werden die Seiten von unserem Hoster und seinem Netzwerk ausgeliefert, die technische Daten wie deine IP-Adresse nur verarbeiten, um die Seiten auszuliefern und vor Angriffen zu schützen.',
      ],
      '5': [
        'Nach der DSGVO beruht Google Analytics auf deiner Einwilligung, die du jederzeit über „Cookie-Einstellungen“ widerrufen kannst; Besuchszählung und Fehlerberichte beruhen auf unserem berechtigten Interesse an einem zuverlässigen Dienst. Deine Eingaben im Tool verarbeiten wir nie.',
        'Da wir weder Konten noch Profile führen, haben wir nichts, was dich identifiziert. Du hast dennoch das Recht auf Auskunft, Berichtigung, Löschung und Widerspruch: Schreib an {email}. Du kannst dich auch bei deiner Datenschutzbehörde beschweren (in Frankreich bei der CNIL).',
      ],
    },
    terms: {
      '0': [
        '{name} erstellt QR-Codes in deinem Browser. Er ist kostenlos, ohne Anmeldung, Werbung, Wasserzeichen oder kostenpflichtige Optionen und ohne Limit.',
        'Nach dem Druck änderbare Codes und Scan-Statistiken kommen bald.',
      ],
      '1': [
        'Alle Rechte an deinen Eingaben bleiben bei dir, wir beanspruchen keine. Du bist dafür verantwortlich, sie verwenden zu dürfen. Deine Inhalte bleiben auf deinem Gerät: Wir erhalten sie nie.',
      ],
    },
  },
};

export default de;
