# Cupertino Date & Time Picker

[![HACS Custom](https://img.shields.io/badge/HACS-Custom-41BDF5.svg)](https://hacs.xyz/)
[![GitHub release](https://img.shields.io/github/v/release/Michirieger/cupertino-date-time-picker-card?sort=semver)](https://github.com/Michirieger/cupertino-date-time-picker-card/releases/latest)
[![Downloads](https://img.shields.io/github/downloads/Michirieger/cupertino-date-time-picker-card/total)](https://github.com/Michirieger/cupertino-date-time-picker-card/releases)
[![Validate](https://github.com/Michirieger/cupertino-date-time-picker-card/actions/workflows/validate.yaml/badge.svg)](https://github.com/Michirieger/cupertino-date-time-picker-card/actions/workflows/validate.yaml)
[![Build](https://github.com/Michirieger/cupertino-date-time-picker-card/actions/workflows/build.yml/badge.svg)](https://github.com/Michirieger/cupertino-date-time-picker-card/actions/workflows/build.yml)
[![License: MIT](https://img.shields.io/github/license/Michirieger/cupertino-date-time-picker-card)](LICENSE)

A Home Assistant dashboard card for setting a **date, a time, or both**, with
**iOS (Cupertino) style wheel pickers**, designed to sit right next to your
[Mushroom](https://github.com/piitaya/lovelace-mushroom) cards.

![Cupertino Date & Time Picker cards in the light theme](https://raw.githubusercontent.com/Michirieger/cupertino-date-time-picker-card/main/docs/demo-light.png)

<details>
<summary>Dark theme</summary>

![Cupertino Date & Time Picker cards in the dark theme](https://raw.githubusercontent.com/Michirieger/cupertino-date-time-picker-card/main/docs/demo-dark.png)

</details>

<!-- ha-marketplace:exclude-start -->
## Contents

- [Features](#features)
- [Requirements](#requirements)
- [Installation](#installation)
- [Upgrading from 1.x](#upgrading-from-1x)
- [Usage](#usage)
- [Options](#options)
- [Translations](#translations)
- [Theming](#theming)
- [Troubleshooting & FAQ](#troubleshooting--faq)
- [Known limitations](#known-limitations)
- [Support](#support)
- [Contributing](#contributing)
- [Credits](#credits)
- [License](#license)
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
- Translated into 18 languages, including every field of the visual editor
- Works with a keyboard and screen readers, respects "reduce motion"

## Requirements

- Home Assistant **2024.8** or later
- At least one supported entity:

| Domain | What the card edits | Where it comes from |
|---|---|---|
| `input_datetime` | Date and/or time, depending on the helper | **Settings → Devices & services → Helpers → Create helper → Date and/or time** |
| `date` | Date | Integrations that provide date entities |
| `time` | Time | Integrations that provide time entities, e.g. a device's alarm time |
| `datetime` | Date and time | Integrations that provide date-and-time entities |

Mushroom does **not** need to be installed. The card only borrows its look, and
picks up Mushroom theme variables if your theme sets them.

<!-- ha-marketplace:exclude-start -->
## Installation

### Marketplace / HACS (recommended)

[![Open your Home Assistant instance and open this repository in the Marketplace or HACS.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=Michirieger&repository=cupertino-date-time-picker-card&category=plugin)

Click the button: it opens this card in the Marketplace (Home Assistant 2026.11 and later)
or in HACS (2026.10 and older) of your own Home Assistant, and offers to add the
repository if it is not known yet. Then select **Download** and reload your browser.

Or add the repository by hand:

1. Open **Settings → Marketplace** (Home Assistant 2026.11 and later) or **HACS** in the sidebar (2026.10 and older).
2. Open the **⋮** menu in the top right and select **Custom repositories**.
3. Enter `https://github.com/Michirieger/cupertino-date-time-picker-card`, choose the type **Dashboard**, and select **Add**.
4. Search for **Cupertino Date & Time Picker**, open it and select **Download**.
5. Reload your browser (on the Companion app: **Settings → Companion app → Troubleshooting → Reset frontend cache**).

The Marketplace and HACS register the dashboard resource for you.

### Manual

1. Download `cupertino-date-time-picker-card.js` from the [latest release](https://github.com/Michirieger/cupertino-date-time-picker-card/releases/latest).
2. Copy it to the `www` folder in your Home Assistant configuration folder (create the folder if it does not exist).
3. Go to **Settings → Dashboards → ⋮ → Resources → Add resource** and enter:
   - URL: `/local/cupertino-date-time-picker-card.js?v=2.0.2`
   - Resource type: **JavaScript module**
4. Reload your browser.

When you update by hand, replace the file and bump the `?v=` number in the resource URL,
so browsers load the new version instead of a cached one.
<!-- ha-marketplace:exclude-end -->

## Upgrading from 1.x

Version 2.0.0 renamed the repository, the file and the card type from
`cupertino-time-picker-card` to `cupertino-date-time-picker-card`.

- **Marketplace / HACS:** just update. The resource is swapped for you.
- **Manual install:** replace the old file and resource with `cupertino-date-time-picker-card.js`.
- **Dashboards:** nothing to do. `type: custom:cupertino-time-picker-card` keeps
  working; new cards use `type: custom:cupertino-date-time-picker-card`.

See the [changelog](CHANGELOG.md) for everything that changed.

## Usage

### Visual editor

1. Open a dashboard, select **Edit dashboard** and then **Add card**.
2. Search for **Cupertino Date & Time Picker**, or pick a date or time entity – the card is suggested for it.
3. Set it up in the editor. All options are explained below.

### YAML

Minimal configuration:

```yaml
type: custom:cupertino-date-time-picker-card
entity: input_datetime.alarm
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

Only the time of a date-and-time helper, with seconds and a 12-hour clock:

```yaml
type: custom:cupertino-date-time-picker-card
entity: input_datetime.next_run
mode: time
show_seconds: true
hour_format: "12"
```

### How values are saved

| Entity | Action the card calls |
|---|---|
| `input_datetime` | `input_datetime.set_datetime` with `date` and/or `time` (the other part is kept) |
| `date` | `date.set_value` |
| `time` | `time.set_value` |
| `datetime` | `datetime.set_value`, in the time zone of Home Assistant |

With `apply_mode: auto`, the value is saved about a second after the wheels stop,
so you can turn several wheels first. With `apply_mode: confirm`, nothing is saved
until you select **Done**.

## Options

| Option | Type | Default | Description |
|---|---|---|---|
| `entity` | string | **required** | An `input_datetime`, `date`, `time` or `datetime` entity |
| `name` | string | friendly name | Card title |
| `icon` | string | entity icon | e.g. `mdi:alarm` |
| `icon_color` | string | `blue` | Mushroom color name (`red`, `orange`, `amber`, `green`, `teal`, `blue`, `purple`, …) or any CSS color |
| `mode` | `auto` \| `date` \| `time` \| `datetime` | `auto` | What to pick. `auto` shows everything the entity holds. Only for entities with date **and** time (`datetime`, `input_datetime` with both); `date` and `time` entities set the mode themselves. |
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

Other languages fall back to English. Found a wrong word, or want to add a
language? See [Contributing](#contributing).

## Theming

The card uses the Mushroom variables if your theme sets them
(`--mush-spacing`, `--mush-icon-size`, `--mush-card-primary-font-size`, …),
and the HA color variables (`--orange-color`, `--primary-text-color`, …).
In addition:

| Variable | Description |
|---|---|
| `--ctp-wheel-font-size` | Font size of the wheels (default `21px`) |
| `--ctp-wheel-text-color` | Text color of the wheels |

## Troubleshooting & FAQ

**"Custom element doesn't exist: cupertino-date-time-picker-card"**
The file is not loaded. Check that the resource exists under **Settings → Dashboards → ⋮ → Resources**,
then reload the browser without cache (<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>R</kbd>, on a Mac <kbd>Cmd</kbd>+<kbd>Shift</kbd>+<kbd>R</kbd>).
In the Companion app, use **Settings → Companion app → Troubleshooting → Reset frontend cache**.

**Which version is loaded?**
Open the browser console (<kbd>F12</kbd>). The card logs `CUPERTINO-DATE-TIME-PICKER-CARD` with its version.

**I don't see an update in the Marketplace or HACS.**
New releases can take a few hours to show up. In the Marketplace or HACS, open the
repository, select **⋮ → Update information**, and check again.

**The card shows a date although I set `mode: time` (or the other way round).**
The entity does not hold that part, e.g. `mode: time` on a `date` entity. The card then
shows what the entity holds. The visual editor only offers `mode` for entities that
hold both a date and a time.

**A `datetime` entity shows another time than I expect.**
The card shows and sets `datetime` entities in the time zone of Home Assistant
(**Settings → System → General**), because that is how Home Assistant reads a time
without a time zone. If your browser is in another time zone, the times differ by that offset.

**The icon does nothing when I tap it.**
`icon_tap_action: toggle` needs an `icon_entity`. Without one, a tap opens the details
of the card's entity. With `icon_tap_action: none`, the icon does nothing on purpose.

**Can I use the old `custom:cupertino-time-picker-card` type?**
Yes. It still works, but new cards should use `custom:cupertino-date-time-picker-card`.

## Known limitations

- The year wheel shows ten years before and after today, extended to include the current value.
- Only one set of wheels (date or time) is open at a time.
- Haptic feedback only works in the Home Assistant Companion app.
- The icon is drawn with Home Assistant's own icon element, which is not a stable API for
  custom cards. A Home Assistant update could change it.

## Support

- Found a bug or have an idea? [Open an issue](https://github.com/Michirieger/cupertino-date-time-picker-card/issues/new/choose).
- Please include your Home Assistant version, the card version, your browser or app, and the card's YAML.

## Contributing

Contributions are welcome – bug fixes, features and translations.

### Development setup

```bash
npm install
```

```bash
npm run build
```

`npm run watch` rebuilds on every change, `npm run typecheck` checks the types.
`demo/index.html` shows the card with a mocked Home Assistant: serve the project
folder with any local web server (e.g. `npx serve .`) and open `/demo/`. Append
`?lang=de` to try another language, `&dark` for the dark theme.

### Translations

Copy `src/translations/en.ts` to `src/translations/<code>.ts`, translate the values,
and register the file in `src/translations/index.ts`. Keep the `{name}` placeholders as they are.

### Pull requests

1. Fork the repository and create a branch from `main`.
2. Make your change, run `npm run build`, and commit the updated `dist/` file too – the
   build workflow checks that it matches the source.
3. Open a pull request and describe what you changed and why.

### Releases

Bump the version in `package.json` (the card reads it at build time), add the changes to
[CHANGELOG.md](CHANGELOG.md), build, commit, and publish a GitHub release tagged
`v<version>` (e.g. `v2.0.0`). The release workflow attaches the built file to it.

## Credits

- Design inspired by [Mushroom](https://github.com/piitaya/lovelace-mushroom) by Paul Bottein and
  the iOS date and time pickers.
- Built with [Lit](https://lit.dev/).

## License

[MIT](LICENSE) © Michirieger
