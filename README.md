# Cupertino Date & Time Picker

A Home Assistant dashboard card for setting a **date, a time, or both**, with
**iOS (Cupertino) style wheel pickers**, designed to sit right next to your
[Mushroom](https://github.com/piitaya/lovelace-mushroom) cards.

![Light theme](docs/demo-light.png)

<details>
<summary>Dark theme</summary>

![Dark theme](docs/demo-dark.png)

</details>

<!-- ha-marketplace:exclude-start -->
[![Open your Home Assistant instance and open this repository in the Marketplace.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=Michirieger&repository=cupertino-date-time-picker-card&category=plugin)
<!-- ha-marketplace:exclude-end -->

## Features

- Mushroom layout: round colored icon, bold name, optional secondary line
- iOS compact date and time "pills" – tap one to expand its wheels
- Real 3D drum wheels with snapping, endless scrolling and momentum (touch, mouse wheel, trackpad, keyboard)
- Date wheels in the order of your language (day–month–year, month–day–year, year–month–day)
- 24-hour or 12-hour (AM/PM) format, picked automatically from the HA user profile
- Minute interval (e.g. 5 or 15 minutes), optional seconds
- Apply the value automatically or confirm with **Done** / **Cancel**
- Optional **icon entity**: the icon shows and toggles another entity, like an automation or an `input_boolean`
- Haptic feedback in the Companion app
- Light and dark theme, theme colors and Mushroom theme variables
- Visual editor, suggested in the card picker for matching entities
- Translated into 18 languages, including every field of the visual editor (see [Translations](#translations))
- Works with a keyboard and screen readers

Supported entities:

| Domain | What the card edits |
|---|---|
| `input_datetime` | Date and/or time, depending on the helper. With `mode`, only one part of a date-and-time helper. |
| `date` | Date entities of integrations |
| `time` | Time entities of integrations (e.g. a device's alarm time) |
| `datetime` | Date and time entities of integrations. Shown and set in the time zone of Home Assistant. |

<!-- ha-marketplace:exclude-start -->
## Installation

### Marketplace / HACS

Use the button above, or:

1. Open **Settings → Marketplace** (Home Assistant 2026.11 and later) or **HACS** (2026.10 and older).
2. Add this repository as a custom repository of type **Dashboard**:
   `https://github.com/Michirieger/cupertino-date-time-picker-card`
3. Install **Cupertino Date & Time Picker** and reload your browser.

### Manual

1. Download `cupertino-date-time-picker-card.js` from the [latest release](https://github.com/Michirieger/cupertino-date-time-picker-card/releases/latest) and copy it to `config/www/`.
2. Go to **Settings → Dashboards → ⋮ → Resources → Add resource**:
   - URL: `/local/cupertino-date-time-picker-card.js?v=2.0.0`
   - Type: **JavaScript module**
3. Reload your browser. When updating, bump the version in the URL.
<!-- ha-marketplace:exclude-end -->

## Upgrading from 1.x

Version 2.0.0 renamed the repository, the file and the card type from
`cupertino-time-picker-card` to `cupertino-date-time-picker-card`.

- **Marketplace / HACS:** just update. The resource is swapped for you.
- **Manual install:** replace the old file and resource with `cupertino-date-time-picker-card.js`.
- **Dashboards:** nothing to do. `type: custom:cupertino-time-picker-card` keeps
  working; new cards use `type: custom:cupertino-date-time-picker-card`.

## Usage

The card shows up in the card picker as **Cupertino Date & Time Picker**, and is
suggested when you pick a date or time entity. Everything can be set up in the
visual editor. In YAML:

```yaml
type: custom:cupertino-date-time-picker-card
entity: input_datetime.alarm
icon_color: orange
```

Alarm time with an icon that turns the wake-up automation on and off:

```yaml
type: custom:cupertino-date-time-picker-card
entity: input_datetime.alarm
icon_color: orange
icon_entity: automation.wake_up
```

Date only, always open:

```yaml
type: custom:cupertino-date-time-picker-card
entity: date.waste_collection
icon_color: green
display_mode: inline
```

Date and time, 15-minute steps, confirmed with **Done**:

```yaml
type: custom:cupertino-date-time-picker-card
entity: datetime.vacation_start
icon_color: blue
minute_step: 15
apply_mode: confirm
```

## Options

| Option | Type | Default | Description |
|---|---|---|---|
| `entity` | string | **required** | An `input_datetime`, `date`, `time` or `datetime` entity |
| `name` | string | friendly name | Card title |
| `icon` | string | entity icon | e.g. `mdi:alarm` |
| `icon_color` | string | `blue` | Mushroom color name (`red`, `orange`, `amber`, `green`, `teal`, `blue`, `purple`, …) or any CSS color |
| `mode` | `auto` \| `date` \| `time` \| `datetime` | `auto` | What to pick. `auto` shows everything the entity holds. |
| `hour_format` | `auto` \| `24` \| `12` | `auto` | `auto` follows the HA user profile |
| `minute_step` | number | `1` | Minute interval (1–30) |
| `show_seconds` | boolean | `false` | Show a seconds wheel |
| `display_mode` | `expandable` \| `inline` | `expandable` | Wheels expand on tap, or are always visible |
| `apply_mode` | `auto` \| `confirm` | `auto` | `auto` saves shortly after scrolling, `confirm` shows **Cancel** / **Done** |
| `secondary_info` | `none` \| `last-changed` \| `last-updated` | `none` | Secondary line below the name |
| `icon_entity` | string | – | Optional entity shown by the icon, e.g. `automation.*`, `input_boolean.*`, `switch.*`, `light.*`, `script.*`, `scene.*`, `button.*` |
| `icon_tap_action` | `more-info` \| `toggle` \| `none` | `toggle` with `icon_entity`, else `more-info` | What a tap on the icon does |
| `haptics` | boolean | `true` | Haptic feedback (Companion app) |

### The icon entity

With `icon_entity`, the icon shows the state of that entity: in color while it is
on, gray while it is off. A tap on the icon then:

- toggles automations, input booleans, switches, lights, fans, covers, valves, sirens, humidifiers and media players,
- runs scripts and activates scenes,
- presses buttons and input buttons.

Set `icon_tap_action: more-info` to open its details instead, or `none` to make the icon a plain indicator.

## Translations

The card follows the language set in your Home Assistant user profile. All texts –
buttons, messages, screen reader labels and every field, option and help text of
the visual editor – are translated. Dates, times, month names and AM/PM are
formatted by the browser for that language.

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

To release: bump the version in `package.json` (the card reads it at build time),
build, commit, and publish a GitHub release tagged `v<version>` (e.g. `v2.0.0`). The release
workflow attaches the built file to it.

## License

MIT
