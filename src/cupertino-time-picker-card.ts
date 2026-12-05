import { LitElement, css, html, nothing, type PropertyValues } from "lit";
import { property, state } from "lit/decorators.js";
import "./wheel-column";
import "./editor";
import type { CupertinoTimePickerCardConfig, HomeAssistant, TimeValue, WheelItem } from "./types";
import {
  SUPPORTED_DOMAINS,
  dayPeriodLabels,
  domainOf,
  formatTime,
  localize,
  parseTime,
  resolveColor,
  sameTime,
  snapToStep,
  timeToServiceString,
  use12Hour,
} from "./utils";

const VERSION = "1.0.0";
const CARD_TAG = "cupertino-time-picker-card";

/** Delay before an auto-applied value is sent, so several wheels can be turned first. */
const AUTO_APPLY_DELAY = 900;
/** How long a sent value overrides the entity state while HA confirms it. */
const PENDING_TIMEOUT = 5000;

const pad2 = (n: number) => String(n).padStart(2, "0");

export class CupertinoTimePickerCard extends LitElement {
  @property({ attribute: false }) hass?: HomeAssistant;
  @state() private _config?: CupertinoTimePickerCardConfig;
  @state() private _expanded = false;
  /** Value chosen in the wheels that has not been confirmed by HA yet. */
  @state() private _draft: TimeValue | null = null;

  private _applyTimer?: number;
  private _pendingTimer?: number;
  private _sent: TimeValue | null = null;

  static getConfigElement() {
    return document.createElement(`${CARD_TAG}-editor`);
  }

  static getStubConfig(hass: HomeAssistant) {
    const entity = Object.keys(hass.states).find(
      (id) =>
        (domainOf(id) === "input_datetime" && hass.states[id].attributes.has_time) || domainOf(id) === "time"
    );
    return { entity: entity ?? "" };
  }

  setConfig(config: CupertinoTimePickerCardConfig): void {
    if (!config) throw new Error("Invalid configuration");
    if (config.entity && !SUPPORTED_DOMAINS.includes(domainOf(config.entity))) {
      throw new Error("Only input_datetime and time entities are supported");
    }
    this._config = {
      hour_format: "auto",
      minute_step: 1,
      show_seconds: false,
      display_mode: "expandable",
      apply_mode: "auto",
      secondary_info: "none",
      haptics: true,
      ...config,
    };
    this._expanded = this._config.display_mode === "inline";
  }

  getCardSize(): number {
    return this._expanded ? 5 : 1;
  }

  getGridOptions() {
    return { columns: 6, min_columns: 4, rows: "auto" };
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    window.clearTimeout(this._applyTimer);
    window.clearTimeout(this._pendingTimer);
  }

  protected updated(changed: PropertyValues): void {
    if (changed.has("hass")) this.toggleAttribute("dark", !!this.hass?.themes?.darkMode);
  }

  protected willUpdate(changed: PropertyValues): void {
    // Drop the local draft once HA reports the value we sent.
    if (changed.has("hass") && this._sent) {
      const current = parseTime(this._stateObj);
      if (sameTime(current, this._sent, true)) {
        this._sent = null;
        this._draft = null;
        window.clearTimeout(this._pendingTimer);
      }
    }
  }

  private get _stateObj() {
    return this._config?.entity ? this.hass?.states[this._config.entity] : undefined;
  }

  private get _twelveHour(): boolean {
    return use12Hour(this._config?.hour_format, this.hass);
  }

  private get _minuteStep(): number {
    const step = Number(this._config?.minute_step) || 1;
    return Math.min(30, Math.max(1, Math.round(step)));
  }

  /** The value shown in the wheels: the draft, otherwise the entity state. */
  private get _value(): TimeValue | null {
    if (this._draft) return this._draft;
    const t = parseTime(this._stateObj);
    if (!t) return null;
    return {
      h: t.h,
      m: snapToStep(t.m, this._minuteStep, 60),
      s: this._config?.show_seconds ? t.s : 0,
    };
  }

