# Bilder-Dokumentation

## Verwendete Bilder

Alle Bilder stammen von **Unsplash** - einer kostenlosen Stock-Foto-Plattform mit hochwertigen Bildern.

### Lizenz
- **Unsplash License**: Kostenlos für kommerzielle und nicht-kommerzielle Nutzung
- **Keine Attribution erforderlich** (aber freiwillig möglich)
- **Keine Einschränkungen** bei der Verwendung

## Bild-Quellen

### Hero Section (Hauptbereich)
**Bild:** Technologie/Code auf Monitor
**URL:** https://images.unsplash.com/photo-1518770660439-4636190af475
**Fotograf:** Ilya Pavlov
**Beschreibung:** Code auf dunklem Monitor - perfekt für IT/Software-Portfolio
**Auflösung:** 1600px Breite, optimiert für Web

### About Section (Über mich)
**Bild:** Elektronik/Mikrochip/Platine
**URL:** https://images.unsplash.com/photo-1587440871875-191322ee64b0
**Fotograf:** Vishnu Mohanan
**Beschreibung:** Nahaufnahme von Elektronik-Komponenten - passt zu Embedded Systems
**Auflösung:** 600px Breite, optimiert für Profilbereich

### Projekt 1: Industrielle IoT-Sensorplattform
**Bild:** Industrielle Automatisierung
**URL:** https://images.unsplash.com/photo-1581091226825-a6a2a5aee158
**Fotograf:** ThisisEngineering RAEng
**Beschreibung:** Industrielle Technologie und Automatisierung
**Auflösung:** 800px Breite

### Projekt 2: Automotive ECU Firmware
**Bild:** Automotive/Elektronik im Auto
**URL:** https://images.unsplash.com/photo-1601132359864-c974e79890ac
**Fotograf:** Umberto
**Beschreibung:** Automotive Technologie und Elektronik
**Auflösung:** 800px Breite

### Projekt 3: Energiemanagement-Controller
**Bild:** Elektronische Schaltkreise/Circuit Board
**URL:** https://images.unsplash.com/photo-1559827260-dc66d52bef19
**Fotograf:** Alexandre Debiève
**Beschreibung:** Elektronische Schaltkreise und Komponenten
**Auflösung:** 800px Breite

## Technische Details

### Bild-Optimierung
- Alle Bilder werden über Unsplash's CDN geladen
- Automatische Optimierung und Kompression
- Responsive Größenanpassung über URL-Parameter (`?w=800&q=80`)
- WebP-Unterstützung wenn vom Browser unterstützt

### URL-Parameter
- `w=800` - Breite in Pixel
- `q=80` - Qualität (80%)
- Unsplash optimiert automatisch Format und Kompression

### Performance
- **Lazy Loading**: Bilder werden erst geladen wenn sichtbar (native browser support)
- **CDN**: Schnelle Ladezeiten weltweit durch Unsplash's CDN
- **Caching**: Browser-Caching für wiederholte Besuche

## Bilder austauschen

Um ein Bild auszutauschen:

1. Besuche https://unsplash.com
2. Suche nach passenden Bildern (z.B. "embedded systems", "electronics", "circuit board")
3. Klicke auf ein Bild
4. Rechtsklick → "Copy image address"
5. Füge die URL in die entsprechende CSS-Datei ein (`css/components.css`)

### Beispiel:
```css
.project-card:nth-child(1) .project-image {
    background:
        linear-gradient(135deg, rgba(102, 126, 234, 0.7) 0%, rgba(118, 75, 162, 0.7) 100%),
        url('DEINE_UNSPLASH_URL_HIER?w=800&q=80') center/cover;
}
```

## Alternative Bild-Quellen

Falls Unsplash nicht verfügbar ist:

### 1. Pexels
- **URL:** https://www.pexels.com
- **Lizenz:** Kostenlos, keine Attribution nötig
- **Themen:** "embedded systems", "electronics", "technology"

### 2. Pixabay
- **URL:** https://pixabay.com
- **Lizenz:** Kostenlos, keine Attribution nötig
- **Themen:** "microcontroller", "circuit board", "programming"

### 3. Freepik (eingeschränkt kostenlos)
- **URL:** https://www.freepik.com
- **Lizenz:** Kostenlos mit Attribution, Premium ohne
- **Mehr Auswahl** aber Wasserzeichen in kostenloser Version

## Empfohlene Suchbegriffe

Für passende Embedded Systems Bilder:
- "embedded systems"
- "microcontroller"
- "circuit board"
- "electronics"
- "pcb"
- "programming"
- "code"
- "IoT"
- "automotive electronics"
- "industrial automation"
- "robotics"
- "sensor technology"

## Bildrechte und Credits

Obwohl bei Unsplash keine Attribution erforderlich ist, ist es gute Praxis:

**Optional Credits im Footer:**
```
Fotos von Unsplash.com
Fotografen: Ilya Pavlov, Vishnu Mohanan, ThisisEngineering RAEng, Umberto, Alexandre Debiève
```

## Probleme?

### Bild lädt nicht
- Überprüfe Internetverbindung
- Stelle sicher, dass Unsplash.com erreichbar ist
- Versuche einen anderen Browser
- Cache leeren (Strg + Shift + R)

### Bild ist verpixelt
- Erhöhe die Breite in der URL (z.B. `?w=1200`)
- Erhöhe die Qualität (z.B. `?q=90`)

### Falsche Größe
- Passe CSS `background-size` an
- Verwende `background-position` um Ausschnitt anzupassen
