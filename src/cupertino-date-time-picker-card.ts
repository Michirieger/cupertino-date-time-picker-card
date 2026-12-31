import { LitElement, css, html, nothing, type PropertyValues } from "lit";
import { property, state } from "lit/decorators.js";
import "./wheel-column";
import type { CtpWheelColumn } from "./wheel-column";
import { EDITOR_TAG } from "./editor";
import type {
  CupertinoDateTimePickerCardConfig,
  DateTimeValue,
  DateValue,
  HassEntity,
  HomeAssistant,
  Part,
  TimeValue,
  WheelItem,
} from "./types";
import {
  SUPPORTED_DOMAINS,
  dateOrder,
  dayPeriodLabels,
  daysInMonth,
  domainOf,
  formatDate,
  formatRelative,
  formatTime,
  isActive,
  isUnavailable,
  localize,
  monthNames,
  parseValue,
  resolveColor,
  samePart,
  serviceCall,
  shownParts,
  snapToStep,
  use12Hour,
} from "./utils";

declare const __VERSION__: string;
const CARD_TAG = "cupertino-date-time-picker-card";
/** The tag used before 2.0.0; still registered so existing dashboards keep working. */
const LEGACY_TAG = "cupertino-time-picker-card";
const CARD_NAME = "Cupertino Date & Time Picker";

/** Delay before an auto-applied value is sent, so several wheels can be turned first. */
const AUTO_APPLY_DELAY = 900;
/** How long a sent value overrides the entity state while HA confirms it. */
const PENDING_TIMEOUT = 5000;
/** Years shown around today (and around the current value) on the year wheel. */
const YEAR_SPAN = 10;
/** Below this card width, the wheels use short month names and tighter spacing. */
const NARROW_WIDTH = 330;

const pad2 = (n: number) => String(n).padStart(2, "0");

function pickerEntity(hass: HomeAssistant, entityId: string): boolean {
  const stateObj = hass.states[entityId];
  return !!stateObj && SUPPORTED_DOMAINS.includes(domainOf(entityId)) && shownParts(stateObj, "auto").length > 0;
}

export class CupertinoDateTimePickerCard extends LitElement {
  @property({ attribute: false }) hass?: HomeAssistant;
  @state() private _config?: CupertinoDateTimePickerCardConfig;
  /** The part whose wheels are open, if any. */
  @state() private _open: Part | null = null;
  /** What the user picked and HA has not confirmed yet; a part they did not pick is null. */
  @state() private _draft: DateTimeValue | null = null;
  /** The card is too narrow for full month names and wide wheel padding. */
  @state() private _narrow = false;

  /** The entity's value under the draft. Another one means it changed elsewhere. */
  private _base: DateTimeValue | null = null;
  /** Drafts sent to HA whose new state may still arrive, oldest first. */
  private _sent: DateTimeValue[] = [];
  private _applyTimer?: number;
  private _pendingTimer?: number;
  /** Years on the year wheel. The range only grows, so a picked year hides no other. */
  private _years: [number, number] | null = null;
  private _memo = new Map<string, WheelItem[]>();
  private _resizeObserver?: ResizeObserver;

  // ---------------------------------------------------------------- HA card API

  static getConfigElement() {
    return document.createElement(EDITOR_TAG);
  }

  static getStubConfig(hass: HomeAssistant, entities: string[] = [], entitiesFallback: string[] = []) {
    const candidates = [...entities, ...entitiesFallback, ...Object.keys(hass.states)];
    return { entity: candidates.find((id) => pickerEntity(hass, id)) ?? "" };
  }