  private _error(): string | null {
    if (!this._config?.entity) return localize(this.hass, "no_entity");
    const stateObj = this._stateObj;
    if (!stateObj) return `${localize(this.hass, "not_found")}: ${this._config.entity}`;
    if (domainOf(stateObj.entity_id) === "input_datetime" && stateObj.attributes.has_time === false) {
      return localize(this.hass, "no_time");
    }
    return null;
  }

  private get _unavailable(): boolean {
    const s = this._stateObj?.state;
    return !s || s === "unavailable" || s === "unknown";
  }

  // ---------------------------------------------------------------- actions

  private _toggle(): void {
    if (this._config?.display_mode === "inline" || this._unavailable) return;
    if (this._expanded && this._config?.apply_mode === "confirm") {
      this._cancel();
      return;
    }
    this._expanded = !this._expanded;
    this._haptic("light");
  }

  private _moreInfo(): void {
    this.dispatchEvent(
      new CustomEvent("hass-more-info", {
        detail: { entityId: this._config?.entity },
        bubbles: true,
        composed: true,
      })
    );
  }

  private _haptic(type: "selection" | "light" | "success"): void {
    if (this._config?.haptics === false) return;
    this.dispatchEvent(new CustomEvent("haptic", { detail: type, bubbles: true, composed: true }));
  }

  private _onWheelChange(part: "h" | "m" | "s" | "period", value: number | string): void {
    const base = this._value;
    if (!base) return;
    const next = { ...base };
    if (part === "period") {
      const isPm = base.h >= 12;
      if (value === "pm" && !isPm) next.h = base.h + 12;
      if (value === "am" && isPm) next.h = base.h - 12;
    } else if (part === "h" && this._twelveHour) {
      const isPm = base.h >= 12;
      const h12 = Number(value) % 12;
      next.h = isPm ? h12 + 12 : h12;
    } else {
      next[part as "h" | "m" | "s"] = Number(value);
    }
    this._draft = next;

    if (this._config?.apply_mode !== "confirm") {
      window.clearTimeout(this._applyTimer);
      this._applyTimer = window.setTimeout(() => this._apply(), AUTO_APPLY_DELAY);
    }
  }

  private async _apply(): Promise<void> {
    window.clearTimeout(this._applyTimer);
    const value = this._draft;
    const stateObj = this._stateObj;
    if (!value || !stateObj || !this.hass) return;

    if (sameTime(parseTime(stateObj), value, true)) {
      this._draft = null;
      return;
    }

    const time = timeToServiceString(value);
    const domain = domainOf(stateObj.entity_id);
    this._sent = value;
    window.clearTimeout(this._pendingTimer);
    this._pendingTimer = window.setTimeout(() => {
      this._sent = null;
      this._draft = null;
    }, PENDING_TIMEOUT);

    try {
      if (domain === "time") {
        await this.hass.callService("time", "set_value", { entity_id: stateObj.entity_id, time });
      } else {
        await this.hass.callService("input_datetime", "set_datetime", { entity_id: stateObj.entity_id, time });
      }
      this._haptic("success");
    } catch (err) {
      this._sent = null;
      this._draft = null;
      this.dispatchEvent(
        new CustomEvent("hass-notification", {
          detail: { message: String((err as Error)?.message ?? err) },
          bubbles: true,
          composed: true,
        })
      );
    }
  }

  private _confirm(): void {
    this._apply();
    if (this._config?.display_mode !== "inline") this._expanded = false;
  }

  private _cancel(): void {
    this._draft = null;
    if (this._config?.display_mode !== "inline") this._expanded = false;
  }

  // ---------------------------------------------------------------- render

