# Portfolio Website - Projektstruktur

## Ordnerstruktur

```
my_Website/
│
├── index.html              # Hauptseite (derzeit: testSite.html)
│
├── css/                    # Stylesheets
│   ├── main.css           # Haupt-Stylesheet
│   ├── variables.css      # CSS-Variablen (Farben, Schriften, etc.)
│   ├── responsive.css     # Media Queries für responsive Design
│   └── components.css     # Komponenten-spezifische Styles
│
├── js/                     # JavaScript-Dateien
│   ├── main.js            # Haupt-JavaScript-Datei
│   ├── navigation.js      # Navigation und Smooth Scrolling
│   ├── form-handler.js    # Kontaktformular-Logik
│   └── animations.js      # Scroll-Animationen und Interaktionen
│
├── images/                 # Bilder und Grafiken
│   ├── profile/           # Profilbilder
│   ├── projects/          # Projekt-Screenshots
│   └── backgrounds/       # Hintergrundbilder
│
├── assets/                 # Zusätzliche Assets
│   ├── fonts/             # Webfonts
│   └── icons/             # Icons und SVGs
│
├── components/             # Wiederverwendbare HTML-Komponenten
│   ├── header.html        # Navigation/Header
│   ├── footer.html        # Footer
│   └── contact-form.html  # Kontaktformular
│
├── pages/                  # Zusätzliche Seiten (optional)
│   ├── projects.html      # Detaillierte Projektseite
│   ├── about.html         # Erweiterte About-Seite
│   └── impressum.html     # Impressum
│
└── data/                   # Daten-Dateien
    ├── projects.json      # Projektdaten
    ├── skills.json        # Skills und Kompetenzen
    └── config.json        # Konfigurationsdaten

```

## Verwendungszweck der Ordner

### `/css`
Alle CSS-Dateien für Styling und Layout. Aufteilung nach Verantwortlichkeiten ermöglicht bessere Wartbarkeit.

### `/js`
JavaScript-Module für Interaktivität. Jede Datei hat eine spezifische Aufgabe.

### `/images`
Alle Bilder der Website, organisiert nach Verwendungszweck.

### `/assets`
Zusätzliche Ressourcen wie Fonts und Icons.

### `/components`
HTML-Fragmente für wiederverwendbare Komponenten (bei modularer Entwicklung).

### `/pages`
Zusätzliche HTML-Seiten falls die Website erweitert wird.

### `/data`
JSON-Dateien für dynamische Inhalte (ermöglicht einfache Content-Updates ohne HTML-Änderungen).

## Nächste Schritte

1. `testSite.html` in modulare Struktur aufteilen
2. CSS in separate Dateien extrahieren
3. JavaScript-Funktionen in Module aufteilen
4. Bilder im `/images` Ordner organisieren
5. Projektdaten in JSON-Format auslagern
