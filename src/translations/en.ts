/** English is the reference language: every other language falls back to it. */
export const en = {
  "done": "Done",
  "cancel": "Cancel",
  "unavailable": "Unavailable",
  "no_entity": "Select an input_datetime or time entity",
  "not_found": "Entity not found",
  "no_time": "This input_datetime has no time",
  "hour": "Hour",
  "minute": "Minute",
  "second": "Second",
  "period": "AM/PM",
  "entity": "Entity",
  "name": "Name",
  "icon": "Icon",
  "icon_color": "Icon color",
  "hour_format": "Hour format",
  "minute_step": "Minute interval",
  "show_seconds": "Show seconds",
  "display_mode": "Display",
  "apply_mode": "Apply value",
  "secondary_info": "Secondary information",
  "haptics": "Haptic feedback",
  "hf_auto": "Automatic (user profile)",
  "hf_12": "12 hours (AM/PM)",
  "hf_24": "24 hours",
  "dm_expandable": "Expandable (tap the time)",
  "dm_inline": "Always open",
  "am_auto": "Automatically after scrolling",
  "am_confirm": "With Done button",
  "si_none": "None",
  "si_last-changed": "Last changed",
  "si_last-updated": "Last updated"
};

export type TranslationKey = keyof typeof en;
export type Translation = Partial<Record<TranslationKey, string>>;
