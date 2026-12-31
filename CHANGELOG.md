# Changelog

## v2.0.4

Values are only saved when you picked them, and what is saved is what the card shows:

- Fix: a long press on the item that is already centered left the wheel thinking it was
  still being moved, so it stopped following outside changes.
- Fix: a tap on an item or a turn of the mouse wheel could be lost on a slow device.
- Fix: a finger resting on a wheel, or a card that was hidden while a wheel was moving,
  could save a value nobody picked.
- Fix: wheels stood on the first item after a card was hidden or its view was left.
- Fix: a wheel could land one item off, because the browser snapped to the tilted labels.
- Fix: the day could jump when the month changed while the day wheel was moving.
- Fix: **Done**, or closing the wheels, ignored a wheel that was still moving. **Cancel**
  did not stop it. **Done** can now be pressed while the first wheel still moves.
- Fix: a pick was lost when Home Assistant confirmed an earlier one at that moment, or
  when you left the view right after it or while the wheel was still moving.
- Fix: picking only the date of a `datetime` entity changed the seconds and could round
  the minutes of its time.
- Fix: quick arrow key presses each count; Home and End go to the first and last item.
- Fix: `hour_format: 24` works without quotes, years below a picked one stay on the wheel,
  and `minute_step` values that do not divide 60 show the right minute.
- Fix: a wheel checks again that it stands on the value of the entity, in case the browser
  ignored the first attempt right after a touch.
- New: turn the wheels by dragging them with the mouse, with momentum.
- Changed: when the entity changes elsewhere while a pick is not saved yet, the card shows
  the new value and drops the pick. Before, the pick hid the change.
- README: removed the section on upgrading from 1.x.

## v2.0.3

- Fix: when the entity changed outside the card (an automation, a service call, another
  device), the wheels could land one notch off and the card then saved that wrong value
  (`apply_mode: auto`) or held it as a draft that hid later changes (`apply_mode: confirm`).
  The wheels now only pick a value after real input (touch, mouse wheel, drag, keyboard or
  a tap on an item). After a scroll the card started itself, they go back to the entity's
  value. ([#1](https://github.com/Michirieger/cupertino-date-time-picker-card/issues/1))
- README: install by searching the Marketplace or HACS; the custom repository is only a fallback.

## v2.0.2

- The entity decides which modes are possible: the editor offers `mode` only for
  entities that hold a date and a time; `date` and `time` entities hide it. Time
  options (hour format, minute step, seconds) only show when a time is picked.
- The editor no longer writes options that are at their default into the YAML.
- Better default size: cards with a date suggest the full width in sections views.
- Narrow cards use short month names and a tighter layout, so day, month and year
  no longer get cut off.

## v2.0.1

No changes to the card itself.

- Complete README: requirements, step-by-step installation, troubleshooting &
  FAQ, known limitations, support and contributing
- Screenshots show in HACS and the Marketplace
- Issue templates for bugs, feature requests and translations

## v2.0.0

**Renamed:** the repository, the file and the card type are now
`cupertino-date-time-picker-card`. Existing dashboards keep working: the old
type `custom:cupertino-time-picker-card` is still registered. If you installed
the file by hand, replace the old file and resource with
`cupertino-date-time-picker-card.js`.

### New

- Dates: `input_datetime` (date, time or both), `date`, `time` and `datetime`
  entities, with iOS-style day/month/year wheels in the order of your language
- `mode` option to pick only the date or only the time of an entity
- Optional `icon_entity`: the icon shows its state and toggles, runs or presses
  it (automations, input booleans, switches, lights, scripts, scenes, buttons, …)
- `icon_tap_action`: `more-info`, `toggle` or `none`
- Visual editor with translated fields, options, help texts and sections
- Suggested in the card picker for date and time entities

### Improved

- Accessibility: native buttons, screen reader values for the wheels,
  reduced motion support
- No longer depends on internal Home Assistant elements for the editor and
  the relative time
- Ready for the Home Assistant Marketplace

## 1.0.0

- First release: iOS-style wheel time picker in Mushroom style, 18 languages