  setConfig(config: CupertinoDateTimePickerCardConfig): void {
    if (!config) throw new Error("Invalid configuration");
    if (config.entity && !SUPPORTED_DOMAINS.includes(domainOf(config.entity))) {
      throw new Error(`Unsupported entity: ${config.entity}. Use one of: ${SUPPORTED_DOMAINS.join(", ")}`);
    }
    this._config = {
      mode: "auto",
      hour_format: "auto",
      minute_step: 1,
      show_seconds: false,
      display_mode: "expandable",
      apply_mode: "auto",
      secondary_info: "none",
      haptics: true,
      ...config,
    };
    this._open = null;
    this._years = null;
    this._clearDraft();
    for (const wheel of this._wheels) wheel.cancel();
  }

  getCardSize(): number {
    return this._open ? 5 : 1;
  }

  getGridOptions() {
    // Date wheels (day, month, year) need the full width of a section to show
    // whole month names; the time wheels fit into half of it.
    const withDate = this._parts.includes("date") || !this._stateObj;
    return { columns: withDate ? 12 : 6, min_columns: 6, rows: "auto" };
  }

  connectedCallback(): void {
    super.connectedCallback();
    if (typeof ResizeObserver !== "undefined") {
      this._resizeObserver ??= new ResizeObserver((entries) => {
        const width = entries[0]?.contentRect.width ?? 0;
        if (width > 0) this._narrow = width < NARROW_WIDTH;
      });
      this._resizeObserver.observe(this);
    }
    document.addEventListener("visibilitychange", this._onVisibilityChange);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this._resizeObserver?.disconnect();
    document.removeEventListener("visibilitychange", this._onVisibilityChange);
    // Home Assistant takes the view out at once, also when a wheel still moves.
    this._commitWheels();
    this._flush();
  }

  /** The user leaves the page: do not keep a pick back until they return. */
  private _onVisibilityChange = (): void => {
    if (!document.hidden) return;
    this._commitWheels();
    this._flush();
  };

  // ---------------------------------------------------------------- derived state

  private get _stateObj(): HassEntity | undefined {
    return this._config?.entity ? this.hass?.states[this._config.entity] : undefined;
  }

  private get _iconStateObj(): HassEntity | undefined {
    const id = this._config?.icon_entity;
    return id ? this.hass?.states[id] : this._stateObj;
  }

  private get _parts(): Part[] {
    const stateObj = this._stateObj;
    return stateObj ? shownParts(stateObj, this._config?.mode) : [];
  }

  private get _inline(): boolean {
    return this._config?.display_mode === "inline";
  }

  private get _twelveHour(): boolean {
    return use12Hour(this._config?.hour_format, this.hass);
  }

  private get _minuteStep(): number {
    const step = Number(this._config?.minute_step) || 1;
    return Math.min(30, Math.max(1, Math.round(step)));
  }

  /** The value shown: the draft where there is one, otherwise the entity state. */
  private get _value(): DateTimeValue | null {
    const base = parseValue(this._stateObj, this.hass);
    if (!base) return null;
    const time = base.time
      ? {
          h: base.time.h,
          m: snapToStep(base.time.m, this._minuteStep, 60),
          s: this._config?.show_seconds ? base.time.s : 0,
        }
      : null;
    return {
      date: this._draft?.date ?? base.date,
      time: this._draft?.time ?? time,
    };
  }

  private _error(): string | null {
    if (!this._config?.entity) return localize(this.hass, "no_entity");
    if (!this._stateObj) return `${localize(this.hass, "not_found")}: ${this._config.entity}`;
    if (!this._parts.length) return localize(this.hass, "nothing_to_edit");
    return null;
  }

  protected willUpdate(changed: PropertyValues): void {
    if (changed.has("hass")) this._syncDraft();
    // Inline mode always has one set of wheels open.
    const parts = this._parts;
    if (this._inline && parts.length && (!this._open || !parts.includes(this._open))) {
      this._open = parts[0];
    }
    if (this._open && !parts.includes(this._open)) this._open = null;
  }

  protected updated(changed: PropertyValues): void {
    if (changed.has("hass")) this.toggleAttribute("dark", !!this.hass?.themes?.darkMode);
    if (changed.has("_narrow")) this.toggleAttribute("narrow", this._narrow);
  }

