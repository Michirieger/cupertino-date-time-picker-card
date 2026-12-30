import type {
  DateTimeValue,
  DateValue,
  HassEntity,
  HomeAssistant,
  HourFormat,
  Part,
  PickerMode,
  TimeValue,
} from "./types";
import { TRANSLATIONS, type TranslationKey } from "./translations";
import { en } from "./translations/en";

/** Entities whose value the card edits. */
export const SUPPORTED_DOMAINS = ["input_datetime", "time", "date", "datetime"];

/** Entities the icon can switch, run or press. */
export const ICON_ENTITY_DOMAINS = [
  "automation", "button", "cover", "fan", "humidifier", "input_boolean", "input_button",
  "light", "media_player", "scene", "script", "siren", "switch", "valve",
];

const UNAVAILABLE = ["unavailable", "unknown"];

// ------------------------------------------------------------------ colors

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

// ------------------------------------------------------------------ entities

export function domainOf(entityId: string): string {
  return entityId.split(".")[0];
}

export function isUnavailable(stateObj: HassEntity | undefined): boolean {
  return !stateObj || !stateObj.state || UNAVAILABLE.includes(stateObj.state);
}

/** Which parts (date, time) an entity holds. */
export function entityParts(stateObj: HassEntity): Part[] {
  switch (domainOf(stateObj.entity_id)) {
    case "date":
      return ["date"];
    case "time":
      return ["time"];
    case "datetime":
      return ["date", "time"];
    default: {
      const parts: Part[] = [];
      if (stateObj.attributes.has_date) parts.push("date");
      if (stateObj.attributes.has_time) parts.push("time");
      return parts;
    }
  }
}

/**
 * The parts the card shows. The entity decides what is possible: a date entity
 * always shows the date, a time entity the time. Only an entity with both parts
 * can be limited to one of them with `mode`; a mode it can not show is ignored.
 */
export function shownParts(stateObj: HassEntity, mode: PickerMode | undefined): Part[] {
  const available = entityParts(stateObj);
  if (!mode || mode === "auto" || mode === "datetime") return available;
  return available.includes(mode) ? [mode] : available;
}

/** Whether the icon entity counts as "on", to color the icon like Mushroom does. */
export function isActive(stateObj: HassEntity | undefined): boolean {
  if (isUnavailable(stateObj)) return false;
  const domain = domainOf(stateObj!.entity_id);
  if (["button", "input_button", "scene"].includes(domain)) return true;
  return ["on", "open", "opening", "closing", "playing", "home"].includes(stateObj!.state);
}

// ------------------------------------------------------------------ time zones

/** Wall-clock parts of an instant in a time zone. */
function zonedParts(date: Date, timeZone: string | undefined) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hourCycle: "h23",
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
    second: "numeric",
  }).formatToParts(date);
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value ?? 0);
  return { y: get("year"), mo: get("month"), d: get("day"), h: get("hour") % 24, m: get("minute"), s: get("second") };
}

/**
 * The time zone a `datetime` entity is shown in. HA reads a time without an
 * offset in its own time zone, so the card shows and sends wall-clock times there.
 */
export function serverTimeZone(hass?: HomeAssistant): string | undefined {
  return hass?.config?.time_zone || undefined;
}

// ------------------------------------------------------------------ parse / serialize

const pad2 = (n: number) => String(n).padStart(2, "0");

export function parseValue(stateObj: HassEntity | undefined, hass?: HomeAssistant): DateTimeValue | null {
  if (!stateObj || isUnavailable(stateObj)) return null;
  const { state, attributes } = stateObj;
  const domain = domainOf(stateObj.entity_id);

  if (domain === "datetime") {
    const instant = new Date(state);
    if (isNaN(instant.getTime())) return null;
    const p = zonedParts(instant, serverTimeZone(hass));
    return { date: { y: p.y, mo: p.mo, d: p.d }, time: { h: p.h, m: p.m, s: p.s } };
  }

  let date: DateValue | null = null;
  let time: TimeValue | null = null;

  if (attributes.year !== undefined && attributes.month !== undefined && attributes.day !== undefined) {
    date = { y: Number(attributes.year), mo: Number(attributes.month), d: Number(attributes.day) };
  } else {
    const m = state.match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (m) date = { y: Number(m[1]), mo: Number(m[2]), d: Number(m[3]) };
  }

  if (attributes.hour !== undefined && attributes.minute !== undefined) {
    time = { h: Number(attributes.hour), m: Number(attributes.minute), s: Number(attributes.second ?? 0) };
  } else {
    const m = state.match(/(\d{1,2}):(\d{2})(?::(\d{2}))?$/);
    if (m) time = { h: Number(m[1]), m: Number(m[2]), s: Number(m[3] ?? 0) };
  }

  if (domain === "date") time = null;
  if (domain === "time") date = null;
  if (!date && !time) return null;
  return { date, time };
}

export function dateToString(d: DateValue): string {
  return `${d.y}-${pad2(d.mo)}-${pad2(d.d)}`;
}

export function timeToString(t: TimeValue): string {
  return `${pad2(t.h)}:${pad2(t.m)}:${pad2(t.s)}`;
}

