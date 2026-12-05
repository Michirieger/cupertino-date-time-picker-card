import type { HassEntity, HomeAssistant, HourFormat, TimeValue } from "./types";

export const SUPPORTED_DOMAINS = ["input_datetime", "time"];

/** Named colors as used by Mushroom / the HA `ui_color` selector. */
const NAMED_COLORS = new Set([
  "primary", "accent", "red", "pink", "purple", "deep-purple", "indigo", "blue",
  "light-blue", "cyan", "teal", "green", "light-green", "lime", "yellow", "amber",
  "orange", "deep-orange", "brown", "light-grey", "grey", "dark-grey", "blue-grey",
  "black", "white", "disabled",
]);

/** Resolve a color option into a CSS color value. */
export function resolveColor(color: string | undefined): string {
  if (!color || color === "none") return "var(--blue-color, #2196f3)";
  if (NAMED_COLORS.has(color)) {
    if (color === "disabled") return "var(--disabled-color, #bdbdbd)";
    return `var(--${color}-color)`;
  }
  return color;
}

export function domainOf(entityId: string): string {
  return entityId.split(".")[0];
}

/** Parse the time part out of an input_datetime / time entity state. */
export function parseTime(stateObj: HassEntity | undefined): TimeValue | null {
  if (!stateObj) return null;
  const { state, attributes } = stateObj;
  if (state === "unavailable" || state === "unknown" || !state) return null;

  if (attributes.hour !== undefined && attributes.minute !== undefined) {
    return { h: Number(attributes.hour), m: Number(attributes.minute), s: Number(attributes.second ?? 0) };
  }
  const match = state.match(/(\d{1,2}):(\d{2})(?::(\d{2}))?$/);
  if (!match) return null;
  return { h: Number(match[1]), m: Number(match[2]), s: Number(match[3] ?? 0) };
}

export function timeToServiceString(t: TimeValue): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${pad(t.h)}:${pad(t.m)}:${pad(t.s)}`;
}

export function sameTime(a: TimeValue | null, b: TimeValue | null, withSeconds: boolean): boolean {
  if (!a || !b) return false;
  return a.h === b.h && a.m === b.m && (!withSeconds || a.s === b.s);
}

export function language(hass?: HomeAssistant): string {
  return hass?.locale?.language || hass?.language || navigator.language || "en";
}

/** Decide 12h vs 24h display, following the user's HA profile setting. */
export function use12Hour(format: HourFormat | undefined, hass?: HomeAssistant): boolean {
  if (format === "12") return true;
  if (format === "24") return false;
  const pref = hass?.locale?.time_format;
  if (pref === "12") return true;
  if (pref === "24") return false;
  const lang = pref === "system" ? undefined : language(hass);
  try {
    const cycle = new Intl.DateTimeFormat(lang, { hour: "numeric" }).resolvedOptions().hourCycle;
    return cycle === "h11" || cycle === "h12";
  } catch {
    return false;
  }
}

export function formatTime(t: TimeValue, twelveHour: boolean, withSeconds: boolean, hass?: HomeAssistant): string {
  const date = new Date(2000, 0, 1, t.h, t.m, t.s);
  try {
    return new Intl.DateTimeFormat(language(hass), {
      hour: twelveHour ? "numeric" : "2-digit",
      minute: "2-digit",
      second: withSeconds ? "2-digit" : undefined,
      hourCycle: twelveHour ? "h12" : "h23",
    }).format(date);
  } catch {
    return timeToServiceString(t).slice(0, withSeconds ? 8 : 5);
  }
}

export function dayPeriodLabels(hass?: HomeAssistant): [string, string] {
  const fmt = (h: number) => {
    try {
      const parts = new Intl.DateTimeFormat(language(hass), { hour: "numeric", hourCycle: "h12" })
        .formatToParts(new Date(2000, 0, 1, h));
      return parts.find((p) => p.type === "dayPeriod")?.value;
    } catch {
      return undefined;
    }
  };
  return [fmt(9) || "AM", fmt(21) || "PM"];
}

/** Snap a minute/second value to the configured step. */
export function snapToStep(value: number, step: number, max: number): number {
  const snapped = Math.round(value / step) * step;
  return snapped >= max ? max - step : snapped;
}

const STRINGS: Record<string, Record<string, string>> = {
  en: {
    done: "Done",
    cancel: "Cancel",
    unavailable: "Unavailable",
    no_entity: "Select an input_datetime or time entity",
    not_found: "Entity not found",
    no_time: "This input_datetime has no time component",
    wrong_domain: "Only input_datetime and time entities are supported",
    entity: "Entity",
    name: "Name",
    icon: "Icon",
    icon_color: "Icon color",
    hour_format: "Hour format",
    minute_step: "Minute interval",
    show_seconds: "Show seconds",
    display_mode: "Display",
    apply_mode: "Apply value",
    secondary_info: "Secondary information",
    haptics: "Haptic feedback",
    hf_auto: "Automatic (user profile)",
    hf_12: "12 hours (AM/PM)",
    hf_24: "24 hours",
    dm_expandable: "Expandable (tap the time)",
    dm_inline: "Always open",
    am_auto: "Automatically after scrolling",
    am_confirm: "With Done button",
    si_none: "None",
    "si_last-changed": "Last changed",
    "si_last-updated": "Last updated",
  },
  de: {
    done: "Fertig",
    cancel: "Abbrechen",
    unavailable: "Nicht verfügbar",
    no_entity: "Wähle eine input_datetime- oder time-Entität",
    not_found: "Entität nicht gefunden",
    no_time: "Dieses input_datetime hat keine Uhrzeit",
    wrong_domain: "Nur input_datetime- und time-Entitäten werden unterstützt",
    entity: "Entität",
    name: "Name",
    icon: "Symbol",
    icon_color: "Symbolfarbe",
    hour_format: "Stundenformat",
    minute_step: "Minutenschritte",
    show_seconds: "Sekunden anzeigen",
    display_mode: "Darstellung",
    apply_mode: "Wert übernehmen",
    secondary_info: "Zusatzinformation",
    haptics: "Haptisches Feedback",
    hf_auto: "Automatisch (Benutzerprofil)",
    hf_12: "12 Stunden (AM/PM)",
    hf_24: "24 Stunden",
    dm_expandable: "Ausklappbar (Uhrzeit antippen)",
    dm_inline: "Immer geöffnet",
    am_auto: "Automatisch nach dem Scrollen",
    am_confirm: "Mit Fertig-Button",
    si_none: "Keine",
    "si_last-changed": "Zuletzt geändert",
    "si_last-updated": "Zuletzt aktualisiert",
  },
};

export function localize(hass: HomeAssistant | undefined, key: string): string {
  const lang = language(hass).split("-")[0];
  return STRINGS[lang]?.[key] ?? STRINGS.en[key] ?? key;
}