  // ---------------------------------------------------------------- draft

  /** The parts the user picked. */
  private _picked(draft = this._draft): Part[] {
    return (["date", "time"] as const).filter((part) => !!draft?.[part]);
  }

  /** The draft was sent and waits for HA to confirm it. */
  private get _waiting(): boolean {
    return !!this._draft && this._sent[this._sent.length - 1] === this._draft;
  }

  /** Back to the entity's value, with no timer left. */
  private _clearDraft(): void {
    this._draft = null;
    this._base = null;
    this._sent = [];
    window.clearTimeout(this._applyTimer);
    window.clearTimeout(this._pendingTimer);
    this._applyTimer = this._pendingTimer = undefined;
  }

  /**
   * Compare the draft with the new state of the entity. The state of a value the card
   * sent itself confirms it. Any other new state comes from elsewhere and is shown
   * instead of the draft.
   */
  private _syncDraft(): void {
    if (!this._draft) return;
    const now = parseValue(this._stateObj, this.hass);
    const waiting = this._waiting;
    let draft: DateTimeValue = this._draft;
    for (const part of this._picked()) {
      if (samePart(part, now, this._base)) continue;
      if (this._sent.some((sent) => samePart(part, now, sent))) this._base = { ...this._base!, [part]: now![part] };
      else draft = { ...draft, [part]: null };
    }
    const replaced = draft !== this._draft;
    const confirmed = waiting && this._picked().every((part) => samePart(part, now, draft));
    if (confirmed || (replaced && (waiting || !this._picked(draft).length))) this._clearDraft();
    else if (replaced) this._draft = draft;
  }

  private get _wheels(): CtpWheelColumn[] {
    return Array.from(this.renderRoot?.querySelectorAll<CtpWheelColumn>("ctp-wheel-column") ?? []);
  }

  /** Pick what the wheels show, also when one is still moving. */
  private _commitWheels(): void {
    for (const wheel of this._wheels) wheel.commit();
  }

  /** Auto mode: save once no wheel has moved for a moment. */
  private _scheduleApply(): void {
    window.clearTimeout(this._applyTimer);
    this._applyTimer = window.setTimeout(() => {
      if (this._wheels.some((wheel) => wheel.moving)) this._scheduleApply();
      else this._apply();
    }, AUTO_APPLY_DELAY);
  }

  /** Auto mode: save a pick now that still waits for the timer. */
  private _flush(): void {
    if (this._applyTimer !== undefined) this._apply();
  }

  // ---------------------------------------------------------------- actions

  private _fire(type: string, detail: unknown): void {
    this.dispatchEvent(new CustomEvent(type, { detail, bubbles: true, composed: true }));
  }

  private _haptic(type: "selection" | "light" | "success"): void {
    if (this._config?.haptics !== false) this._fire("haptic", type);
  }

  private _togglePart(part: Part): void {
    if (isUnavailable(this._stateObj)) return;
    const cancel = !this._inline && this._open === part && this._config?.apply_mode === "confirm";
    // The open wheels go away now. Keep what they show, also from one still moving.
    if (!cancel && this._open !== null) this._commitWheels();
    if (this._inline) {
      this._open = part;
    } else if (this._open === part) {
      if (cancel) this._cancel();
      else this._open = null;
    } else {
      this._open = part;
    }
    this._haptic("light");
  }

