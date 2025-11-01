# E-Mail Kontaktformular Setup

## Übersicht

Das Kontaktformular sendet alle Nachrichten direkt an: **andreas.runge1987@gmail.com**

Es verwendet **EmailJS** - einen kostenlosen Service, der E-Mails direkt vom Frontend versenden kann, ohne Backend-Server.

## Aktueller Status

⚠️ **EmailJS ist noch nicht konfiguriert**

Das Formular läuft derzeit im Demo-Modus und zeigt nur eine Vorschau der Nachricht an.

## EmailJS einrichten (Schritt-für-Schritt)

### Schritt 1: EmailJS Account erstellen

1. Besuche: https://www.emailjs.com/
2. Klicke auf "Sign Up" (kostenlos)
3. Registriere dich mit deiner E-Mail (am besten andreas.runge1987@gmail.com)
4. Bestätige deine E-Mail-Adresse

### Schritt 2: E-Mail Service verbinden

1. Nach dem Login, gehe zu "Email Services" im Dashboard
2. Klicke auf "Add New Service"
3. Wähle **Gmail** (empfohlen für gmail.com Adressen)
4. Klicke auf "Connect Account"
5. Melde dich mit **andreas.runge1987@gmail.com** an
6. Erlaube EmailJS den Zugriff auf Gmail
7. Gib dem Service einen Namen (z.B. "Portfolio Contact")
8. Notiere dir die **Service ID** (z.B. "service_abc123")

### Schritt 3: E-Mail Template erstellen

1. Gehe zu "Email Templates" im Dashboard
2. Klicke auf "Create New Template"
3. Verwende folgendes Template:

**Subject (Betreff):**
```
Neue Kontaktanfrage von {{from_name}}
```

**Content (Inhalt):**
```
Du hast eine neue Nachricht über dein Portfolio erhalten!

Von: {{from_name}}
E-Mail: {{from_email}}

Nachricht:
{{message}}

---
Diese E-Mail wurde automatisch über dein Portfolio-Kontaktformular gesendet.
Um zu antworten, antworte direkt auf: {{from_email}}
```

4. **Wichtig:** Konfiguriere die Template-Variablen:
   - `to_email` → deine E-Mail (andreas.runge1987@gmail.com)
   - `from_name` → Name des Absenders
   - `from_email` → E-Mail des Absenders
   - `message` → Nachricht
   - `reply_to` → {{from_email}} (damit du direkt antworten kannst)

5. Teste das Template mit "Test it"
6. Speichere das Template
7. Notiere dir die **Template ID** (z.B. "template_xyz789")

### Schritt 4: Public Key erhalten

1. Gehe zu "Account" → "General"
2. Finde deinen **Public Key** (oder "API Key")
3. Kopiere den Key (z.B. "user_abc123def456")

### Schritt 5: Konfiguration in Website einfügen

Öffne die Datei `js/form-handler.js` und ersetze die Platzhalter in Zeile 11-13:

```javascript
this.emailjsConfig = {
    serviceId: 'service_abc123',      // ← Deine Service ID hier
    templateId: 'template_xyz789',    // ← Deine Template ID hier
    publicKey: 'user_abc123def456'    // ← Dein Public Key hier
};
```

### Schritt 6: Testen

1. Öffne deine Website (index.html)
2. Fülle das Kontaktformular aus
3. Klicke auf "Nachricht senden"
4. Überprüfe dein Postfach (andreas.runge1987@gmail.com)

Die E-Mail sollte innerhalb von Sekunden ankommen!

## Kostenlose Limits

EmailJS Free Plan:
- **200 E-Mails pro Monat** (kostenlos)
- Völlig ausreichend für ein Portfolio
- Keine Kreditkarte erforderlich

Falls du mehr brauchst:
- Personal Plan: 1.000 E-Mails/Monat für $9/Monat

## Troubleshooting

### Problem: "EmailJS is not loaded"
**Lösung:** Stelle sicher, dass das EmailJS-Script in index.html geladen ist (Zeile 234).

### Problem: "Error 403 - Forbidden"
**Lösung:**
- Überprüfe, ob Public Key korrekt ist
- Stelle sicher, dass der Service und Template aktiviert sind

### Problem: E-Mail kommt nicht an
**Lösung:**
1. Überprüfe Spam-Ordner
2. Verifiziere die Template-Konfiguration
3. Teste das Template in EmailJS Dashboard
4. Überprüfe Gmail-Einstellungen (ggf. EmailJS zu vertrauenswürdigen Absendern hinzufügen)

### Problem: "Service ID not found"
**Lösung:**
- Kopiere Service ID direkt aus EmailJS Dashboard
- Stelle sicher, dass keine Leerzeichen am Anfang/Ende sind

## Alternative: FormSubmit (noch einfacher)

Falls EmailJS zu kompliziert ist, gibt es eine noch einfachere Alternative:

### FormSubmit Setup (5 Minuten)

1. Öffne `index.html`
2. Ändere das Form-Tag (Zeile ~200):

```html
<!-- ALT: -->
<form class="contact-form">

<!-- NEU: -->
<form action="https://formsubmit.co/andreas.runge1987@gmail.com" method="POST" class="contact-form">
```

3. Fertig! Keine weitere Konfiguration nötig.

**Nachteil:** Die Seite wird zu FormSubmit umgeleitet nach dem Absenden (nicht so elegant).

**Vorteil:** Funktioniert sofort ohne Setup.

## Sicherheit

- Die E-Mail-Adresse ist im Code sichtbar (JavaScript)
- Dies ist normal für Kontaktformulare
- EmailJS verhindert Spam durch Rate-Limiting
- Optional: reCAPTCHA kann in EmailJS aktiviert werden

## Support

- EmailJS Dokumentation: https://www.emailjs.com/docs/
- EmailJS Support: support@emailjs.com
- Bei Problemen: Überprüfe Browser-Console (F12)

## Status-Check

**Aktuell konfiguriert:**
- ✅ EmailJS SDK geladen
- ✅ Form-Handler implementiert
- ✅ Ziel-E-Mail: andreas.runge1987@gmail.com
- ❌ Service ID noch nicht eingetragen
- ❌ Template ID noch nicht eingetragen
- ❌ Public Key noch nicht eingetragen

**Nach Konfiguration:**
- ✅ EmailJS SDK geladen
- ✅ Form-Handler implementiert
- ✅ Ziel-E-Mail: andreas.runge1987@gmail.com
- ✅ Service ID konfiguriert
- ✅ Template ID konfiguriert
- ✅ Public Key konfiguriert
- ✅ E-Mails werden versendet!
