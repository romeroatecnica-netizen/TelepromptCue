import type { TranslationDict } from './types';

export const de: TranslationDict = {
  seo: {
    title: 'TelepromptCue — Web-Teleprompter mit WPM-Tempo, Kamera-Rändern & Spiegelmodus',
    description:
      'Kostenloser 100 % lokaler Online-Teleprompter mit WPM-Geschwindigkeitsregelung, Videolängen-Rechner, Kamera-Leserändern und Spiegelmodus für Strahlteiler-Glas.',
    schemaFeatures: [
      'Flüssiges 60fps requestAnimationFrame-Scrolling mit exakter WPM-Steuerung',
      'Automatische Berechnung der Gesamtdauer und Restzeit in MM:SS',
      'Kamera-Seitenränder (10% bis 40%) und Augenlinien-Führung',
      'Horizontaler, verticaler und kombinierter Spiegelmodus für Beamsplitter-Glas',
      'Lokale Skriptbibliothek im Browser mit JSON-Export/-Import und sauberem Papierdruck',
    ],
    howToTitle: 'So nutzen Sie TelepromptCue für professionelle Videoaufnahmen',
    howToDescription:
      'Skript einfügen, WPM-Tempo wählen, Kamera-Ränder zentrieren und Spiegelmodus in vier Schritten einrichten.',
    howToSteps: [
      {
        name: 'Videoskript einfügen oder Vorlage laden',
        text: 'Fügen Sie Ihren Text ein oder wählen Sie eine YouTube-, Reels- oder Produktdemo-Vorlage.',
      },
      {
        name: 'Sprechtempo in WPM festlegen',
        text: 'Wählen Sie 130–160 WPM für Tutorials und prüfen Sie die geschätzte Laufzeit in MM:SS.',
      },
      {
        name: 'Kamera-Leseränder zentrieren',
        text: 'Erhöhen Sie die Seitenränder auf 20%–35%, damit jede Zeile kompakt direkt vor dem Objektiv bleibt.',
      },
      {
        name: 'Spiegelmodus aktivieren und Leertaste drücken',
        text: 'Aktivieren Sie Spiegeln X für 45°-Strahlteilerglas, wechseln Sie in die Fokus-Ansicht und starten Sie mit Leertaste.',
      },
    ],
  },
  nav: {
    studio: 'Teleprompter',
    library: 'Skripte',
    guide: 'Leitfaden',
    faq: 'FAQ',
    cleanView: 'Fokus-Ansicht',
    languageLabel: 'Sprache',
  },
  hero: {
    h1: 'Web-Teleprompter mit WPM-Steuerung, Kamera-Rändern & Spiegelmodus',
    subtitle:
      'Ruckelfreies 60fps-Ablesen für YouTube-Creator, Studio-Drehs und Beamsplitter-Spiegel — inklusive MM:SS-Zeitberechnung und 100 % lokaler Datenspeicherung.',
    privacyBadge:
      '100% client-side web teleprompter. Scripts, speed settings, and saved notes stay locally in your browser with no server uploads or AI API calls.',
  },
  metrics: {
    words: 'Wörter',
    speedWpm: 'Tempo',
    totalDuration: 'Videolänge',
    remainingTime: 'Restzeit',
    secondsUnit: 's',
  },
  controls: {
    play: 'Start',
    pause: 'Pause',
    reset: 'Anfang',
    cleanView: 'Fokus-Ansicht',
    exitCleanView: 'Fokus beenden (Esc)',
    wpmLabel: 'Lesetempo (WPM)',
    wpmDown: '-10 WPM',
    wpmUp: '+10 WPM',
    fontSize: 'Schriftgröße',
    lineHeight: 'Zeilenhöhe',
    cameraMargins: 'Kamera-Ränder',
    eyeLine: 'Augenlinie',
    mirrorTitle: 'Beamsplitter-Spiegel',
    mirrorX: 'Spiegel X',
    mirrorY: 'Spiegel Y',
    mirrorBoth: 'Spiegel X+Y',
    mirrorOff: 'Normal',
    countdown: 'Countdown',
    countdownOff: 'Aus',
    themeLabel: 'Bühne',
    themeDark: 'Studio Dunkel',
    themeLight: 'Tageslicht',
    lensGuide: 'Objektiv-Linie',
    lensCueLabel: 'Kamera-Objektivachse',
    countdownStarting: 'Aufnahme startet in',
    shortcutsHint: 'Tastenkürzel',
    shortcutPlayPause: 'Leertaste: Start/Pause',
    shortcutSpeed: 'Hoch/Runter: ±10 WPM',
    shortcutReset: 'Pos1 / R: Anfang',
    shortcutMirror: 'M: Spiegel X',
    shortcutClean: 'F / Esc: Fokus-Ansicht',
  },
  workbench: {
    editorHeading: 'Skript-Editor & Regienotizen',
    scriptTitleLabel: 'Skripttitel',
    scriptTitlePlaceholder: 'z. B. Produktvorstellung — Take 2',
    scriptBodyLabel: 'Teleprompter-Text',
    scriptBodyPlaceholder: 'Skript hier einfügen oder schreiben. Wortzahl und MM:SS-Dauer werden sofort berechnet...',
    notesLabel: 'Produktionsnotizen (nur lokal)',
    notesPlaceholder: '35mm Objektiv, Mikrofonpegel, Atempausen, Schnittbilder...',
    samplesLabel: 'Beispielskripte',
    clearScript: 'Leeren',
    libraryHeading: 'Lokale Skriptbibliothek',
    newScript: 'Neues Skript',
    duplicateScript: 'Duplizieren',
    deleteScript: 'Löschen',
    searchPlaceholder: 'Gespeicherte Skripte filtern...',
    emptyLibrary: 'Keine passenden Skripte im lokalen Speicher gefunden.',
    exportJson: 'JSON exportieren',
    importJson: 'JSON importieren',
    copyLink: 'Link kopieren',
    copiedLink: 'Link kopiert',
    printScript: 'Drucken',
    importSuccess: 'JSON-Backup erfolgreich lokal importiert.',
    importError: 'Ungültige JSON-Datei. Bitte wählen Sie einen TelepromptCue-Export.',
    savedLocally: 'Lokal gespeichert',
    untitled: 'Unbenanntes Skript',
    samples: [
      {
        id: 'sample-youtube',
        label: 'YouTube Tutorial',
        title: 'YouTube-Studio Setup & Licht-Walkthrough',
        notes: '35mm f/2.0 · Augenlinie bei 28% · 1s Pause vor Abschnitt 2.',
        body: `Willkommen zurück auf dem Kanal. Heute schauen wir uns einen klaren Drei-Schritte-Workflow an, mit dem Sie souverän in die Kamera sprechen, ohne einen einzigen Satz auswendig zu lernen.

Erstens: Stellen Sie Ihr Sprechtempo richtig ein. Die meisten Creator lesen vor der Kamera viel zu schnell. Mit 135 bis 155 Wörtern pro Minute klingt Ihre Stimme ruhig, deutlich und natürlich.

Zweitens: Verkleinern Sie die horizontalen Ränder. Wenn Text über die volle Breite eines Monitors läuft, wandern Ihre Pupillen sichtbar hin und her. Zentrieren Sie den Text auf etwa die mittlere Hälfte direkt hinter dem Strahlteilerglas.

Drittens: Machen Sie vor der Hauptaufnahme einen zehnsekündigen Testlauf. Prüfen Sie die Restzeit, passen Sie bei Bedarf um zehn WPM an und bleiben Sie entspannt. Los geht es.`,
      },
      {
        id: 'sample-shorts',
        label: 'Shorts / Reels Hook',
        title: '30-Sekunden Hochformat-Hook — Blickkontakt',
        notes: '9:16 Hochformat · Zügige 165 WPM.',
        body: `Hören Sie auf, bei Kurzvideos an der Linse vorbeizuschauen. Diese eine Einstellung lässt jeden Take spontan wirken.

Ziehen Sie die Seitenränder zusammen, bis nur noch vier bis sechs Wörter in einer Zeile stehen. Platzieren Sie den Text direkt unter der Webcam oder im Teleprompter-Spiegel, stellen Sie 155 WPM ein und lächeln Sie vor Ende des Countdowns.

Speichern Sie dieses Setup für Ihren nächsten Dreh.`,
      },
      {
        id: 'sample-demo',
        label: 'Produktdemo',
        title: 'SaaS-Produktdemo & Onboarding',
        notes: 'Bildschirmaufnahme + Bild-in-Bild · Ruhige 140 WPM.',
        body: `In den nächsten neunzig Sekunden zeige ich Ihnen, wie Sie Ihre Videovorbereitung halbieren.

Hier im Hauptbereich aktualisieren sich Wortzahl und geschätzte Videolänge sofort bei jeder Änderung. So planen Sie jedes Skript sekundengenau vor dem Dreh.

Über das Export-Menü sichern Sie jederzeit alle Texte lokal als JSON oder drucken ein klares Manuskript auf Papier aus — ganz ohne Cloud-Zwang oder API-Schlüssel.`,
      },
    ],
  },
  print: {
    metaLine: 'Gedruckt mit TelepromptCue',
    notesHeading: 'Produktionsnotizen',
  },
  gear: {
    heading: 'Bestseller Studio- & Teleprompter-Ausrüstung',
    subheading: 'Meistverkauftes Creator-Zubehör auf Amazon Spanien für klaren Ton, weiches Führungslicht und ruhiges Bild.',
    disclosure: 'Amazon.es-Partnerhinweis: Als Amazon-Partner (tag=bastelar-21) verdienen wir an qualifizierten Verkäufen über Links mit rel="sponsored nofollow noopener" ohne Mehrkosten für Sie.',
    ctaLabel: 'Bei Amazon.es ansehen',
    priceNote: 'Richtpreise auf Amazon.es',
    items: [
      {
        thumbKey: 'mic',
        category: 'Audio-Bestseller',
        name: 'Kabelloses USB-C Lavalier-Mikrofon mit Ladecase',
        spec: 'Plug & Play Rauschunterdrückung für Smartphone, Kamera & PC',
        priceEur: '~34,99 €',
        searchQuery: 'microfono lavalier inalambrico usb c',
      },
      {
        thumbKey: 'light',
        category: 'Führungslicht',
        name: 'Bi-Color Studio LED-Videoleuchte + Softbox',
        spec: 'CRI 96+ · Flimmerfrei ohne störende Spiegelungen',
        priceEur: '~69,99 €',
        searchQuery: 'foco led video bi color estudio softbox',
      },
      {
        thumbKey: 'teleprompter',
        category: 'Beamsplitter-Glas',
        name: '12-Zoll Strahlteiler-Glas Teleprompter',
        spec: '70/30 optisches Glas · Für Tablet & DSLR/Systemkamera',
        priceEur: '~119,00 €',
        searchQuery: 'teleprompter cristal espejo 12 pulgadas',
      },
      {
        thumbKey: 'tripod',
        category: 'Stativ & Halt',
        name: 'Aluminium-Videostativ mit Fluidkopf',
        spec: 'Verwindungssteife Tragkraft für Kamera + Prompterhaube',
        priceEur: '~79,90 €',
        searchQuery: 'tripode video cabezal fluido aluminio',
      },
    ],
  },
  editorial: {
    heading: 'WPM-Tempo, Kamera-Ränder und Spiegelmodus optimal einstellen',
    intro:
      'Natürliches Ablesen vor der Kamera ist reine Geometrie und Rhythmus. Mit dem passenden WPM-Tempo, schmalen Leserändern und dem richtigen Spiegelmodus vermeiden Sie sichtbare Augenbewegungen.',
    privacyCalloutTitle: '100 % Lokale Ausführung ohne Server-Upload',
    privacyCalloutText:
      '100% client-side web teleprompter. Scripts, speed settings, and saved notes stay locally in your browser with no server uploads or AI API calls.',
    wpmTitle: '1. Das richtige WPM-Tempo nach Videoformat wählen',
    wpmDesc:
      'Natürliche Sprache liegt zwischen 130 und 160 Wörtern pro Minute. Diese Richtwerte dienen als verlässliche Basis:',
    wpmTableHeaders: ['Videoformat', 'Empfohlene WPM', 'Wirkung vor der Kamera'],
    wpmRows: [
      ['Tutorials & Software-Erklärungen', '125 – 145 WPM', 'Klare Artikulation mit Zeit für Bildschirmdemos'],
      ['YouTube Talking-Head & Essays', '140 – 160 WPM', 'Lebendiger, natürlicher Gesprächston'],
      ['Nachrichten & Unternehmens-Keynotes', '155 – 175 WPM', 'Prägnantes, zügiges Sendetempo'],
      ['Kurzvideos (Reels / TikTok / Shorts)', '160 – 185 WPM', 'Hohe Dynamik für 30–60 Sekunden Clips'],
      ['Voiceover & Dokumentation', '110 – 130 WPM', 'Ruhige, tragende Erzählstimme'],
    ],
    marginsTitle: '2. Kamera-Leseränder und Abstand zum Objektiv',
    marginsDesc:
      'Je breiter die Textzeile, desto stärker wandern die Augen sichtbar von links nach rechts. Begrenzen Sie die Textbreite über die Kamera-Ränder auf 20 %–35 % je Seite (ca. 5–8 Wörter pro Zeile) direkt hinter dem Objektiv, setzen Sie die Augenlinie auf 22 %–32 % und halten Sie 1,2 m Abstand bei 35–50 mm Brennweite.',
    mirrorTitle: '3. Spiegelmodus für 45°-Strahlteilerglas',
    mirrorDesc:
      'Klassische Studio-Teleprompter nutzen ein 70/30-Strahlteilerglas im 45°-Winkel vor dem Objektiv, das ein liegendes Display spiegelt. Aktivieren Sie Spiegel X für Standard-Halterungen oder Spiegel X+Y bei kopfüber montiertem Monitor. Studio Dunkel (#090D16) verhindert graue Lichtschleier auf dem Glas.',
    faqHeading: 'Häufig gestellte Fragen',
    faqs: [
      {
        q: 'Wie genau ist die berechnete Videodauer?',
        a: 'Die Dauer ergibt sich direkt aus Wortzahl geteilt durch WPM mal 60 Sekunden. Die requestAnimationFrame-Engine scrollt proportional zur exakten Texthöhe und aktualisiert die Restzeit sekundengenau.',
      },
      {
        q: 'Welchen Spiegelmodus brauche ich für Strahlteiler-Glas?',
        a: 'Bei liegendem Tablet oder Monitor unter einem 45°-Glas wählen Sie Spiegel X (Horizontal). Bei zusätzlich über Kopf montiertem Display kombinieren Sie Spiegel X+Y.',
      },
      {
        q: 'Werden meine Skripte auf einen Server hochgeladen?',
        a: 'Nein. Alles läuft zu 100 % lokal in Ihrem Browser. Texte und Einstellungen bleiben ausschließlich in Ihrem localStorage.',
      },
      {
        q: 'Welche Tastenkürzel gibt es?',
        a: 'Außerhalb des Textfelds: Leertaste (Start/Pause), Pfeil Hoch/Runter (±10 WPM), Pos1/R (Anfang), M (Spiegel X), F (Fokus-Ansicht) und Esc (Beenden).',
      },
      {
        q: 'Wie verhindere ich sichtbares Ablesen?',
        a: 'Erhöhen Sie die Kamera-Ränder auf 22 %–32 %, positionieren Sie die Augenlinie im oberen Drittel (25 %–30 %) und vergrößern Sie leicht den Abstand zur Kamera.',
      },
    ],
  },
  footer: {
    tagline: 'Präziser Browser-Teleprompter für Videokreative und Studios.',
    privacyNotice:
      '100% client-side web teleprompter. Scripts, speed settings, and saved notes stay locally in your browser with no server uploads or AI API calls.',
    canonicalLabel: 'Kanonische URL',
    languagesLabel: 'Verfügbare Sprachen',
  },
};