  private async _iconAction(): Promise<void> {
    const config = this._config;
    if (!config || !this.hass) return;
    const target = config.icon_entity || config.entity;
    let action = config.icon_tap_action ?? (config.icon_entity ? "toggle" : "more-info");
    // The picked entity itself can not be toggled.
    if (action === "toggle" && !config.icon_entity) action = "more-info";
    if (action === "none" || !target) return;

    if (action === "more-info") {
      this._fire("hass-more-info", { entityId: target });
      return;
    }

    const domain = domainOf(target);
    const [service_domain, service] = ["button", "input_button"].includes(domain)
      ? [domain, "press"]
      : ["scene", "script"].includes(domain)
        ? [domain, "turn_on"]
        : ["homeassistant", "toggle"];
    this._haptic("light");
    try {
      await this.hass.callService(service_domain, service, { entity_id: target });
    } catch (err) {
      this._fire("hass-notification", { message: String((err as Error)?.message ?? err) });
    }
  }

  private _onWheelTick(): void {
    this._haptic("selection");
    this.requestUpdate(); // "Done" is on as soon as a wheel shows something new
  }

  private _onWheelChange(part: Part, key: string, raw: number | string): void {
    const shown = this._value;
    const now = parseValue(this._stateObj, this.hass);
    if (!shown || !now) return;
    const next: DateTimeValue = { date: this._draft?.date ?? null, time: this._draft?.time ?? null };

    if (part === "time" && shown.time) {
      const t = (next.time = { ...shown.time });
      const isPm = t.h >= 12;
      if (key === "period") {
        if (raw === "pm" && !isPm) t.h += 12;
        if (raw === "am" && isPm) t.h -= 12;
      } else if (key === "h" && this._twelveHour) {
        t.h = (Number(raw) % 12) + (isPm ? 12 : 0);
      } else {
        t[key as keyof TimeValue] = Number(raw);
      }
    } else if (part === "date" && shown.date) {
      const d = (next.date = { ...shown.date });
      d[key as keyof DateValue] = Number(raw);
      d.d = Math.min(d.d, daysInMonth(d.y, d.mo));
    }

    // A part that was drafted before keeps the value it was drafted on.
    this._base = {
      date: this._draft?.date ? this._base!.date : now.date,
      time: this._draft?.time ? this._base!.time : now.time,
    };
    this._draft = next;
    if (this._config?.apply_mode !== "confirm") this._scheduleApply();
  }

  private async _apply(): Promise<void> {
    window.clearTimeout(this._applyTimer);
    this._applyTimer = undefined;
    const draft = this._draft;
    if (!draft || this._waiting) return;

    const stateObj = this._stateObj;
    const now = parseValue(stateObj, this.hass);
    const parts = this._picked();
    // Nothing to send, or nowhere to send it.
    if (!now || !stateObj || !this.hass || parts.every((part) => samePart(part, now, draft))) {
      this._clearDraft();
      return;
    }

    // The part that was not picked goes back as the entity holds it.
    const call = serviceCall(stateObj, { date: draft.date ?? now.date, time: draft.time ?? now.time }, parts);
    this._sent = [...this._sent, draft];
    window.clearTimeout(this._pendingTimer);
    this._pendingTimer = window.setTimeout(() => {
      // HA did not confirm. Show what the entity holds, unless there is a newer pick.
      if (this._waiting) this._clearDraft();
      else this._sent = [];
    }, PENDING_TIMEOUT);

    try {
      await this.hass.callService(call.domain, call.service, call.data);
      this._haptic("success");
    } catch (err) {
      if (this._draft === draft) this._clearDraft();
      else this._sent = this._sent.filter((sent) => sent !== draft);
      this._fire("hass-notification", { message: String((err as Error)?.message ?? err) });
    }
  }

  private _confirm(): void {
    this._commitWheels();
    this._apply();
    if (!this._inline) this._open = null;
  }

  private _cancel(): void {
    this._clearDraft();
    for (const wheel of this._wheels) wheel.cancel();
    if (!this._inline) this._open = null;
  }

  // ---------------------------------------------------------------- wheels

  /** Keep wheel item lists stable between renders, so the wheels do not rebuild. */
  private _items(key: string, build: () => WheelItem[]): WheelItem[] {
    let items = this._memo.get(key);
    if (!items) {
      items = build();
      this._memo.set(key, items);
    }
    return items;
  }

