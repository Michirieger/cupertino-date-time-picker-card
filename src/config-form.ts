import type { TranslationKey } from "./translations";
import type { CupertinoDateTimePickerCardConfig, HomeAssistant, Part } from "./types";
import { ICON_ENTITY_DOMAINS, SUPPORTED_DOMAINS, entityParts, localize, shownParts } from "./utils";

const HELPERS: Record<string, TranslationKey> = {
  mode: "help_mode",
  icon_entity: "help_icon_entity",
  icon_tap_action: "help_icon_tap_action",
};

/** The parts the picked entity holds; both while no entity is picked yet. */
export function availableParts(hass: HomeAssistant | undefined, entityId: string | undefined): Part[] {
  const stateObj = entityId ? hass?.states[entityId] : undefined;
  return stateObj ? entityParts(stateObj) : ["date", "time"];
}

/**
 * The editor form, built for the picked entity: a date-and-time entity offers
 * the modes, a date or time entity only shows the options that apply to it.
 */
export function buildForm(hass: HomeAssistant | undefined, config: Partial<CupertinoDateTimePickerCardConfig>) {
  const t = (key: string) => localize(hass, key as TranslationKey);
  const select = (name: string, prefix: string, values: string[]) => ({
    name,
    selector: {
      select: {
        mode: "dropdown",
        options: values.map((value) => ({ value, label: t(`${prefix}_${value}`) })),
      },
    },
  });

  const available = availableParts(hass, config.entity);
  const stateObj = config.entity ? hass?.states[config.entity] : undefined;
  const shown = stateObj ? shownParts(stateObj, config.mode) : available;
  const hasTime = shown.includes("time");

  const picker: unknown[] = [];
  if (available.length > 1) picker.push(select("mode", "mode", ["auto", "date", "time"]));
  if (hasTime) {
    picker.push(
      {
        type: "grid",
        name: "",
        schema: [
          select("hour_format", "hf", ["auto", "24", "12"]),
          { name: "minute_step", selector: { number: { min: 1, max: 30, step: 1, mode: "box" } } },
        ],
      },
      {
        type: "grid",
        name: "",
        schema: [select("apply_mode", "am", ["auto", "confirm"]), { name: "show_seconds", selector: { boolean: {} } }],
      }
    );
  } else {
    picker.push(select("apply_mode", "am", ["auto", "confirm"]));
  }

  return {
    schema: [
      { name: "entity", required: true, selector: { entity: { filter: { domain: SUPPORTED_DOMAINS } } } },
      {
        type: "grid",
        name: "",
        schema: [
          { name: "name", selector: { text: {} } },
          { name: "icon", selector: { icon: {} }, context: { icon_entity: "entity" } },
        ],
      },
      {
        type: "expandable",
        name: "",
        flatten: true,
        title: t("sec_picker"),
        icon: "mdi:calendar-clock",
        schema: picker,
      },
      {
        type: "expandable",
        name: "",
        flatten: true,
        title: t("sec_display"),
        icon: "mdi:palette-outline",
        schema: [
          { name: "icon_color", selector: { ui_color: { default_color: "blue" } } },
          {
            type: "grid",
            name: "",
            schema: [
              select("display_mode", "dm", ["expandable", "inline"]),
              select("secondary_info", "si", ["none", "last-changed", "last-updated"]),
            ],
          },
          { name: "haptics", selector: { boolean: {} } },
        ],
      },
      {
        type: "expandable",
        name: "",
        flatten: true,
        title: t("sec_icon"),
        icon: "mdi:gesture-tap",
        schema: [
          { name: "icon_entity", selector: { entity: { filter: { domain: ICON_ENTITY_DOMAINS } } } },
          select("icon_tap_action", "ita", ["more-info", "toggle", "none"]),
        ],
      },
    ],
    computeLabel: (schema: { name: string }) => t(schema.name),
    computeHelper: (schema: { name: string }) => (HELPERS[schema.name] ? t(HELPERS[schema.name]) : undefined),
  };
}

/** Remove options that do not apply to the picked entity, so the YAML stays clean. */
export function cleanConfig(
  hass: HomeAssistant | undefined,
  config: Record<string, any>
): Record<string, any> {
  const out = { ...config };
  for (const key of Object.keys(out)) {
    if (out[key] === "" || out[key] === undefined || out[key] === null) delete out[key];
  }
  const available = availableParts(hass, out.entity);
  if (available.length < 2 || out.mode === "datetime") delete out.mode;
  // Time options mean nothing when no time is shown.
  const stateObj = out.entity ? hass?.states[out.entity] : undefined;
  if (stateObj && !shownParts(stateObj, out.mode).includes("time")) {
    for (const key of TIME_OPTIONS) delete out[key];
  }
  // Keep the YAML short: leave out options that are at their default.
  for (const [key, value] of Object.entries(DEFAULTS)) {
    if (out[key] === value) delete out[key];
  }
  return out;
}

/** Defaults of the card options, as the card applies them. */
export const DEFAULTS: Record<string, unknown> = {
  mode: "auto",
  hour_format: "auto",
  minute_step: 1,
  show_seconds: false,
  display_mode: "expandable",
  apply_mode: "auto",
  secondary_info: "none",
  haptics: true,
};

const TIME_OPTIONS = ["hour_format", "minute_step", "show_seconds"];
