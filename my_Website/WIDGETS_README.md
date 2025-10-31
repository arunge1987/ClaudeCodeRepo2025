# Widgets Dokumentation

## Übersicht

Die Website enthält zwei interaktive Widgets:

1. **Börsen-Widget** - Zeigt aktuelle Kurse von NASDAQ und DAX
2. **Wetter-Widget** - Zeigt das aktuelle Wetter für deinen Standort

## Aktueller Status

Beide Widgets laufen derzeit im **Demo-Modus** mit simulierten Daten. Um echte Live-Daten zu erhalten, musst du kostenlose API-Keys konfigurieren.

## API-Konfiguration

### 1. Wetter-Widget (OpenWeather API)

**Kostenlose API-Key erhalten:**
1. Besuche: https://openweathermap.org/api
2. Erstelle einen kostenlosen Account
3. Generiere einen API-Key
4. Füge den Key in `js/weather-widget.js` ein:

```javascript
// Zeile 5 in weather-widget.js
this.apiKey = 'DEIN_OPENWEATHER_API_KEY_HIER';
```

**Features:**
- Automatische Standorterkennung via Geolocation
- Aktuelle Temperatur und Wetterbedingungen
- Gefühlte Temperatur
- Luftfeuchtigkeit
- Windgeschwindigkeit
- Standortname

**Fallback:** Wenn keine Geolocation-Berechtigung erteilt wird, wird Berlin als Standardstandort verwendet.

### 2. Börsen-Widget (Alpha Vantage API)

**Kostenlose API-Key erhalten:**
1. Besuche: https://www.alphavantage.co/support/#api-key
2. Fülle das Formular aus (keine Registrierung nötig)
3. Erhalte deinen kostenlosen API-Key per E-Mail
4. Aktiviere die API in `js/stock-widget.js`:

```javascript
// In der Methode fetchStockData() (Zeile 30-45)
// Kommentiere die Demo-Funktion aus:
// this.showDemoStockData();

// Entferne die Kommentare bei diesem Code-Block:
const apiKey = 'DEIN_ALPHAVANTAGE_API_KEY_HIER';

const [nasdaqResponse, daxResponse] = await Promise.all([
    fetch(`https://www.alphavantage.co/query?function=GLOBAL_QUOTE&symbol=NDAQ&apikey=${apiKey}`),
    fetch(`https://www.alphavantage.co/query?function=GLOBAL_QUOTE&symbol=DAX&apikey=${apiKey}`)
]);

const nasdaqData = await nasdaqResponse.json();
const daxData = await daxResponse.json();

this.displayStockData(nasdaqData, daxData);
```

**Features:**
- Live-Kurse von NASDAQ und DAX
- Prozentuale Veränderung
- Trend-Indikatoren (📈/📉)
- Automatische Aktualisierung alle 60 Sekunden
- Farbcodierung (Grün für Gewinn, Rot für Verlust)

**Limitierungen der kostenlosen API:**
- 25 Anfragen pro Tag (mit kostenlosem Key)
- 5 API-Anfragen pro Minute

## Widget-Position

Die Widgets sind **oben rechts** auf der Seite positioniert (fixed position).

**Responsive Verhalten:**
- **Desktop (>1200px):** Fixed position oben rechts
- **Tablet/Mobile (<1200px):** Widgets werden im normalen Dokumentenfluss angezeigt

## Anpassungen

### Farben und Styling

Alle Widget-Styles befinden sich in `css/widgets.css`. Die Widgets nutzen die gleichen CSS-Variablen wie der Rest der Website und passen sich automatisch dem Hell-/Dunkelmodus an.

### Update-Intervall ändern

Das Börsen-Widget aktualisiert sich standardmäßig alle 60 Sekunden. Um dies zu ändern:

```javascript
// Zeile 10 in stock-widget.js
this.updateInterval = 60000; // Wert in Millisekunden (60000 = 60 Sekunden)
```

### Weitere Indizes hinzufügen

Du kannst weitere Börsenindizes hinzufügen, indem du:
1. Zusätzliche API-Calls in `fetchStockData()` hinzufügst
2. Die `displayStockUI()` Methode erweiterst
3. Das HTML-Template in der Methode anpasst

## Datenschutz-Hinweise

**Wetter-Widget:**
- Nutzt Browser-Geolocation (erfordert Nutzererlaubnis)
- Sendet Koordinaten an OpenWeather API
- Keine Daten werden gespeichert

**Börsen-Widget:**
- Keine persönlichen Daten werden gesendet
- Nur öffentliche Börseninformationen werden abgerufen

## Troubleshooting

**Wetter-Widget zeigt "Demo Standort":**
- API-Key noch nicht konfiguriert
- Überprüfe Browser-Konsole auf Fehler
- Stelle sicher, dass der API-Key gültig ist

**Börsen-Widget zeigt "Demo-Daten":**
- API-Key noch nicht konfiguriert oder Code nicht aktiviert
- Überprüfe API-Key Gültigkeit
- Prüfe ob API-Limit überschritten wurde

**Widgets werden nicht angezeigt:**
- Überprüfe Browser-Konsole auf JavaScript-Fehler
- Stelle sicher, dass alle JavaScript-Dateien geladen wurden
- Prüfe ob `css/widgets.css` eingebunden ist

## Zukünftige Erweiterungen

Mögliche Erweiterungen:
- Krypto-Währungskurse hinzufügen
- 5-Tage Wettervorhersage
- Weitere Börsenindizes (S&P 500, Nikkei, etc.)
- Historische Charts
- Benachrichtigungen bei Kursänderungen