  private _wheels(value: TimeValue) {
    const twelve = this._twelveHour;
    const step = this._minuteStep;

    const hours: WheelItem[] = twelve
      ? Array.from({ length: 12 }, (_, i) => ({ value: i === 0 ? 12 : i, label: String(i === 0 ? 12 : i) }))
      : Array.from({ length: 24 }, (_, i) => ({ value: i, label: pad2(i) }));
    const minutes: WheelItem[] = Array.from({ length: Math.ceil(60 / step) }, (_, i) => ({
      value: i * step,
      label: pad2(i * step),
    }));
    const seconds: WheelItem[] = Array.from({ length: 60 }, (_, i) => ({ value: i, label: pad2(i) }));
    const [am, pm] = dayPeriodLabels(this.hass);
    const hourValue = twelve ? (value.h % 12 === 0 ? 12 : value.h % 12) : value.h;

    return html`
      <div class="wheels" @wheel-tick=${() => this._haptic("selection")}>
        <div class="band"></div>
        <ctp-wheel-column
          align="end"
          .label=${localize(this.hass, "hour")}
          loop
          .items=${hours}
          .value=${hourValue}
          @wheel-change=${(e: CustomEvent) => this._onWheelChange("h", e.detail.value)}
        ></ctp-wheel-column>
        <ctp-wheel-column
          align=${this._config?.show_seconds || twelve ? "center" : "start"}
          .label=${localize(this.hass, "minute")}
          .loop=${minutes.length > 5}
          .items=${minutes}
          .value=${value.m}
          @wheel-change=${(e: CustomEvent) => this._onWheelChange("m", e.detail.value)}
        ></ctp-wheel-column>
        ${this._config?.show_seconds
          ? html`<ctp-wheel-column
              align=${twelve ? "center" : "start"}
              .label=${localize(this.hass, "second")}
              loop
              .items=${seconds}
              .value=${value.s}
              @wheel-change=${(e: CustomEvent) => this._onWheelChange("s", e.detail.value)}
            ></ctp-wheel-column>`
          : nothing}
        ${twelve
          ? html`<ctp-wheel-column
              align="start"
              .label=${localize(this.hass, "period")}
              .items=${[
                { value: "am", label: am },
                { value: "pm", label: pm },
              ]}
              .value=${value.h >= 12 ? "pm" : "am"}
              @wheel-change=${(e: CustomEvent) => this._onWheelChange("period", e.detail.value)}
            ></ctp-wheel-column>`
          : nothing}
      </div>
    `;
  }

  private _secondary() {
    const info = this._config?.secondary_info;
    const stateObj = this._stateObj;
    if (!stateObj || !info || info === "none") return nothing;
    const datetime = info === "last-updated" ? stateObj.last_updated : stateObj.last_changed;
    return html`<span class="secondary">
      <ha-relative-time .hass=${this.hass} .datetime=${datetime} capitalize></ha-relative-time>
    </span>`;
  }

  protected render() {
    if (!this._config || !this.hass) return nothing;

    const error = this._error();
    const stateObj = this._stateObj;
    const name = this._config.name ?? stateObj?.attributes.friendly_name ?? this._config.entity ?? "";
    const color = resolveColor(this._config.icon_color);
    const value = this._value;
    const unavailable = this._unavailable;
    const inline = this._config.display_mode === "inline";
    const expanded = this._expanded && !!value && !error;
    const confirm = this._config.apply_mode === "confirm";

    const pillText = value
      ? formatTime(value, this._twelveHour, !!this._config.show_seconds, this.hass)
      : "– –:– –";

    return html`
      <ha-card class=${expanded ? "expanded" : ""} style="--ctp-color:${color}">
        <div class="container">
          <div class="row">
            <div
              class="shape ${unavailable || error ? "disabled" : ""}"
              role="button"
              tabindex="0"
              aria-label=${name}
              @click=${this._moreInfo}
              @keydown=${(e: KeyboardEvent) => (e.key === "Enter" || e.key === " ") && this._moreInfo()}
            >
              <ha-state-icon
                .hass=${this.hass}
                .stateObj=${stateObj}
                .icon=${this._config.icon || (stateObj ? undefined : "mdi:clock-outline")}
              ></ha-state-icon>
            </div>
            <div class="info">
              <span class="primary">${name}</span>
              ${error
                ? html`<span class="secondary error">${error}</span>`
                : unavailable
                  ? html`<span class="secondary">${localize(this.hass, "unavailable")}</span>`
                  : this._secondary()}
            </div>
            ${error
              ? nothing
              : html`<button
                  class="pill ${expanded ? "active" : ""} ${this._draft ? "draft" : ""}"
                  ?disabled=${unavailable}
                  ?inert=${inline}
                  aria-expanded=${expanded ? "true" : "false"}
                  @click=${this._toggle}
                >
                  ${pillText}
                </button>`}
          </div>
          <div class="collapse ${expanded ? "open" : ""}">
            <div class="collapse-inner">
              ${expanded && value
                ? html`
                    ${this._wheels(value)}
                    ${confirm
                      ? html`<div class="actions">
                          <button class="text-button" @click=${this._cancel}>
                            ${localize(this.hass, "cancel")}
                          </button>
                          <button class="text-button strong" ?disabled=${!this._draft} @click=${this._confirm}>
                            ${localize(this.hass, "done")}
                          </button>
                        </div>`
                      : nothing}
                  `
                : nothing}
            </div>
          </div>
        </div>
      </ha-card>
    `;
  }

