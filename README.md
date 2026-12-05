# Cupertino Time Picker Card

A Home Assistant dashboard card for setting a time, with an **iOS (Cupertino) style
wheel picker**, designed to sit right next to your
[Mushroom](https://github.com/piitaya/lovelace-mushroom) cards.

![Light theme](docs/demo-light.png)

<details>
<summary>Dark theme</summary>

![Dark theme](docs/demo-dark.png)

</details>

## Features

- Mushroom layout: round colored icon, bold name, optional secondary line
- iOS compact time "pill" – tap it to expand the wheels
- Real 3D drum wheels with snapping, endless scrolling and momentum (touch, mouse wheel, trackpad, keyboard)
- 24-hour or 12-hour (AM/PM) format, picked automatically from the HA user profile
- Minute interval (e.g. 5 or 15 minutes), optional seconds
- Apply the value automatically or confirm with **Done** / **Cancel**
- Haptic feedback in the Companion app
- Light and dark theme, theme colors and Mushroom theme variables
- Visual editor
- Translated into 18 languages (see [Translations](#translations))

Supported entities:

| Domain | Notes |
|---|---|
| `input_datetime` | "Date and/or time" helper with a time. If it also has a date, only the time is changed. |
| `time` | Time entities provided by integrations (e.g. a device's alarm time) |

## Installation

### HACS / Marketplace

1. Open **HACS** (HA 2026.10 and older) or **Settings → Marketplace** (HA 2026.11 and later).
2. Add this repository as a custom repository of type **Dashboard**:
   `https://github.com/Michirieger/cupertino-time-picker-card`
3. Install "Cupertino Time Picker Card" and reload your browser.

### Manual

1. Copy `dist/cupertino-time-picker-card.js` to `config/www/`.
2. Go to **Settings → Dashboards → ⋮ → Resources → Add resource**:
   - URL: `/local/cupertino-time-picker-card.js?v=1.0.0`
   - Type: **JavaScript module**
3. Reload your browser. When updating, bump the version in the URL.

## Usage

The card shows up in the card picker as **Cupertino Time Picker Card** and can be
set up entirely in the visual editor. In YAML:

```yaml
type: custom:cupertino-time-picker-card
entity: input_datetime.alarm
icon_color: orange
```

Always open, 5-minute steps:

```yaml
type: custom:cupertino-time-picker-card
entity: time.open_blinds
name: Open blinds
icon: mdi:weather-sunset-up
icon_color: blue
display_mode: inline
minute_step: 5
```

12-hour format with confirmation:

```yaml
type: custom:cupertino-time-picker-card
entity: input_datetime.night_mode
icon_color: purple
hour_format: "12"
apply_mode: confirm
```

## Options

| Option | Type | Default | Description |
|---|---|---|---|
| `entity` | string | **required** | `input_datetime.*` (with time) or `time.*` |
| `name` | string | friendly name | Card title |
| `icon` | string | entity icon | e.g. `mdi:alarm` |
| `icon_color` | string | `blue` | Mushroom color name (`red`, `orange`, `amber`, `green`, `teal`, `blue`, `purple`, …) or any CSS color |
| `hour_format` | `auto` \| `24` \| `12` | `auto` | `auto` follows the HA user profile |
| `minute_step` | number | `1` | Minute interval (1–30) |
| `show_seconds` | boolean | `false` | Show a seconds wheel |
| `display_mode` | `expandable` \| `inline` | `expandable` | Wheels expand on tap, or are always visible |
| `apply_mode` | `auto` \| `confirm` | `auto` | `auto` saves shortly after scrolling, `confirm` shows **Cancel** / **Done** |
| `secondary_info` | `none` \| `last-changed` \| `last-updated` | `none` | Secondary line below the name |
| `haptics` | boolean | `true` | Haptic feedback (Companion app) |

Tapping the icon opens the entity's more-info dialog.

## Translations

The card follows the language set in your Home Assistant user profile. All texts –
buttons, messages, screen reader labels and the visual editor – are translated.
Times and AM/PM are formatted by the browser for that language.

| Code | Language | Code | Language |
|---|---|---|---|
| `en` | English | `nb` | Norsk bokmål (also `no`, `nn`) |
| `de` | Deutsch | `fi` | Suomi |
| `fr` | Français | `cs` | Čeština |
| `es` | Español | `ru` | Русский |
| `it` | Italiano | `uk` | Українська |
| `nl` | Nederlands | `ja` | 日本語 |
| `pt` | Português (also `pt-BR`) | `zh-Hans` | 简体中文 |
| `pl` | Polski | `zh-Hant` | 繁體中文 |
| `sv` | Svenska | | |
| `da` | Dansk | | |

Other languages fall back to English. To add or fix a language, copy
`src/translations/en.ts` to `src/translations/<code>.ts`, translate the values and
register it in `src/translations/index.ts`. Pull requests are welcome.

## Theming

The card uses the Mushroom variables if your theme sets them
(`--mush-spacing`, `--mush-icon-size`, `--mush-card-primary-font-size`, …),
and the HA color variables (`--orange-color`, `--primary-text-color`, …).
In addition:

| Variable | Description |
|---|---|
| `--ctp-wheel-font-size` | Font size of the wheels (default `21px`) |
| `--ctp-wheel-text-color` | Text color of the wheels |

## Development

```bash
npm install
```

```bash
npm run build
```

`npm run watch` rebuilds on every change. `demo/index.html` shows the card with a
mocked Home Assistant; serve the project folder with any local web server
(e.g. `npx serve .`) and open `/demo/`. Append `?lang=de` to try another
language, `&dark` for the dark theme.

To release: bump the version in `package.json` and `src/cupertino-time-picker-card.ts`,
build, commit, and publish a GitHub release – the release workflow attaches the
built file.

## License

MIT
