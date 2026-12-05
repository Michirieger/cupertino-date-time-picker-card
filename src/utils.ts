import type { HassEntity, HomeAssistant, HourFormat, TimeValue } from "./types";
import { TRANSLATIONS, type TranslationKey } from "./translations";
import { en } from "./translations/en";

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

/** Map a Home Assistant language code onto one of the bundled translations. */
function resolveLanguage(lang: string): string | undefined {
  if (TRANSLATIONS[lang]) return lang;
  const lower = lang.toLowerCase();
  if (lower === "zh-cn" || lower === "zh-sg" || lower === "zh" || lower === "zh-hans") return "zh-Hans";
  if (lower === "zh-tw" || lower === "zh-hk" || lower === "zh-mo" || lower === "zh-hant") return "zh-Hant";
  if (lower === "no" || lower === "nn") return "nb";
  const base = lower.split("-")[0];
  return base !== "zh" && TRANSLATIONS[base] ? base : undefined;
}

export function localize(hass: HomeAssistant | undefined, key: TranslationKey): string {
  const lang = resolveLanguage(language(hass));
  return (lang && TRANSLATIONS[lang][key]) || en[key] || key;
}