  static styles = css`
    :host {
      --spacing: var(--mush-spacing, 10px);
      --icon-size: var(--mush-icon-size, 36px);
      --icon-border-radius: var(--mush-icon-border-radius, 50%);
      --primary-font-size: var(--mush-card-primary-font-size, 14px);
      --primary-font-weight: var(--mush-card-primary-font-weight, bold);
      --primary-line-height: var(--mush-card-primary-line-height, 20px);
      --secondary-font-size: var(--mush-card-secondary-font-size, 12px);
      --secondary-font-weight: var(--mush-card-secondary-font-weight, bolder);
      --secondary-line-height: var(--mush-card-secondary-line-height, 16px);
      --cupertino-font: -apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", "Helvetica Neue",
        var(--ha-font-family-body, Roboto), sans-serif;
      /* iOS "tertiarySystemFill" */
      --ctp-fill: rgba(118, 118, 128, 0.12);
      --ctp-band: rgba(118, 118, 128, 0.12);
      display: block;
      height: 100%;
    }
    :host([dark]) {
      --ctp-fill: rgba(118, 118, 128, 0.24);
      --ctp-band: rgba(118, 118, 128, 0.24);
    }
    ha-card {
      height: 100%;
      box-sizing: border-box;
      overflow: hidden;
      transition: box-shadow 180ms ease-in-out, border-color 180ms ease-in-out;
    }
    .container {
      display: flex;
      flex-direction: column;
      padding: var(--spacing);
      box-sizing: border-box;
    }
    .row {
      display: flex;
      align-items: center;
      gap: var(--spacing);
      min-height: var(--icon-size);
    }

    /* Mushroom shape icon */
    .shape {
      position: relative;
      flex: none;
      width: var(--icon-size);
      height: var(--icon-size);
      border-radius: var(--icon-border-radius);
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      color: var(--ctp-color);
      background-color: color-mix(in srgb, var(--ctp-color) 20%, transparent);
      transition: background-color 280ms ease-in-out, color 280ms ease-in-out, transform 120ms ease;
      outline: none;
      --mdc-icon-size: var(--mush-icon-symbol-size, 0.667em);
      font-size: var(--icon-size);
    }
    .shape:active {
      transform: scale(0.94);
    }
    .shape:focus-visible {
      box-shadow: 0 0 0 2px var(--ctp-color);
    }
    .shape.disabled {
      color: var(--disabled-text-color, var(--disabled-color));
      background-color: color-mix(in srgb, var(--disabled-text-color, #9e9e9e) 20%, transparent);
    }
    .shape ha-state-icon {
      display: flex;
      line-height: 0;
    }

    .info {
      flex: 1 1 auto;
      min-width: 0;
      display: flex;
      flex-direction: column;
    }
    .primary,
    .secondary {
      overflow: hidden;
      white-space: nowrap;
      text-overflow: ellipsis;
    }
    .primary {
      font-size: var(--primary-font-size);
      font-weight: var(--primary-font-weight);
      line-height: var(--primary-line-height);
      color: var(--primary-text-color);
    }
    .secondary {
      font-size: var(--secondary-font-size);
      font-weight: var(--secondary-font-weight);
      line-height: var(--secondary-line-height);
      color: var(--secondary-text-color);
    }
    .secondary.error {
      color: var(--error-color, #db4437);
      white-space: normal;
    }

    /* iOS compact time "pill" */
    .pill {
      flex: none;
      appearance: none;
      border: none;
      margin: 0;
      padding: 6px 11px;
      border-radius: 8px;
      background: var(--ctp-fill);
      color: var(--primary-text-color);
      font-family: var(--cupertino-font);
      font-size: 17px;
      line-height: 22px;
      font-weight: 400;
      letter-spacing: -0.01em;
      font-variant-numeric: tabular-nums;
      cursor: pointer;
      transition: color 180ms ease, background-color 180ms ease, transform 120ms ease;
      -webkit-tap-highlight-color: transparent;
    }
    .pill:active:not([disabled]) {
      transform: scale(0.96);
    }
    .pill:focus-visible {
      outline: 2px solid var(--ctp-color);
      outline-offset: 1px;
    }
    .pill.active,
    .pill.draft {
      color: var(--ctp-color);
    }
    .pill[disabled] {
      color: var(--disabled-text-color, #9e9e9e);
      cursor: default;
    }
    .pill[inert] {
      cursor: default;
    }

    /* Expand / collapse */
    .collapse {
      display: grid;
      grid-template-rows: 0fr;
      transition: grid-template-rows 320ms cubic-bezier(0.32, 0.72, 0, 1);
    }
    .collapse.open {
      grid-template-rows: 1fr;
    }
    .collapse-inner {
      min-height: 0;
      overflow: hidden;
    }
    .collapse.open .collapse-inner {
      animation: fade-in 260ms ease 60ms both;
    }
    @keyframes fade-in {
      from {
        opacity: 0;
        transform: translateY(-6px);
      }
      to {
        opacity: 1;
        transform: none;
      }
    }

    /* Wheels */
    .wheels {
      position: relative;
      display: flex;
      justify-content: center;
      max-width: 320px;
      margin: var(--spacing) auto 0;
      font-family: var(--cupertino-font);
    }
    .band {
      position: absolute;
      left: 0;
      right: 0;
      top: 50%;
      height: 34px;
      transform: translateY(-50%);
      border-radius: 8px;
      background: var(--ctp-band);
      pointer-events: none;
    }
    ctp-wheel-column {
      max-width: 96px;
    }

    .actions {
      display: flex;
      justify-content: space-between;
      max-width: 320px;
      margin: 4px auto 0;
    }
    .text-button {
      appearance: none;
      border: none;
      background: none;
      padding: 8px 6px;
      font-family: var(--cupertino-font);
      font-size: 17px;
      color: var(--ctp-color);
      cursor: pointer;
      border-radius: 8px;
    }
    .text-button.strong {
      font-weight: 600;
    }
    .text-button[disabled] {
      opacity: 0.35;
      cursor: default;
    }
    .text-button:focus-visible {
      outline: 2px solid var(--ctp-color);
    }
  `;
}

if (!customElements.get(CARD_TAG)) {
  customElements.define(CARD_TAG, CupertinoTimePickerCard);
}

const w = window as any;
w.customCards = w.customCards || [];
if (!w.customCards.some((c: { type: string }) => c.type === CARD_TAG)) {
  w.customCards.push({
    type: CARD_TAG,
    name: "Cupertino Time Picker Card",
    description: "iOS-style wheel time picker for input_datetime and time entities, in Mushroom style.",
    preview: true,
    documentationURL: "https://github.com/Michirieger/cupertino-time-picker-card",
  });
}

console.info(
  `%c CUPERTINO-TIME-PICKER-CARD %c ${VERSION} `,
  "color:#fff;background:#007aff;font-weight:600;border-radius:4px 0 0 4px;padding:2px 4px",
  "color:#007aff;background:rgba(0,122,255,.12);border-radius:0 4px 4px 0;padding:2px 4px"
);