  private _wheel(part: Part, key: string, items: WheelItem[], value: number | string, opts: {
    loop?: boolean;
    align?: string;
    label: string;
    wide?: boolean;
  }) {
    return html`<ctp-wheel-column
      class=${opts.wide ? "wide" : ""}
      align=${opts.align ?? "center"}
      .label=${opts.label}
      .loop=${!!opts.loop && items.length > 5}
      .items=${items}
      .value=${value}
      @wheel-change=${(e: CustomEvent) => this._onWheelChange(part, key, e.detail.value)}
    ></ctp-wheel-column>`;
  }

  private _timeWheels(t: TimeValue) {
    const twelve = this._twelveHour;
    const step = this._minuteStep;
    const seconds = !!this._config?.show_seconds;
    const l = (k: "hour" | "minute" | "second" | "period") => localize(this.hass, k);

    const hours = twelve
      ? this._items("h12", () => Array.from({ length: 12 }, (_, i) => ({ value: i || 12, label: String(i || 12) })))
      : this._items("h24", () => Array.from({ length: 24 }, (_, i) => ({ value: i, label: pad2(i) })));
    const minutes = this._items(`m${step}`, () =>
      Array.from({ length: Math.ceil(60 / step) }, (_, i) => ({ value: i * step, label: pad2(i * step) }))
    );
    const [am, pm] = dayPeriodLabels(this.hass);

    return html`
      ${this._wheel("time", "h", hours, twelve ? t.h % 12 || 12 : t.h, { loop: true, align: "end", label: l("hour") })}
      ${this._wheel("time", "m", minutes, t.m, {
        loop: true,
        align: seconds || twelve ? "center" : "start",
        label: l("minute"),
      })}
      ${seconds
        ? this._wheel(
            "time",
            "s",
            this._items("s", () => Array.from({ length: 60 }, (_, i) => ({ value: i, label: pad2(i) }))),
            t.s,
            { loop: true, align: twelve ? "center" : "start", label: l("second") }
          )
        : nothing}
      ${twelve
        ? this._wheel(
            "time",
            "period",
            this._items(`period-${am}-${pm}`, () => [
              { value: "am", label: am },
              { value: "pm", label: pm },
            ]),
            t.h >= 12 ? "pm" : "am",
            { align: "start", label: l("period") }
          )
        : nothing}
    `;
  }

  private _dateWheels(d: DateValue) {
    const lang = this.hass?.locale?.language ?? this.hass?.language ?? "";
    const thisYear = new Date().getFullYear();
    const [first, last] = this._years ?? [thisYear - YEAR_SPAN, thisYear + YEAR_SPAN];
    const [fromYear, toYear] = (this._years = [Math.min(first, d.y), Math.max(last, d.y)]);
    const dim = daysInMonth(d.y, d.mo);
    const monthStyle = this._narrow ? "short" : "long";

    const wheels = {
      day: () =>
        this._wheel(
          "date",
          "d",
          this._items(`d${dim}`, () => Array.from({ length: dim }, (_, i) => ({ value: i + 1, label: String(i + 1) }))),
          d.d,
          { loop: true, label: localize(this.hass, "day") }
        ),
      month: () =>
        this._wheel(
          "date",
          "mo",
          this._items(`mo-${lang}-${monthStyle}`, () =>
            monthNames(this.hass, monthStyle).map((label, i) => ({ value: i + 1, label }))
          ),
          d.mo,
          { loop: true, label: localize(this.hass, "month"), wide: true }
        ),
      year: () =>
        this._wheel(
          "date",
          "y",
          this._items(`y${fromYear}-${toYear}`, () =>
            Array.from({ length: toYear - fromYear + 1 }, (_, i) => ({ value: fromYear + i, label: String(fromYear + i) }))
          ),
          d.y,
          { label: localize(this.hass, "year") }
        ),
    };
    return dateOrder(this.hass).map((part) => wheels[part]());
  }

