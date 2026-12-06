import { LitElement, html, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { DEFAULTS, buildForm, cleanConfig } from "./config-form";
import type { CupertinoDateTimePickerCardConfig, HomeAssistant } from "./types";

export const EDITOR_TAG = "cupertino-date-time-picker-card-editor";

/**
 * Make sure Home Assistant's form element is loaded. The frontend loads it lazily;
 * opening the editor of a built-in card through the documented card helpers loads it.
 */
async function ensureHaForm(): Promise<void> {
  if (customElements.get("ha-form")) return;
  const helpers = await (window as any).loadCardHelpers?.();
  const card = helpers?.createCardElement?.({ type: "entities", entities: [] });
  await card?.constructor?.getConfigElement?.();
}

/**
 * Visual editor. It renders the same form as `getConfigForm()` would, but builds it
 * for the picked entity, so only the modes and options that entity supports appear.
 */
export class CupertinoDateTimePickerCardEditor extends LitElement {
  @property({ attribute: false }) hass?: HomeAssistant;
  @state() private _config?: CupertinoDateTimePickerCardConfig;
  @state() private _ready = !!customElements.get("ha-form");

  setConfig(config: CupertinoDateTimePickerCardConfig): void {
    this._config = config;
  }

  connectedCallback(): void {
    super.connectedCallback();
    if (!this._ready) {
      ensureHaForm()
        .then(() => customElements.whenDefined("ha-form"))
        .then(() => (this._ready = true));
    }
  }

  private _valueChanged(ev: CustomEvent): void {
    ev.stopPropagation();
    const config = cleanConfig(this.hass, { ...this._config, ...ev.detail.value });
    this._config = config as CupertinoDateTimePickerCardConfig;
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config }, bubbles: true, composed: true }));
  }

  protected render() {
    if (!this.hass || !this._config || !this._ready) return nothing;
    const form = buildForm(this.hass, this._config);
    const data = { ...DEFAULTS, ...this._config };
    return html`
      <ha-form
        .hass=${this.hass}
        .data=${data}
        .schema=${form.schema}
        .computeLabel=${form.computeLabel}
        .computeHelper=${form.computeHelper}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `;
  }
}

if (!customElements.get(EDITOR_TAG)) {
  customElements.define(EDITOR_TAG, CupertinoDateTimePickerCardEditor);
}
