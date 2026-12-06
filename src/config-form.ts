import type { TranslationKey } from "./translations";
import { ICON_ENTITY_DOMAINS, SUPPORTED_DOMAINS, localize } from "./utils";

/** Fields whose label Home Assistant already translates itself. */
const HA_LABELS = new Set(["entity", "name", "icon"]);

const HELPERS: Record<string, TranslationKey> = {
  mode: "help_mode",
  icon_entity: "help_icon_entity",
  icon_tap_action: "help_icon_tap_action",
};

/** Our own label for a field, in the user's language (taken from the page). */
const t = (key: string) => localize(undefined, key as TranslationKey);

const select = (name: string, prefix: string, values: string[]) => ({
  name,
  selector: {
    select: {
      mode: "dropdown",
      options: values.map((value) => ({ value, label: t(`${prefix}_${value}`) })),
    },
  },
});

/**
 * The visual editor, rendered by Home Assistant from this schema
 * (see the "Card editor and picker" page of the developer documentation).
 */
export function getConfigForm() {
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
        schema: [
          select("mode", "mode", ["auto", "date", "time", "datetime"]),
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
            schema: [
              select("apply_mode", "am", ["auto", "confirm"]),
              { name: "show_seconds", selector: { boolean: {} } },
            ],
          },
        ],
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
    computeLabel: (schema: { name: string }) => (HA_LABELS.has(schema.name) ? undefined : t(schema.name)),
    computeHelper: (schema: { name: string }) => (HELPERS[schema.name] ? t(HELPERS[schema.name]) : undefined),
  };
}
