import { LitElement, html, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import type { CupertinoTimePickerCardConfig, HomeAssistant } from "./types";
import type { TranslationKey } from "./translations";
import { localize } from "./utils";

/** Visual editor, built on Home Assistant's own `ha-form`. */
export class CupertinoTimePickerCardEditor extends LitElement {
  @property({ attribute: false }) hass?: HomeAssistant;
  @state() private _config?: CupertinoTimePickerCardConfig;

  setConfig(config: CupertinoTimePickerCardConfig): void {
    this._config = config;
  }

  private _schema() {
    const l = (key: string) => localize(this.hass, key as TranslationKey);
    return [
      { name: "entity", required: true, selector: { entity: { domain: ["input_datetime", "time"] } } },
      {
        type: "grid",
        name: "",
        schema: [
          { name: "name", selector: { text: {} } },
          { name: "icon", selector: { icon: {} }, context: { icon_entity: "entity" } },
        ],
      },
      { name: "icon_color", selector: { ui_color: { default_color: "blue" } } },
      {
        type: "grid",
        name: "",
        schema: [
          {
            name: "hour_format",
            selector: {
              select: {
                mode: "dropdown",
                options: ["auto", "24", "12"].map((v) => ({ value: v, label: l(`hf_${v}`) })),
              },
            },
          },
          { name: "minute_step", selector: { number: { min: 1, max: 30, step: 1, mode: "box" } } },
        ],
      },
      {
        type: "grid",
        name: "",
        schema: [
          {
            name: "display_mode",
            selector: {
              select: {
                mode: "dropdown",
                options: ["expandable", "inline"].map((v) => ({ value: v, label: l(`dm_${v}`) })),
              },
            },
          },
          {
            name: "apply_mode",
            selector: {
              select: {
                mode: "dropdown",
                options: ["auto", "confirm"].map((v) => ({ value: v, label: l(`am_${v}`) })),
              },
            },
          },
        ],
      },
      {
        name: "secondary_info",
        selector: {
          select: {
            mode: "dropdown",
            options: ["none", "last-changed", "last-updated"].map((v) => ({ value: v, label: l(`si_${v}`) })),
          },
        },
      },
      {
        type: "grid",
        name: "",
        schema: [
          { name: "show_seconds", selector: { boolean: {} } },
          { name: "haptics", selector: { boolean: {} } },
        ],
      },
    ];
  }

  private _computeLabel = (schema: { name: string }) => localize(this.hass, schema.name as TranslationKey);

  private _valueChanged(ev: CustomEvent): void {
    const config = { ...ev.detail.value };
    // Keep the YAML tidy: drop empty optional fields.
    for (const key of Object.keys(config)) {
      if (config[key] === "" || config[key] === undefined) delete config[key];
    }
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config }, bubbles: true, composed: true }));
  }

  protected render() {
    if (!this.hass || !this._config) return nothing;
    const data = {
      hour_format: "auto",
      minute_step: 1,
      display_mode: "expandable",
      apply_mode: "auto",
      secondary_info: "none",
      show_seconds: false,
      haptics: true,
      ...this._config,
    };
    return html`
      <ha-form
        .hass=${this.hass}
        .data=${data}
        .schema=${this._schema()}
        .computeLabel=${this._computeLabel}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `;
  }
}

if (!customElements.get("cupertino-time-picker-card-editor")) {
  customElements.define("cupertino-time-picker-card-editor", CupertinoTimePickerCardEditor);
}
