import { LitElement, css, html, type PropertyValues } from "lit";
import { property } from "lit/decorators.js";
import type { WheelItem } from "./types";

/** How many copies of the item list are rendered for a looping wheel. */
const LOOP_REPEATS = 9;
/** Rotation per item distance from the center, in degrees (cylinder effect). */
const DEG_PER_ITEM = 21;
/** The mouse has to move this far before a press becomes a drag, in pixels. */
const DRAG_THRESHOLD = 4;
/** How long a thrown wheel keeps the speed of the mouse, in milliseconds. */
const THROW_TIME = 200;

/**
 * A single iOS-style picker wheel.
 *
 * Uses native scrolling with scroll snapping (so touch momentum, mouse wheel and
 * trackpads all feel native) and adds a 3D cylinder transform on top.
 *
 * Fires `wheel-change` ({ value }) once scrolling has settled on a new item and
 * `wheel-tick` every time a new item passes the selection band. `wheel-rest` tells
 * that the user no longer moves the wheel, whether an item was picked or not.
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
  /** Frame between the settle timer and settling, so a late scroll event comes first. */
  private _settleRaf?: number;
  private _raf?: number;
  /** A finger is on this wheel. */
  private _touching = false;
  /** The mouse button is down on this wheel; browsers only scroll by dragging for touch. */
  private _drag?: { y: number; top: number; moved: boolean; track: Array<{ y: number; t: number }> };
  /** The click that follows a drag is not a tap on an item. */
  private _dragged = false;
  /** The user is moving this wheel (touch, mouse wheel, drag, keyboard or a tap on an item). */
  private _interacting = false;
  /** Value and scroll position when the interaction began. */
  private _startValue?: number | string;
  private _startTop = 0;
  /** Last scroll position while shown. The browser forgets it once the wheel is hidden. */
  private _top = 0;
  /** An input that has not scrolled yet got a second chance to. */
  private _waited = false;
  /** Index of the item a tap or key press is scrolling to. */
  private _target?: number;
  private _lastCenter = -1;
  /** Attempts to come to rest on an item, so a stubborn snap can not loop. */
  private _corrections = 0;
  private _itemEls: HTMLElement[] = [];
  /** Scroll position from before a changed list was rendered. */
  private _oldTop = 0;
  private _resizeObserver?: ResizeObserver;

  private get _repeats(): number {
    return this.loop ? LOOP_REPEATS : 1;
  }

  private get _viewport(): HTMLElement | null {
    return this.renderRoot?.querySelector(".viewport") ?? null;
  }

  private get _padding(): number {
    return ((this.visibleCount - 1) / 2) * this.itemHeight;
  }

  /** The user is moving this wheel, and its item is not picked yet. */
  get moving(): boolean {
    return this._interacting;
  }

  /** The user is moving this wheel, and it shows another item than before. */
  get turned(): boolean {
    return this._interacting && Math.abs(this._top - this._startTop) >= this.itemHeight / 2;
  }

  /**
   * Pick the item in the band now, without waiting for the wheel to stop. Works for a
   * wheel that was just hidden or taken out of the page too, unless it is still held.
   */
  commit(): void {
    const vp = this._viewport;
    if (!this._interacting || !vp) return;
    const hidden = !vp.offsetHeight;
    if (hidden && (this._touching || this._drag)) this._endInteraction();
    else this._pick(this._target ?? Math.round((hidden ? this._top : vp.scrollTop) / this.itemHeight));
  }

  /** Stop the wheel and go back to `value`, without picking anything. */
  cancel(): void {
    this._endInteraction();
    this._scrollToValue();
  }

  connectedCallback(): void {
    super.connectedCallback();
    // An element loses its scroll position when it leaves the page or is hidden.
    // Home Assistant does both, e.g. with cached views and visibility conditions.
    if (this.hasUpdated) this._scrollToValue();
    if (typeof ResizeObserver !== "undefined") {
      this._resizeObserver ??= new ResizeObserver(() => {
        if (!this.offsetHeight) this.commit();
        else if (!this._interacting) this._scrollToValue();
      });
      this._resizeObserver.observe(this);
    }
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this._resizeObserver?.disconnect();
    if (this._raf) cancelAnimationFrame(this._raf);
    this._raf = undefined;
    this._touching = false;
    this._endInteraction();
  }

  protected willUpdate(changed: PropertyValues): void {
    if (this._interacting && (changed.has("items") || changed.has("loop"))) {
      this._oldTop = this._viewport?.scrollTop ?? 0;
    }
  }

  protected updated(changed: PropertyValues): void {
    const itemsChanged = changed.has("items") || changed.has("loop");
    if (itemsChanged) {
      this._itemEls = Array.from(this.renderRoot.querySelectorAll<HTMLElement>(".item"));
    }
    if (this._interacting) {
      if (itemsChanged) this._keepCentered(changed);
    } else if (itemsChanged || changed.has("value")) {
      this._corrections = 0;
      this._scrollToValue();
    }
  }

  /** Where `value` sits in the middle copy of the list, or -1. */
  private get _valueIndex(): number {
    const idx = this.items.findIndex((i) => i.value === this.value);
    return idx < 0 ? -1 : Math.floor(this._repeats / 2) * this.items.length + idx;
  }

  /** Scroll so that the current `value` sits in the selection band. */
  private _scrollToValue(): void {
    const idx = this._valueIndex;
    if (idx >= 0) this._jumpTo(idx * this.itemHeight);
  }

  /** Move without animation. Not an input of the user. */
  private _jumpTo(top: number): void {
    const vp = this._viewport;
    if (!vp) return;
    if (Math.abs(vp.scrollTop - top) >= 1) {
      vp.scrollTo({ top, behavior: "instant" });
      this._lastCenter = Math.round(top / this.itemHeight);
      // Look again shortly: a browser may ignore a jump right after a touch.
      if (!this._interacting && this.isConnected) this._scheduleSettle();
    }
    this._top = top;
    this._paint();
  }

  /**
   * The list changed while the user is moving the wheel (another month has fewer
   * days): keep the item in the band where it is, so the wheel does not jump.
   */
  private _keepCentered(changed: PropertyValues): void {
    const vp = this._viewport;
    const old = (changed.get("items") as WheelItem[] | undefined) ?? this.items;
    if (!vp || !old.length || !this.items.length) return;
    const h = this.itemHeight;
    const move = (idx: number) => {
      const value = old[idx % old.length].value;
      let at = this.items.findIndex((i) => i.value === value);
      if (at < 0) at = Math.min(idx % old.length, this.items.length - 1);
      return Math.floor(this._repeats / 2) * this.items.length + at;
    };
    const idx = Math.max(0, Math.round(this._oldTop / h));
    const offset = (move(idx) - idx) * h;
    if (this._target !== undefined) this._target = move(this._target);
    this._startTop += offset;
    if (this._drag) this._drag.top += offset;
    this._jumpTo(this._oldTop + offset);
  }

  private _onScroll = (): void => {
    const vp = this._viewport;
    if (vp?.offsetHeight) this._top = vp.scrollTop;
    if (!this._raf) {
      this._raf = requestAnimationFrame(() => {
        this._raf = undefined;
        this._paint();
      });
    }
    this._scheduleSettle();
  };

  private _onScrollEnd = (): void => {
    const vp = this._viewport;
    if (vp && this._interacting) {
      // The end of an earlier scroll (a jump back to the middle copy, or an animation
      // that a key press replaced). The settle timer waits for the current one.
      const { scrollTop } = vp;
      const other =
        this._target === undefined
          ? Math.abs(scrollTop - this._startTop) < 1
          : Math.abs(scrollTop - this._target * this.itemHeight) > 1;
      if (other) return;
    }
    this._settle();
  };

  /** Mouse wheel, trackpad or a press on the wheel: real input from the user. */
  private _onUserInput = (): void => {
    this._beginInteraction();
    if (!this._drag) this._snap(true);
    this._target = undefined;
    this._waited = false;
    this._scheduleSettle();
  };

  private _onPointerDown = (ev: PointerEvent): void => {
    this._onUserInput();
    this._dragged = false;
    const vp = this._viewport;
    if (ev.pointerType !== "mouse" || ev.button !== 0 || !vp) return;
    this._endDrag();
    this._drag = { y: ev.clientY, top: vp.scrollTop, moved: false, track: [{ y: ev.clientY, t: ev.timeStamp }] };
    // On the window, so the drag goes on when the mouse leaves the wheel.
    window.addEventListener("pointermove", this._onDragMove);
    window.addEventListener("pointerup", this._onDragEnd);
    window.addEventListener("pointercancel", this._onDragEnd);
  };

  private _onDragMove = (ev: PointerEvent): void => {
    const drag = this._drag;
    const vp = this._viewport;
    if (!drag || !vp || ev.pointerType !== "mouse") return;
    // The button was released where the page could not see it.
    if (!(ev.buttons & 1)) return this._onDragEnd(ev);
    if (!drag.moved) {
      if (Math.abs(ev.clientY - drag.y) < DRAG_THRESHOLD) return;
      drag.moved = this._dragged = true;
      this._snap(false);
      vp.classList.add("dragging");
    }
    drag.track = [...drag.track.filter((p) => ev.timeStamp - p.t < 100), { y: ev.clientY, t: ev.timeStamp }];
    vp.scrollTop = drag.top - (ev.clientY - drag.y);
  };

  private _onDragEnd = (ev: PointerEvent): void => {
    const drag = this._drag;
    const vp = this._viewport;
    if (!drag || ev.pointerType !== "mouse") return;
    this._endDrag();
    if (!drag.moved || !vp) {
      this._scheduleSettle();
      return;
    }
    const first = drag.track.find((p) => ev.timeStamp - p.t < 100);
    const speed = first ? (first.y - ev.clientY) / Math.max(16, ev.timeStamp - first.t) : 0;
    this._goTo(Math.round((vp.scrollTop + speed * THROW_TIME) / this.itemHeight));
  };

  private _endDrag(): void {
    this._drag = undefined;
    this._viewport?.classList.remove("dragging");
    window.removeEventListener("pointermove", this._onDragMove);
    window.removeEventListener("pointerup", this._onDragEnd);
    window.removeEventListener("pointercancel", this._onDragEnd);
  }

  /** Snapping would hold the wheel on whole items during a drag. */
  private _snap(on: boolean): void {
    if (this._viewport) this._viewport.style.scrollSnapType = on ? "" : "none";
  }

  private _onItemClick(index: number): void {
    if (this._dragged) this._dragged = false;
    else this._goTo(index);
  }

  private _onTouchStart = (): void => {
    this._touching = true;
    this._beginInteraction();
    this._target = undefined;
    this._waited = false;
  };

  private _onTouchEnd = (ev: TouchEvent): void => {
    const vp = this._viewport;
    this._touching = Array.from(ev.touches).some((t) => !!vp?.contains(t.target as Node));
    this._scheduleSettle();
  };

  private _beginInteraction(): void {
    if (this._interacting) return;
    this._interacting = true;
    this._corrections = 0;
    this._startValue = this.value;
    this._startTop = this._top = this._viewport?.scrollTop ?? 0;
  }

  /** Back to idle: no timer and no trace of the interaction is left. */
  private _endInteraction(): void {
    this._clearSettle();
    this._endDrag();
    this._snap(true);
    const moved = this._interacting;
    this._interacting = false;
    this._dragged = false;
    this._target = undefined;
    this._waited = false;
    this._corrections = 0;
    if (moved) this.dispatchEvent(new CustomEvent("wheel-rest", { bubbles: true, composed: true }));
  }

  private _clearSettle(): void {
    window.clearTimeout(this._settleTimer);
    if (this._settleRaf) cancelAnimationFrame(this._settleRaf);
    this._settleTimer = this._settleRaf = undefined;
  }

  /** Settle soon, also when the input did not scroll (a click, or a wheel at its end). */
  private _scheduleSettle(): void {
    this._clearSettle();
    this._settleTimer = window.setTimeout(() => {
      // No frames are drawn in a background tab.
      if (document.hidden) this._settle();
      else this._settleRaf = requestAnimationFrame(() => this._settle());
    }, 150);
  }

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
      // The browser snaps to where an item is drawn. Only turn the label, so the item
      // itself stays in place and the wheel can not land on a neighbour.
      const label = el.firstElementChild as HTMLElement;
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
      label.style.transform = `translateY(${shift}px) rotateX(${-angle}deg)`;
      label.style.opacity = String(Math.max(0, 1 - abs * 0.3));
      el.classList.toggle("selected", i === centerIdx);
    }
  }

  private _settle(): void {
    this._clearSettle();
    if (this._touching || this._drag) return;
    const vp = this._viewport;
    if (!vp || !this.items.length) return;
    // Hidden: there is no scroll position to read, commit() knows the last one.
    if (!vp.offsetHeight) {
      this.commit();
      return;
    }

    const h = this.itemHeight;
    // Only the user picks values. A scroll the card started (because the entity
    // changed elsewhere) goes back to `value` instead of adopting where it landed.
    if (!this._interacting) {
      const idx = this._valueIndex;
      if (idx < 0 || Math.abs(vp.scrollTop - idx * h) < 1) this._corrections = 0;
      else if (this._corrections++ < 3) this._scrollToValue();
      return;
    }

    // Nothing has moved. On a busy device the scroll may still be on its way, and the
    // timer ran out only because the page was blocked: wait once more.
    if (this._target === undefined && !this._waited && Math.abs(vp.scrollTop - this._startTop) < 1) {
      this._waited = true;
      this._scheduleSettle();
      return;
    }

    // A tap or key press picks exactly its item, also when a busy browser has not
    // scrolled there yet.
    const idx = this._target ?? Math.round(vp.scrollTop / h);
    // Otherwise make sure we really rest on an item (snapping can be interrupted).
    if (this._target === undefined && Math.abs(vp.scrollTop - idx * h) > 1 && this._corrections++ < 3) {
      vp.scrollTo({ top: idx * h, behavior: "smooth" });
      this._scheduleSettle();
      return;
    }
    this._pick(idx);
  }

  /** End the interaction with the item at `idx`. */
  private _pick(idx: number): void {
    const n = this.items.length;
    if (!n) return;
    const item = this.items[((idx % n) + n) % n];
    // A touch that did not turn the wheel to another item picks nothing: `value` may
    // have changed elsewhere in the meantime, and that is what counts then.
    const moved = Math.abs(idx * this.itemHeight - this._startTop) >= this.itemHeight / 2;
    const picked = moved && item.value !== this._startValue && item.value !== this.value;
    this._endInteraction();
    if (picked) this.value = item.value;
    // Also jumps back to the middle copy, so a looping wheel never runs out of items.
    this._scrollToValue();
    if (picked) {
      this.dispatchEvent(new CustomEvent("wheel-change", { detail: { value: item.value }, bubbles: true, composed: true }));
    }
  }

  /** Scroll to an item the user asked for with a tap or a key. */
  private _goTo(index: number): void {
    const vp = this._viewport;
    if (!vp) return;
    this._beginInteraction();
    this._target = Math.max(0, Math.min(this._itemEls.length - 1, index));
    // Settle also when nothing scrolls (a tap on the item that is already centered).
    this._scheduleSettle();
    vp.scrollTo({ top: this._target * this.itemHeight, behavior: "smooth" });
  }

  private _onKeyDown(ev: KeyboardEvent): void {
    const vp = this._viewport;
    const n = this.items.length;
    if (!vp || !n) return;
    const from = this._target ?? Math.round(vp.scrollTop / this.itemHeight);
    const first = from - (from % n);
    const to = ({
      ArrowUp: from - 1,
      ArrowDown: from + 1,
      PageUp: from - 3,
      PageDown: from + 3,
      Home: first,
      End: first + n - 1,
    } as Record<string, number>)[ev.key];
    if (to === undefined) return;
    ev.preventDefault();
    this._goTo(to);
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
        @pointerdown=${this._onPointerDown}
        @keydown=${this._onKeyDown}
      >
        <div style="height:${pad}px"></div>
        ${rendered.map(
          (item, i) => html`<div class="item" @click=${() => this._onItemClick(i)}><div class="label">${item.label}</div></div>`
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
    .viewport.dragging {
      cursor: grabbing;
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
      transform-style: preserve-3d;
    }
    .label {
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
      will-change: transform;
    }
    :host([align="end"]) .label {
      text-align: right;
    }
    :host([align="start"]) .label {
      text-align: left;
    }
  `;
}

if (!customElements.get("ctp-wheel-column")) {
  customElements.define("ctp-wheel-column", CtpWheelColumn);
}
