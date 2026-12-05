# Cupertino Time Picker Card

Eine Home-Assistant-Dashboardkarte zum Einstellen einer Uhrzeit – mit einem
**Drehrad-Zeitwähler im iOS-(Cupertino-)Stil**, optisch passend zu den
[Mushroom](https://github.com/piitaya/lovelace-mushroom)-Karten.

![Helles Design](docs/demo-light.png)

<details>
<summary>Dunkles Design</summary>

![Dunkles Design](docs/demo-dark.png)

</details>

## Funktionen

- Mushroom-Layout: rundes, farbiges Symbol, fetter Name, optionale Zusatzzeile
- iOS-Zeit-„Pille“ – antippen klappt die Drehräder auf
- Echte 3D-Walzen mit Einrasten, Endlos-Scrollen, Schwung (Touch, Mausrad, Trackpad, Tastatur)
- 24-h- oder 12-h-Format (AM/PM), automatisch nach dem HA-Benutzerprofil
- Minutenschritte (z. B. 5 oder 15 Minuten), optional Sekunden
- Wert automatisch übernehmen oder per **Fertig**/**Abbrechen** bestätigen
- Haptisches Feedback in der Companion-App
- Helles und dunkles Design, Theme-Farben, Mushroom-Theme-Variablen
- Visueller Editor (Deutsch und Englisch)

Unterstützte Entitäten:

| Domain | Hinweis |
|---|---|
| `input_datetime` | Helfer „Datum und/oder Uhrzeit“ mit Uhrzeit. Bei Datum + Uhrzeit wird nur die Uhrzeit geändert. |
| `time` | Zeit-Entitäten von Integrationen (z. B. Weckzeit eines Geräts) |

## Installation

### HACS / Marketplace

1. **HACS** (bis HA 2026.10) bzw. **Einstellungen → Marketplace** (ab 2026.11) öffnen.
2. Dieses Repository als benutzerdefiniertes Repository vom Typ **Dashboard** hinzufügen:
   `https://github.com/Michirieger/cupertino-time-picker-card`
3. „Cupertino Time Picker Card“ installieren und den Browser neu laden.

### Manuell

1. `dist/cupertino-time-picker-card.js` nach `config/www/` kopieren.
2. **Einstellungen → Dashboards → ⋮ → Ressourcen → Ressource hinzufügen**:
   - URL: `/local/cupertino-time-picker-card.js?v=1.0.0`
   - Typ: **JavaScript-Modul**
3. Browser neu laden. Bei Updates die Versionsnummer in der URL erhöhen.

## Verwendung

Die Karte erscheint im Karten-Auswahldialog als **Cupertino Time Picker Card**
und lässt sich komplett im visuellen Editor einrichten. Als YAML:

```yaml
type: custom:cupertino-time-picker-card
entity: input_datetime.wecker
icon_color: orange
```

Immer geöffnet, 5-Minuten-Schritte:

```yaml
type: custom:cupertino-time-picker-card
entity: time.rollladen_auf
name: Rollläden öffnen
icon: mdi:weather-sunset-up
icon_color: blue
display_mode: inline
minute_step: 5
```

12-h-Format mit Bestätigung:

```yaml
type: custom:cupertino-time-picker-card
entity: input_datetime.nachtmodus
icon_color: purple
hour_format: "12"
apply_mode: confirm
```

## Optionen

| Option | Typ | Standard | Beschreibung |
|---|---|---|---|
| `entity` | string | **erforderlich** | `input_datetime.*` (mit Uhrzeit) oder `time.*` |
| `name` | string | Anzeigename | Überschrift der Karte |
| `icon` | string | Entitäts-Symbol | z. B. `mdi:alarm` |
| `icon_color` | string | `blue` | Mushroom-Farbname (`red`, `orange`, `amber`, `green`, `teal`, `blue`, `purple`, …) oder CSS-Farbe |
| `hour_format` | `auto` \| `24` \| `12` | `auto` | `auto` folgt dem HA-Benutzerprofil |
| `minute_step` | number | `1` | Schrittweite der Minuten (1–30) |
| `show_seconds` | boolean | `false` | Sekundenrad anzeigen |
| `display_mode` | `expandable` \| `inline` | `expandable` | Räder aufklappbar oder immer sichtbar |
| `apply_mode` | `auto` \| `confirm` | `auto` | `auto` speichert kurz nach dem Drehen, `confirm` zeigt **Abbrechen**/**Fertig** |
| `secondary_info` | `none` \| `last-changed` \| `last-updated` | `none` | Zusatzzeile unter dem Namen |
| `haptics` | boolean | `true` | Haptisches Feedback (Companion-App) |

Ein Tippen auf das Symbol öffnet den Mehr-Infos-Dialog der Entität.

## Theming

Die Karte nutzt die Mushroom-Variablen, falls dein Theme sie setzt
(`--mush-spacing`, `--mush-icon-size`, `--mush-card-primary-font-size`, …),
sowie die HA-Farbvariablen (`--orange-color`, `--primary-text-color`, …).
Zusätzlich:

| Variable | Beschreibung |
|---|---|
| `--ctp-wheel-font-size` | Schriftgröße der Räder (Standard `21px`) |
| `--ctp-wheel-text-color` | Textfarbe der Räder |

## Entwicklung

```bash
npm install
```

```bash
npm run build
```

`npm run watch` baut bei jeder Änderung neu. `demo/index.html` zeigt die Karte
mit einem simulierten Home Assistant (über einen lokalen Webserver im
Projektordner öffnen, z. B. `npx serve .` → `/demo/`).

Für ein Release: Version in `package.json` und `src/cupertino-time-picker-card.ts`
anheben, bauen, committen und einen GitHub-Release anlegen – die
Release-Action hängt die gebaute Datei an.

## Lizenz

MIT
