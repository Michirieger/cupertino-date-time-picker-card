import { LitElement, css, html, type PropertyValues } from "lit";
import { property } from "lit/decorators.js";
import type { WheelItem } from "./types";

/** How many copies of the item list are rendered for a looping wheel. */
const LOOP_REPEATS = 9;
/** Rotation per item distance from the center, in degrees (cylinder effect). */
const DEG_PER_ITEM = 21;

/**
 * A single iOS-style picker wheel.
 *
 * Uses native scrolling with scroll snapping (so touch momentum, mouse wheel and
 * trackpads all feel native) and adds a 3D cylinder transform on top.
 *
 * Fires `wheel-change` ({ value }) once scrolling has settled on a new item and
 * `wheel-tick` every time a new item passes the selection band.
 */
export class CtpWheelColumn extends LitElement {
  @property({ attribute: false }) items: WheelItem[] = [];
  @property({ attribute: false }) value: number | string = 0;
  @property({ type: Boolean }) loop = false;
  @property({ type: Number, attribute: "item-height" }) itemHeight = 34;
  @property({ type: Number, attribute: "visible-count" }) visibleCount = 5;
  @property({ reflect: true }) align: "start" | "center" | "end" = "center";
  @property() label = "";

  private _settleTimer?: number;
  private _raf?: number;
  private _touching = false;
  /** The user is moving this wheel (touch, mouse wheel, drag, keyboard or a tap on an item). */
  private _interacting = false;
  /** Index of the item a tap or key press is scrolling to. */
  private _target?: number;
  private _lastCenter = -1;
  /** Corrections after a scroll the card started, so a stubborn snap can not loop. */
  private _corrections = 0;
  private _itemEls: HTMLElement[] = [];

  private get _repeats(): number {
    return this.loop ? LOOP_REPEATS : 1;
  }

  private get _viewport(): HTMLElement | null {
    return this.renderRoot.querySelector(".viewport");
  }

  private get _padding(): number {
    return ((this.visibleCount - 1) / 2) * this.itemHeight;
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    window.clearTimeout(this._settleTimer);
    if (this._raf) cancelAnimationFrame(this._raf);
  }

  protected updated(changed: PropertyValues): void {
    if (changed.has("items") || changed.has("loop")) {
      this._itemEls = Array.from(this.renderRoot.querySelectorAll<HTMLElement>(".item"));
    }
    if ((changed.has("value") || changed.has("items") || changed.has("loop")) && !this._interacting) {
      this._corrections = 0;
      this._scrollToValue(false);
    }
  }

  /** Scroll so that the current `value` sits in the selection band. */
  private _scrollToValue(smooth: boolean): void {
    const vp = this._viewport;
    const n = this.items.length;
    if (!vp || !n) return;
    const idx = this.items.findIndex((i) => i.value === this.value);
    if (idx < 0) return;
    const target = (Math.floor(this._repeats / 2) * n + idx) * this.itemHeight;
    if (Math.abs(vp.scrollTop - target) < 1) {
      this._paint();
      return;
    }
    this._clearTransforms();
    vp.scrollTo({ top: target, behavior: smooth ? "smooth" : "instant" });
    this._lastCenter = Math.round(target / this.itemHeight);
    this._paint();
  }

  /**
   * Scroll snapping uses the transformed position of an item. Clear the cylinder
   * transforms before a jump, so the browser can not snap next to the target.
   */
  private _clearTransforms(): void {
    for (const el of this._itemEls) el.style.transform = "";
  }

  private _onScroll = (): void => {
    if (!this._raf) {
      this._raf = requestAnimationFrame(() => {
        this._raf = undefined;
        this._paint();
      });
    }
    this._scheduleSettle();
  };

  private _onScrollEnd = (): void => {
    window.clearTimeout(this._settleTimer);
    this._settle();
  };

  /** Mouse wheel, trackpad or a drag on the wheel: real input from the user. */
  private _onUserInput = (): void => {
    this._interacting = true;
    this._target = undefined;
    this._scheduleSettle();
  };

