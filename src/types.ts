export interface HassEntity {
  entity_id: string;
  state: string;
  attributes: Record<string, any>;
  last_changed: string;
  last_updated: string;
}

export interface HomeAssistant {
  states: Record<string, HassEntity>;
  language: string;
  locale?: { language: string; time_format?: string; time_zone?: string };
  config?: { time_zone?: string };
  themes?: { darkMode?: boolean };
  callService(domain: string, service: string, data?: Record<string, unknown>): Promise<unknown>;
}

export type HourFormat = "auto" | "12" | "24";
export type DisplayMode = "expandable" | "inline";
export type ApplyMode = "auto" | "confirm";
export type SecondaryInfo = "none" | "last-changed" | "last-updated";
export type PickerMode = "auto" | "date" | "time" | "datetime";
export type IconTapAction = "more-info" | "toggle" | "none";

export interface CupertinoDateTimePickerCardConfig {
  type: string;
  entity?: string;
  name?: string;
  icon?: string;
  icon_color?: string;
  icon_entity?: string;
  icon_tap_action?: IconTapAction;
  mode?: PickerMode;
  hour_format?: HourFormat;
  minute_step?: number;
  show_seconds?: boolean;
  display_mode?: DisplayMode;
  apply_mode?: ApplyMode;
  secondary_info?: SecondaryInfo;
  haptics?: boolean;
}

export interface TimeValue {
  h: number;
  m: number;
  s: number;
}

export interface DateValue {
  y: number;
  /** Month, 1–12. */
  mo: number;
  d: number;
}

/** The part of the value a wheel set edits. */
export type Part = "date" | "time";

export interface DateTimeValue {
  date: DateValue | null;
  time: TimeValue | null;
}

export interface WheelItem {
  value: number | string;
  label: string;
}