/** The service call that stores `value` in the entity. */
export function serviceCall(
  stateObj: HassEntity,
  value: DateTimeValue,
  changed: Part[]
): { domain: string; service: string; data: Record<string, unknown> } {
  const entity_id = stateObj.entity_id;
  const domain = domainOf(entity_id);
  switch (domain) {
    case "time":
      return { domain, service: "set_value", data: { entity_id, time: timeToString(value.time!) } };
    case "date":
      return { domain, service: "set_value", data: { entity_id, date: dateToString(value.date!) } };
    case "datetime":
      return {
        domain,
        service: "set_value",
        data: { entity_id, datetime: `${dateToString(value.date!)} ${timeToString(value.time!)}` },
      };
    default: {
      // input_datetime keeps the part that is not sent.
      const data: Record<string, unknown> = { entity_id };
      if (changed.includes("date") && value.date) data.date = dateToString(value.date);
      if (changed.includes("time") && value.time) data.time = timeToString(value.time);
      return { domain: "input_datetime", service: "set_datetime", data };
    }
  }
}

/** Whether two values hold the same date or the same time. */
export function samePart(part: Part, a: DateTimeValue | null, b: DateTimeValue | null): boolean {
  if (part === "date") {
    const [x, y] = [a?.date, b?.date];
    return !!x && !!y && x.y === y.y && x.mo === y.mo && x.d === y.d;
  }
  const [x, y] = [a?.time, b?.time];
  return !!x && !!y && x.h === y.h && x.m === y.m && x.s === y.s;
}

export function daysInMonth(y: number, mo: number): number {
  return new Date(y, mo, 0).getDate();
}

/** Snap a minute/second value to the configured step; at the end, to the last one below `max`. */
export function snapToStep(value: number, step: number, max: number): number {
  return Math.min(Math.round(value / step), Math.ceil(max / step) - 1) * step;
}

// ------------------------------------------------------------------ locale & formatting

/** The user's language: from `hass`, or from the page, which Home Assistant sets. */
export function language(hass?: HomeAssistant): string {
  return (
    hass?.locale?.language ||
    hass?.language ||
    (typeof document !== "undefined" && document.documentElement.lang) ||
    navigator.language ||
    "en"
  );
}

/** Decide 12h vs 24h display, following the user's HA profile setting. */
export function use12Hour(format: HourFormat | undefined, hass?: HomeAssistant): boolean {
  // Without quotes, YAML makes a number of it.
  if (String(format) === "12") return true;
  if (String(format) === "24") return false;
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
    return timeToString(t).slice(0, withSeconds ? 8 : 5);
  }
}

export function formatDate(d: DateValue, hass?: HomeAssistant): string {
  const date = new Date(d.y, d.mo - 1, d.d);
  try {
    return new Intl.DateTimeFormat(language(hass), { day: "numeric", month: "short", year: "numeric" }).format(date);
  } catch {
    return dateToString(d);
  }
}

/** Month names for the month wheel, January first. */
export function monthNames(hass?: HomeAssistant, style: "long" | "short" = "long"): string[] {
  const fmt = new Intl.DateTimeFormat(language(hass), { month: style });
  return Array.from({ length: 12 }, (_, i) => {
    const name = fmt.format(new Date(2000, i, 1));
    return name.charAt(0).toLocaleUpperCase(language(hass)) + name.slice(1);
  });
}

/** The order of day, month and year in the user's language, like iOS uses for its wheels. */
export function dateOrder(hass?: HomeAssistant): Array<"day" | "month" | "year"> {
  try {
    const order = new Intl.DateTimeFormat(language(hass), { day: "numeric", month: "long", year: "numeric" })
      .formatToParts(new Date(2000, 11, 24))
      .map((p) => p.type)
      .filter((t): t is "day" | "month" | "year" => t === "day" || t === "month" || t === "year");
    return order.length === 3 ? order : ["day", "month", "year"];
  } catch {
    return ["day", "month", "year"];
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

/** "5 minutes ago", in the user's language. */
export function formatRelative(iso: string, hass?: HomeAssistant): string {
  const seconds = (new Date(iso).getTime() - Date.now()) / 1000;
  if (isNaN(seconds)) return "";
  const units: Array<[Intl.RelativeTimeFormatUnit, number]> = [
    ["year", 31536000], ["month", 2592000], ["week", 604800], ["day", 86400], ["hour", 3600], ["minute", 60],
  ];
  const rtf = new Intl.RelativeTimeFormat(language(hass), { numeric: "auto" });
  for (const [unit, size] of units) {
    if (Math.abs(seconds) >= size) return capitalize(rtf.format(Math.round(seconds / size), unit), hass);
  }
  return capitalize(rtf.format(Math.round(seconds), "second"), hass);
}

function capitalize(text: string, hass?: HomeAssistant): string {
  return text.charAt(0).toLocaleUpperCase(language(hass)) + text.slice(1);
}

// ------------------------------------------------------------------ translations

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

/** Translate a key into the user's language; `{name}` placeholders are filled from `vars`. */
export function localize(
  hass: HomeAssistant | undefined,
  key: TranslationKey,
  vars: Record<string, string> = {}
): string {
  const lang = resolveLanguage(language(hass));
  const text = (lang && TRANSLATIONS[lang][key]) || en[key] || key;
  return text.replace(/\{(\w+)\}/g, (_, v) => vars[v] ?? "");
}