  /** Settle soon, also when the input did not scroll (a click, or a wheel at its end). */
  private _scheduleSettle(): void {
    window.clearTimeout(this._settleTimer);
    this._settleTimer = window.setTimeout(() => this._settle(), 150);
  }

  private _onTouchStart = (): void => {
    this._touching = true;
    this._interacting = true;
    this._target = undefined;
  };

  private _onTouchEnd = (): void => {
    this._touching = false;
    this._scheduleSettle();
  };

  /** Apply the cylinder transform to the items around the center. */
  private _paint(): void {
    const vp = this._viewport;
    if (!vp) return;
    const h = this.itemHeight;
    const center = vp.scrollTop / h;
    const centerIdx = Math.round(center);
    const range = Math.ceil(this.visibleCount / 2) + 1;

    if (centerIdx !== this._lastCenter && this._lastCenter !== -1 && this._interacting) {
      this.dispatchEvent(new CustomEvent("wheel-tick", { bubbles: true, composed: true }));
    }
    this._lastCenter = centerIdx;

    const from = Math.max(0, centerIdx - range - 2);
    const to = Math.min(this._itemEls.length - 1, centerIdx + range + 2);
    for (let i = from; i <= to; i++) {
      const el = this._itemEls[i];
      const offset = i - center;
      const abs = Math.abs(offset);
      if (abs > range) {
        el.style.visibility = "hidden";
        continue;
      }
      const angle = Math.max(-90, Math.min(90, offset * DEG_PER_ITEM));
      // Pull items towards the center the further they turn away, like a real drum.
      const shift = (Math.sin((angle * Math.PI) / 180) * (180 / Math.PI / DEG_PER_ITEM) - offset) * h;
      el.style.visibility = "visible";
      el.style.transform = `translateY(${shift}px) rotateX(${-angle}deg)`;
      el.style.opacity = String(Math.max(0, 1 - abs * 0.3));
      el.classList.toggle("selected", i === centerIdx);
    }
  }

  private _settle(): void {
    if (this._touching) return;
    const vp = this._viewport;
    const n = this.items.length;
    if (!vp || !n) return;

    // Only the user picks values. A scroll the card started (because the entity
    // changed elsewhere) goes back to `value` instead of adopting where it landed.
    if (!this._interacting) {
      const idx = this.items.findIndex((i) => i.value === this.value);
      const target = (Math.floor(this._repeats / 2) * n + idx) * this.itemHeight;
      if (idx < 0 || Math.abs(vp.scrollTop - target) < 1) this._corrections = 0;
      else if (this._corrections++ < 3) this._scrollToValue(false);
      return;
    }
    const h = this.itemHeight;
    // A tap or key press picks exactly its item, also when a busy browser has not
    // scrolled there yet.
    if (this._target !== undefined && Math.abs(vp.scrollTop - this._target * h) > 1) {
      this._clearTransforms();
      vp.scrollTo({ top: this._target * h, behavior: "instant" });
      this._paint();
    }
    const idx = this._target ?? Math.round(vp.scrollTop / h);
    this._target = undefined;

    // Make sure we really rest on an item (snapping can be interrupted).
    if (Math.abs(vp.scrollTop - idx * h) > 1) {
      vp.scrollTo({ top: idx * h, behavior: "smooth" });
      return;
    }

    const item = this.items[((idx % n) + n) % n];
    // Jump back to the middle copy so a looping wheel never runs out of items.
    if (this.loop) {
      const middle = Math.floor(this._repeats / 2) * n + (idx % n);
      if (middle !== idx) {
        vp.scrollTo({ top: middle * h, behavior: "instant" });
        this._lastCenter = middle;
        this._paint();
      }
    }
    this._interacting = false;
    if (item.value !== this.value) {
      this.value = item.value;
      this.dispatchEvent(new CustomEvent("wheel-change", { detail: { value: item.value }, bubbles: true, composed: true }));
    }
  }

  private _onItemClick(index: number): void {
    this._goTo(index);
  }