  // ---------------------------------------------------------------- render

  private _secondary() {
    const info = this._config?.secondary_info;
    const stateObj = this._stateObj;
    if (!stateObj || !info || info === "none") return nothing;
    const iso = info === "last-updated" ? stateObj.last_updated : stateObj.last_changed;
    return html`<span class="secondary">${formatRelative(iso, this.hass)}</span>`;
  }

  private _pill(part: Part, value: DateTimeValue | null) {
    const v = part === "date" ? value?.date : value?.time;
    const text = v
      ? part === "date"
        ? formatDate(v as DateValue, this.hass)
        : formatTime(v as TimeValue, this._twelveHour, !!this._config?.show_seconds, this.hass)
      : "– –";
    const open = this._open === part;
    const draft = !!this._draft?.[part];
    return html`<button
      class="pill ${open ? "active" : ""} ${draft ? "draft" : ""}"
      ?disabled=${isUnavailable(this._stateObj)}
      aria-expanded=${open ? "true" : "false"}
      aria-label="${localize(this.hass, part)}: ${text}"
      @click=${() => this._togglePart(part)}
    >
      ${text}
    </button>`;
  }

  protected render() {
    if (!this._config || !this.hass) return nothing;

    const config = this._config;
    const error = this._error();
    const stateObj = this._stateObj;
    const iconStateObj = this._iconStateObj;
    const name = config.name ?? stateObj?.attributes.friendly_name ?? config.entity ?? "";
    const value = this._value;
    const unavailable = isUnavailable(stateObj);
    const parts = this._parts;
    const open = !error && value && this._open ? this._open : null;
    const confirm = config.apply_mode === "confirm";

    const iconAction = config.icon_tap_action ?? (config.icon_entity ? "toggle" : "more-info");
    const iconActive = config.icon_entity ? isActive(iconStateObj) : !unavailable && !error;
    const iconName = config.icon_entity
      ? (iconStateObj?.attributes.friendly_name ?? config.icon_entity)
      : name;
    const iconLabel =
      iconAction === "toggle" && config.icon_entity
        ? localize(this.hass, "toggle_aria", { name: iconName })
        : localize(this.hass, "more_info_aria", { name: iconName });

    return html`
      <ha-card style="--ctp-color:${resolveColor(config.icon_color)}">
        <div class="container">
          <div class="row">
            <button
              class="shape ${iconActive ? "" : "inactive"}"
              aria-label=${iconLabel}
              aria-pressed=${iconAction === "toggle" && config.icon_entity ? String(iconActive) : nothing}
              ?disabled=${iconAction === "none"}
              @click=${this._iconAction}
            >
              <ha-state-icon
                .hass=${this.hass}
                .stateObj=${iconStateObj}
                .icon=${config.icon || (iconStateObj ? undefined : "mdi:calendar-clock")}
              ></ha-state-icon>
            </button>
            <div class="info">
              <span class="primary">${name}</span>
              ${error
                ? html`<span class="secondary error">${error}</span>`
                : unavailable
                  ? html`<span class="secondary">${localize(this.hass, "unavailable")}</span>`
                  : this._secondary()}
            </div>
            ${error ? nothing : html`<div class="pills">${parts.map((p) => this._pill(p, value))}</div>`}
          </div>
          <div class="collapse ${open ? "open" : ""}">
            <div class="collapse-inner">
              ${open && value
                ? html`
                    <div
                      class="wheels ${open}"
                      role="group"
                      aria-label=${localize(this.hass, open)}
                      @wheel-tick=${this._onWheelTick}
                      @wheel-rest=${() => this.requestUpdate()}
                    >
                      <div class="band"></div>
                      ${open === "date" && value.date ? this._dateWheels(value.date) : nothing}
                      ${open === "time" && value.time ? this._timeWheels(value.time) : nothing}
                    </div>
                    ${confirm
                      ? html`<div class="actions">
                          <button class="text-button" @click=${this._cancel}>${localize(this.hass, "cancel")}</button>
                          <button class="text-button strong" ?disabled=${!this._draft && !this._wheels.some((wheel) => wheel.turned)} @click=${this._confirm}>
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
      --ctp-inactive: var(--disabled-text-color, #9e9e9e);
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
    }
    .container {
      display: flex;
      flex-direction: column;
      padding: var(--spacing);
      box-sizing: border-box;
    }
    .row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: var(--spacing);
      min-height: var(--icon-size);
    }
    button {
      font: inherit;
      -webkit-tap-highlight-color: transparent;
    }

    /* Mushroom shape icon */
    .shape {
      appearance: none;
      border: none;
      padding: 0;
      margin: 0;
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
      --mdc-icon-size: var(--mush-icon-symbol-size, 0.667em);
      font-size: var(--icon-size);
    }
    .shape:active:not([disabled]) {
      transform: scale(0.94);
    }
    .shape:focus-visible {
      outline: 2px solid var(--ctp-color);
      outline-offset: 2px;
    }
    .shape[disabled] {
      cursor: default;
    }
    .shape.inactive {
      color: var(--ctp-inactive);
      background-color: color-mix(in srgb, var(--ctp-inactive) 20%, transparent);
    }
    .shape ha-state-icon {
      display: flex;
      line-height: 0;
    }

    .info {
      flex: 1 1 80px;
      min-width: 80px;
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

    /* iOS compact date/time "pills" */
    .pills {
      display: flex;
      gap: 6px;
      margin-left: auto;
    }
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
      white-space: nowrap;
      cursor: pointer;
      transition: color 180ms ease, background-color 180ms ease, transform 120ms ease;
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
    @media (prefers-reduced-motion: reduce) {
      .collapse,
      .collapse.open .collapse-inner {
        transition: none;
        animation: none;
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
    .wheels.date {
      max-width: 360px;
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
    /* Day and year take the width of their numbers, the month gets the rest. */
    .wheels.date ctp-wheel-column {
      flex: 0 0 auto;
    }
    .wheels.date ctp-wheel-column.wide {
      flex: 1 1 0;
      min-width: 0;
      max-width: 170px;
    }
    :host([narrow]) .wheels {
      --ctp-wheel-auto-font-size: 19px;
      --ctp-wheel-item-padding: 0 6px;
    }
    :host([narrow]) .pill {
      padding: 6px 9px;
      font-size: 16px;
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
  customElements.define(CARD_TAG, CupertinoDateTimePickerCard);
}
if (!customElements.get(LEGACY_TAG)) {
  customElements.define(LEGACY_TAG, class extends CupertinoDateTimePickerCard {});
}

const w = window as any;
w.customCards = w.customCards || [];
if (!w.customCards.some((c: { type: string }) => c.type === CARD_TAG)) {
  w.customCards.push({
    type: CARD_TAG,
    name: CARD_NAME,
    description: "iOS-style wheel picker for dates and times (input_datetime, date, time, datetime), in Mushroom style.",
    preview: true,
    documentationURL: "https://github.com/Michirieger/cupertino-date-time-picker-card",
    getEntitySuggestion: (hass: HomeAssistant, entityId: string) =>
      pickerEntity(hass, entityId) ? { config: { type: `custom:${CARD_TAG}`, entity: entityId } } : null,
  });
}

console.info(
  `%c CUPERTINO-DATE-TIME-PICKER-CARD %c ${__VERSION__} `,
  "color:#fff;background:#007aff;font-weight:600;border-radius:4px 0 0 4px;padding:2px 4px",
  "color:#007aff;background:rgba(0,122,255,.12);border-radius:0 4px 4px 0;padding:2px 4px"
);