  /** Scroll to an item the user asked for with a tap or a key. */
  private _goTo(index: number): void {
    const vp = this._viewport;
    if (!vp) return;
    this._interacting = true;
    this._target = Math.max(0, Math.min(this._itemEls.length - 1, index));
    // Settle also when nothing scrolls (a tap on the item that is already centered).
    this._scheduleSettle();
    vp.scrollTo({ top: this._target * this.itemHeight, behavior: "smooth" });
  }

  private _onKeyDown(ev: KeyboardEvent): void {
    const vp = this._viewport;
    if (!vp) return;
    const delta = ({ ArrowUp: -1, ArrowDown: 1, PageUp: -3, PageDown: 3 } as Record<string, number>)[ev.key];
    if (delta === undefined) return;
    ev.preventDefault();
    this._goTo((this._target ?? Math.round(vp.scrollTop / this.itemHeight)) + delta);
  }

  protected render() {
    const rendered: WheelItem[] = [];
    for (let r = 0; r < this._repeats; r++) rendered.push(...this.items);
    const pad = this._padding;
    const currentIndex = this.items.findIndex((i) => i.value === this.value);
    const current = this.items[currentIndex];

    return html`
      <div
        class="viewport"
        style="height:${this.itemHeight * this.visibleCount}px;--item-height:${this.itemHeight}px"
        tabindex="0"
        role="spinbutton"
        aria-label=${this.label}
        aria-valuenow=${currentIndex + 1}
        aria-valuemin="1"
        aria-valuemax=${this.items.length}
        aria-valuetext=${current?.label ?? ""}
        @scroll=${this._onScroll}
        @scrollend=${this._onScrollEnd}
        @touchstart=${this._onTouchStart}
        @touchend=${this._onTouchEnd}
        @touchcancel=${this._onTouchEnd}
        @wheel=${this._onUserInput}
        @pointerdown=${this._onUserInput}
        @keydown=${this._onKeyDown}
      >
        <div style="height:${pad}px"></div>
        ${rendered.map(
          (item, i) => html`<div class="item" @click=${() => this._onItemClick(i)}>${item.label}</div>`
        )}
        <div style="height:${pad}px"></div>
      </div>
    `;
  }

  static styles = css`
    :host {
      display: block;
      position: relative;
      flex: 1 1 0;
      min-width: 0;
    }
    .viewport {
      position: relative;
      overflow-y: scroll;
      overflow-x: hidden;
      scroll-snap-type: y mandatory;
      overscroll-behavior: contain;
      scrollbar-width: none;
      perspective: 900px;
      outline: none;
      -webkit-overflow-scrolling: touch;
      -webkit-mask-image: linear-gradient(to bottom, transparent 0%, #000 34%, #000 66%, transparent 100%);
      mask-image: linear-gradient(to bottom, transparent 0%, #000 34%, #000 66%, transparent 100%);
      touch-action: pan-y;
      cursor: grab;
    }
    .viewport::-webkit-scrollbar {
      display: none;
    }
    .viewport:focus-visible {
      -webkit-mask-image: none;
      mask-image: none;
    }
    .item {
      height: var(--item-height);
      line-height: var(--item-height);
      scroll-snap-align: center;
      padding: var(--ctp-wheel-item-padding, 0 14px);
      text-align: center;
      font-size: var(--ctp-wheel-font-size, var(--ctp-wheel-auto-font-size, 21px));
      font-weight: 400;
      font-variant-numeric: tabular-nums;
      letter-spacing: 0.01em;
      color: var(--ctp-wheel-text-color, var(--primary-text-color));
      white-space: nowrap;
      overflow: hidden;
      text-overflow: clip;
      backface-visibility: hidden;
      transform-origin: center center;
      user-select: none;
      -webkit-user-select: none;
      will-change: transform, opacity;
    }
    :host([align="end"]) .item {
      text-align: right;
    }
    :host([align="start"]) .item {
      text-align: left;
    }
  `;
}

if (!customElements.get("ctp-wheel-column")) {
  customElements.define("ctp-wheel-column", CtpWheelColumn);
}
