// Behaviour tests of the built card in a real browser: npm run build && npm test
// Needs Playwright with Chromium (npm install --no-save playwright && npx playwright install chromium).
//
// The rules they guard:
//   1. The card never saves a value or makes a draft without a person using it.
//   2. After any input, every flag and timer returns to idle.
//   3. A change from outside is always shown.
//   4. What is sent is what is shown.
const { chromium } = require("playwright");
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");

const root = path.join(__dirname, "..");
const only = process.argv[2];
const tests = [];
const test = (name, fn) => tests.push({ name, fn });

// Helpers that run in the page; `states`, `hass`, `cards` and `update` come from demo/index.html.
function pageHelpers() {
  const T = (window.T = {});
  const H = 34;
  T.mount = (cfg, style = "") => {
    cards.forEach((c) => c.remove());
    cards.length = 0;
    document.getElementById("grid").innerHTML = "";
    const card = document.createElement("cupertino-date-time-picker-card");
    card.setConfig({ type: "custom:cupertino-date-time-picker-card", hour_format: "24", display_mode: "inline", ...cfg });
    const box = document.createElement("div");
    box.id = "box";
    box.style.cssText = `width:420px;margin:20px;${style}`;
    box.append(card);
    document.body.prepend(box);
    cards.push(card);
    T.card = card;
    update();
  };
  T.wheels = () => [...T.card.shadowRoot.querySelectorAll("ctp-wheel-column")];
  T.vp = (i) => T.wheels()[i].shadowRoot.querySelector(".viewport");
  T.shown = () => T.wheels().map((w, i) => {
    const n = w.items.length;
    return w.items[Math.round(T.vp(i).scrollTop / H) % n].value;
  });
  T.pills = () => [...T.card.shadowRoot.querySelectorAll(".pill")].map((p) => p.textContent.trim());
  T.pill = (i) => T.card.shadowRoot.querySelectorAll(".pill")[i];
  T.button = (i) => T.card.shadowRoot.querySelectorAll(".text-button")[i]; // 0 Cancel, 1 Done
  T.done = () => !T.button(1).disabled;
  T.outside = (state, id = T.card._config.entity) => { states[id] = { ...states[id], state }; update(); };
  /** The user scrolls wheel `i` by `n` items; it has not settled when this returns. */
  T.flick = (i, n) => {
    T.vp(i).dispatchEvent(new WheelEvent("wheel", { deltaY: n * H, bubbles: true, composed: true }));
    T.vp(i).scrollTop += n * H;
  };
  T.center = (i, offset = 0) => {
    const r = T.vp(i).getBoundingClientRect();
    return [r.x + r.width / 2, r.y + r.height / 2 + offset * 30];
  };
  T.idle = () => T.wheels().map((w) => ({ interacting: w._interacting, touching: w._touching, raf: w._raf ?? null }));
  /** Answer service calls after `ms`, or let them fail. */
  T.slow = (ms, failFirst) => {
    const real = hass.callService;
    let calls = 0;
    hass.callService = async (d, s, data) => {
      const fail = failFirst && calls++ === 0;
      window.serviceCalls.push({ domain: d, service: s, data });
      await new Promise((r) => setTimeout(r, ms));
      if (fail) throw new Error("failed on purpose");
      const n = window.serviceCalls.length;
      await real(d, s, data);
      window.serviceCalls.length = n;
    };
    update();
  };
  T.sent = () => window.serviceCalls.map((c) => c.data.datetime ?? [c.data.date, c.data.time].filter(Boolean).join(" "));
}

const ALARM = "input_datetime.alarm"; // time only, 06:45
const WASTE = "date.waste_collection"; // 2026-12-18
const VACATION = "datetime.vacation_start"; // 2026-12-23 08:30 in Berlin

function harness(page, cdp) {
  const ev = (fn, ...a) => page.evaluate(fn, a);
  const h = {
    page,
    cdp,
    wait: (ms) => page.waitForTimeout(ms),
    mount: async (cfg, style) => { await ev(([c, s]) => T.mount(c, s), cfg, style); await page.waitForTimeout(250); },
    outside: (state) => ev(([s]) => T.outside(s), state),
    flick: (i, n) => ev(([i, n]) => T.flick(i, n), i, n),
    shown: () => ev(() => T.shown()),
    pills: () => ev(() => T.pills()),
    sent: () => ev(() => T.sent()),
    done: () => ev(() => T.done()),
    click: (what, i) => ev(([w, i]) => T[w](i).click(), what, i),
    center: (i, off) => ev(([i, o]) => T.center(i, o), i, off),
    touch: (type, points) => cdp.send("Input.dispatchTouchEvent", { type, touchPoints: points.map(([x, y], id) => ({ x, y, id })) }),
    async idle() {
      for (const w of await ev(() => T.idle())) assert.deepEqual(w, { interacting: false, touching: false, raf: null });
    },
  };
  return h;
}

// ---------------------------------------------------------------- rule 1: only a person picks

test("outside changes never save, also when the browser lands one item off", async (h) => {
  for (const apply_mode of ["auto", "confirm"]) {
    await h.mount({ entity: ALARM, apply_mode });
    for (const [v, off] of [["00:00:00", 1], ["03:00:00", -1], ["11:45:00", 1], ["06:45:00", 0], ["23:15:00", -1]]) {
      await h.outside(v);
      await h.page.evaluate((off) => requestAnimationFrame(() => [0, 1].forEach((i) => (T.vp(i).scrollTop += off * 34))), off);
      await h.wait(1200);
      assert.deepEqual(await h.shown(), [+v.slice(0, 2), +v.slice(3, 5)]);
      assert.deepEqual(await h.sent(), []);
      if (apply_mode === "confirm") assert.equal(await h.done(), false);
    }
  }
  await h.idle();
});

test("a finger resting on a wheel does not write the old value back", async (h) => {
  await h.mount({ entity: ALARM });
  await h.touch("touchStart", [await h.center(0)]);
  await h.wait(300);
  await h.outside("20:10:00");
  await h.wait(300);
  assert.deepEqual(await h.pills(), ["20:10"]);
  await h.touch("touchEnd", []);
  await h.wait(1400);
  assert.deepEqual(await h.sent(), []);
  assert.deepEqual(await h.shown(), [20, 10]);
  await h.idle();
});

test("a click on the centered item during an outside change does not save", async (h) => {
  await h.mount({ entity: ALARM });
  const [x, y] = await h.center(0);
  await h.page.mouse.move(x, y);
  await h.page.mouse.down();
  await h.outside("20:10:00");
  await h.page.mouse.up();
  await h.wait(1400);
  assert.deepEqual(await h.sent(), []);
  assert.deepEqual(await h.shown(), [20, 10]);
  await h.idle();
});

test("a key at the end of a list during an outside change does not save", async (h) => {
  await h.mount({ entity: ALARM, hour_format: "12" }); // wheel 2: am / pm
  await h.page.evaluate(() => T.vp(2).focus());
  await h.page.keyboard.press("ArrowUp");
  await h.outside("20:10:00");
  await h.wait(1400);
  assert.deepEqual(await h.sent(), []);
  assert.deepEqual(await h.shown(), [8, 10, "pm"]);
  await h.idle();
});

test("a card hidden while a wheel moves does not save the first item", async (h) => {
  await h.mount({ entity: ALARM });
  await h.page.evaluate(() => { T.flick(0, 2); document.getElementById("box").style.display = "none"; });
  await h.wait(1500);
  assert.deepEqual(await h.sent(), []);
  await h.page.evaluate(() => { document.getElementById("box").style.display = ""; });
  await h.wait(300);
  assert.deepEqual(await h.shown(), [6, 45]);
  await h.idle();
});

test("Cancel while a wheel moves leaves no draft", async (h) => {
  await h.mount({ entity: ALARM, apply_mode: "confirm" });
  await h.page.evaluate(() => { T.flick(1, 3); T.button(0).click(); });
  await h.wait(600);
  assert.equal(await h.done(), false);
  assert.deepEqual(await h.shown(), [6, 45]);
  await h.idle();
});

// ---------------------------------------------------------------- rule 2: back to idle

test("a long press on the centered item keeps following outside changes", async (h) => {
  await h.mount({ entity: ALARM });
  const [x, y] = await h.center(0);
  await h.page.mouse.move(x, y);
  await h.page.mouse.down();
  await h.wait(400);
  await h.page.mouse.up();
  await h.wait(400);
  await h.idle();
  await h.outside("09:30:00");
  await h.wait(300);
  assert.deepEqual(await h.shown(), [9, 30]);
});

test("a cancelled touch returns to idle", async (h) => {
  await h.mount({ entity: ALARM });
  await h.touch("touchStart", [await h.center(0)]);
  await h.touch("touchCancel", []);
  await h.wait(400);
  await h.idle();
  assert.deepEqual(await h.shown(), [6, 45]);
});

test("lifting one of two fingers does not end the touch", async (h) => {
  await h.mount({ entity: ALARM });
  const a = await h.center(0, -1), b = await h.center(0, 1);
  await h.touch("touchStart", [a, b]);
  await h.touch("touchEnd", [a]);
  await h.wait(400);
  assert.equal(await h.page.evaluate(() => T.wheels()[0]._touching), true);
  await h.touch("touchEnd", []);
  await h.wait(400);
  await h.idle();
});

test("a card taken out and put back shows the value and still works", async (h) => {
  await h.mount({ entity: ALARM });
  await h.page.evaluate(() => { const b = document.getElementById("box"); T.card.remove(); b.append(T.card); });
  await h.wait(300);
  assert.deepEqual(await h.shown(), [6, 45]);
  await h.page.evaluate(() => { const b = document.getElementById("box"); T.flick(0, 1); T.card.remove(); setTimeout(() => b.append(T.card), 300); });
  await h.wait(800);
  await h.idle();
  assert.deepEqual(await h.shown(), [6, 45]);
  assert.deepEqual(await h.sent(), []);
});

test("a wheel taken out while scrolling paints again afterwards", async (h) => {
  await h.mount({ entity: ALARM });
  await h.page.evaluate(() => new Promise((r) => {
    const b = document.getElementById("box");
    T.vp(1).addEventListener("scroll", () => { T.card.remove(); b.append(T.card); r(); }, { once: true });
    T.flick(1, 1);
  }));
  await h.wait(400);
  await h.flick(1, 12);
  await h.wait(500);
  assert.equal(await h.page.evaluate(() => {
    const vp = T.vp(1), items = [...vp.querySelectorAll(".item")];
    return items[Math.round(vp.scrollTop / 34)].classList.contains("selected");
  }), true);
  await h.idle();
});

test("a card first shown later stands on the value", async (h) => {
  await h.mount({ entity: ALARM }, "display:none");
  await h.outside("09:30:00");
  await h.wait(100);
  await h.page.evaluate(() => { document.getElementById("box").style.display = ""; });
  await h.wait(300);
  assert.deepEqual(await h.shown(), [9, 30]);
});

test("a pick before leaving the view is saved, and nothing stays behind", async (h) => {
  await h.mount({ entity: ALARM });
  await h.flick(0, 2);
  await h.wait(400);
  assert.deepEqual(await h.pills(), ["08:45"]);
  await h.page.evaluate(() => T.card.remove());
  await h.wait(1200);
  assert.deepEqual(await h.sent(), ["08:45:00"]);
  await h.page.evaluate(() => document.getElementById("box").append(T.card));
  await h.outside("11:00:00");
  await h.wait(300);
  assert.deepEqual(await h.pills(), ["11:00"]);
  assert.deepEqual(await h.shown(), [11, 0]);
});

test("an entity that becomes unavailable leaves no draft behind", async (h) => {
  await h.mount({ entity: ALARM });
  await h.flick(0, 2);
  await h.wait(400);
  await h.outside("unavailable");
  await h.wait(1000);
  await h.outside("06:45:00");
  await h.wait(300);
  assert.deepEqual(await h.sent(), []);
  assert.deepEqual(await h.pills(), ["06:45"]);
  assert.deepEqual(await h.shown(), [6, 45]);
});

test("Done, Cancel, new pick: the new draft survives", async (h) => {
  await h.mount({ entity: ALARM, apply_mode: "confirm" });
  await h.page.evaluate(() => { hass.callService = async () => {}; update(); }); // never confirmed
  await h.flick(0, 1);
  await h.wait(400);
  await h.click("button", 1);
  await h.click("button", 0);
  await h.wait(200);
  await h.flick(0, 3);
  await h.wait(5200);
  assert.equal(await h.done(), true);
  assert.deepEqual(await h.pills(), ["09:45"]);
});

// ---------------------------------------------------------------- rule 3: outside changes are shown

for (const apply_mode of ["auto", "confirm"]) {
  test(`an outside change replaces a draft (${apply_mode})`, async (h) => {
    await h.mount({ entity: ALARM, apply_mode });
    await h.flick(0, 2);
    await h.wait(400);
    assert.deepEqual(await h.pills(), ["08:45"]);
    await h.outside("20:10:00");
    await h.wait(1300);
    assert.deepEqual(await h.pills(), ["20:10"]);
    assert.deepEqual(await h.shown(), [20, 10]);
    assert.deepEqual(await h.sent(), []);
    if (apply_mode === "confirm") assert.equal(await h.done(), false);
  });

  test(`an outside change while a wheel moves is shown, and the pick builds on it (${apply_mode})`, async (h) => {
    await h.mount({ entity: ALARM, apply_mode });
    await h.touch("touchStart", [await h.center(0)]);
    await h.wait(50);
    await h.outside("20:10:00");
    await h.wait(100);
    assert.deepEqual(await h.pills(), ["20:10"]);
    await h.page.evaluate(() => { T.vp(0).scrollTop += 68; }); // the finger moves the wheel from 06 to 08
    await h.touch("touchEnd", []);
    await h.wait(400);
    assert.deepEqual(await h.shown(), [8, 10]);
    assert.deepEqual(await h.pills(), ["08:10"]);
    if (apply_mode === "confirm") await h.click("button", 1);
    await h.wait(1200);
    assert.deepEqual(await h.sent(), ["08:10:00"]);
  });
}

test("a drafted time does not hide or undo a date changed outside", async (h) => {
  await h.mount({ entity: VACATION, apply_mode: "confirm" });
  await h.click("pill", 1);
  await h.wait(200);
  await h.flick(0, 2);
  await h.wait(400);
  await h.outside("2026-12-25T07:30:00+00:00");
  await h.wait(200);
  assert.match((await h.pills())[0], /25 Dec/);
  assert.equal((await h.pills())[1], "10:30");
  await h.click("button", 1);
  await h.wait(200);
  assert.deepEqual(await h.sent(), ["2026-12-25 10:30:00"]);
});

test("a changed attribute alone keeps the draft", async (h) => {
  await h.mount({ entity: ALARM, apply_mode: "confirm" });
  await h.flick(0, 2);
  await h.wait(400);
  await h.outside("06:45:00");
  await h.wait(200);
  assert.deepEqual(await h.pills(), ["08:45"]);
  assert.equal(await h.done(), true);
});

test("an outside change while a sent value is on its way is shown", async (h) => {
  await h.mount({ entity: ALARM, apply_mode: "confirm" });
  await h.page.evaluate(() => { hass.callService = async () => {}; update(); });
  await h.flick(0, 2);
  await h.wait(400);
  await h.click("button", 1);
  await h.outside("20:10:00");
  await h.wait(300);
  assert.deepEqual(await h.pills(), ["20:10"]);
});

// ---------------------------------------------------------------- rule 4: sent is what is shown

test("a tap on an item counts, also when the browser is busy", async (h) => {
  await h.mount({ entity: ALARM });
  await h.page.evaluate(() => {
    T.vp(0).addEventListener("click", () => { const end = performance.now() + 400; while (performance.now() < end); });
  });
  const [x, y] = await h.center(0, 2);
  await h.page.mouse.click(x, y);
  await h.wait(2000);
  assert.deepEqual(await h.shown(), [8, 45]);
  assert.deepEqual(await h.sent(), ["08:45:00"]);
  await h.idle();
});

test("a turn of the mouse wheel counts, also when the browser is busy", async (h) => {
  await h.mount({ entity: ALARM });
  await h.page.evaluate(() => {
    T.vp(0).addEventListener("wheel", () => { const end = performance.now() + 400; while (performance.now() < end); });
  });
  await h.page.mouse.move(...(await h.center(0)));
  await h.page.mouse.wheel(0, 68);
  await h.wait(2200);
  const [hour] = await h.shown();
  assert.notEqual(hour, 6);
  assert.deepEqual(await h.sent(), [`${String(hour).padStart(2, "0")}:45:00`]);
  await h.idle();
});

test("a real swipe saves exactly the item in the band", async (h) => {
  await h.mount({ entity: ALARM });
  const [x, y] = await h.center(1);
  await h.touch("touchStart", [[x, y]]);
  for (let i = 1; i <= 8; i++) {
    await h.touch("touchMove", [[x, y - i * 12]]);
    await h.wait(16);
  }
  await h.touch("touchEnd", []);
  await h.wait(2500);
  const [hour, minute] = await h.shown();
  assert.notEqual(minute, 45);
  const text = `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
  assert.deepEqual(await h.sent(), [`${text}:00`]);
  assert.deepEqual(await h.pills(), [text]);
  await h.idle();
});

test("Done while a wheel moves sends what the wheels show", async (h) => {
  await h.mount({ entity: ALARM, apply_mode: "confirm" });
  await h.flick(0, 2);
  await h.wait(400);
  await h.page.evaluate(() => { T.flick(1, 5); T.button(1).click(); });
  await h.wait(500);
  assert.deepEqual(await h.sent(), ["08:50:00"]);
  assert.deepEqual(await h.shown(), [8, 50]);
  await h.idle();
});

test("closing the wheels while one moves keeps the pick", async (h) => {
  await h.mount({ entity: ALARM, display_mode: "expandable" });
  await h.click("pill", 0);
  await h.wait(500);
  await h.page.evaluate(() => { T.flick(0, 2); T.pill(0).click(); });
  await h.wait(1300);
  assert.deepEqual(await h.pills(), ["08:45"]);
  assert.deepEqual(await h.sent(), ["08:45:00"]);
});

test("auto mode waits while another wheel is still moving", async (h) => {
  await h.mount({ entity: ALARM });
  await h.flick(0, 2);
  await h.wait(300);
  await h.touch("touchStart", [await h.center(1)]);
  await h.wait(1300);
  assert.deepEqual(await h.sent(), []);
  await h.page.evaluate(() => { T.vp(1).scrollTop += 5 * 34; });
  await h.touch("touchEnd", []);
  await h.wait(1600);
  assert.deepEqual(await h.sent(), ["08:50:00"]);
  await h.idle();
});

test("the confirmation of an earlier value does not drop a newer pick", async (h) => {
  await h.mount({ entity: ALARM });
  await h.page.evaluate(() => T.slow(500));
  await h.flick(0, 2);
  await h.wait(1150); // sent, not confirmed
  assert.deepEqual(await h.sent(), ["08:45:00"]);
  await h.flick(1, 5);
  await h.wait(2200);
  assert.deepEqual(await h.sent(), ["08:45:00", "08:50:00"]);
  assert.deepEqual(await h.shown(), [8, 50]);
});

test("a failed call does not drop a newer pick", async (h) => {
  await h.mount({ entity: ALARM });
  await h.page.evaluate(() => T.slow(500, true));
  await h.flick(0, 2);
  await h.wait(1150);
  await h.flick(1, 5);
  await h.wait(2200);
  assert.deepEqual(await h.sent(), ["08:45:00", "08:50:00"]);
  assert.deepEqual(await h.shown(), [8, 50]);
});

test("a failed call goes back to the entity", async (h) => {
  await h.mount({ entity: ALARM });
  await h.page.evaluate(() => T.slow(100, true));
  await h.flick(0, 2);
  await h.wait(1600);
  assert.deepEqual(await h.pills(), ["06:45"]);
  assert.deepEqual(await h.shown(), [6, 45]);
});

test("the day under the finger stays when the month gets shorter", async (h) => {
  await h.mount({ entity: WASTE }); // en-GB: day, month, year
  await h.touch("touchStart", [await h.center(0)]); // the finger is on the day while the month settles
  await h.wait(50);
  await h.flick(1, -1);
  await h.wait(500);
  assert.deepEqual(await h.shown(), [18, 11, 2026]);
  await h.touch("touchEnd", []);
  await h.wait(1500);
  assert.deepEqual(await h.sent(), ["2026-11-18"]);
  await h.idle();
});

test("picking only the date keeps the exact time of a datetime", async (h) => {
  await h.mount({ entity: VACATION, mode: "date", minute_step: 5 });
  await h.outside("2026-12-23T07:33:20+00:00");
  await h.wait(200);
  await h.flick(0, 1);
  await h.wait(1500);
  assert.deepEqual(await h.sent(), ["2026-12-24 08:33:20"]);
});

test("a second tap on Done does not send again", async (h) => {
  await h.mount({ entity: ALARM, apply_mode: "confirm" });
  await h.page.evaluate(() => T.slow(400));
  await h.flick(0, 2);
  await h.wait(400);
  await h.click("button", 1);
  await h.click("button", 1);
  await h.wait(1000);
  assert.deepEqual(await h.sent(), ["08:45:00"]);
});

test("quick key presses each count, Home and End too", async (h) => {
  await h.mount({ entity: ALARM, apply_mode: "confirm" });
  await h.page.evaluate(() => T.vp(0).focus());
  await h.page.keyboard.press("ArrowDown");
  await h.wait(40);
  await h.page.keyboard.press("ArrowDown");
  await h.wait(900);
  assert.deepEqual(await h.shown(), [8, 45]);
  await h.page.keyboard.press("End");
  await h.wait(1200);
  assert.deepEqual(await h.shown(), [23, 45]);
  await h.page.keyboard.press("Home");
  await h.wait(1200);
  assert.deepEqual(await h.shown(), [0, 45]);
  assert.deepEqual(await h.pills(), ["00:45"]);
  await h.idle();
});

test("the year wheel keeps the years below a picked one", async (h) => {
  await h.mount({ entity: WASTE, apply_mode: "confirm" });
  await h.outside("1990-05-01");
  await h.wait(200);
  await h.flick(2, 10);
  await h.wait(500);
  assert.deepEqual(await h.shown(), [1, 5, 2000]);
  await h.flick(2, -10);
  await h.wait(500);
  assert.deepEqual(await h.shown(), [1, 5, 1990]);
});

test("a minute step that does not divide 60 shows the same minute in pill and wheel", async (h) => {
  await h.mount({ entity: ALARM, minute_step: 9 });
  await h.outside("10:59:00");
  await h.wait(200);
  assert.deepEqual(await h.shown(), [10, 54]);
  assert.deepEqual(await h.pills(), ["10:54"]);
});

test("hour_format works without quotes in YAML", async (h) => {
  await h.mount({ entity: ALARM, hour_format: 12 });
  assert.equal((await h.shown()).length, 3);
});

// ---------------------------------------------------------------- found on a real Home Assistant

for (const apply_mode of ["auto", "confirm"]) {
  test(`leaving the view while a wheel still moves keeps the pick (${apply_mode})`, async (h) => {
    await h.mount({ entity: ALARM, apply_mode });
    // Animated, so the wheel really is still moving when the view goes.
    const shown = await h.page.evaluate(async () => {
      const vp = T.vp(0);
      vp.dispatchEvent(new WheelEvent("wheel", { deltaY: 500, bubbles: true, composed: true }));
      vp.scrollTo({ top: vp.scrollTop + 34 * 15, behavior: "smooth" });
      await new Promise((r) => setTimeout(r, 200));
      await new Promise((r) => vp.addEventListener("scroll", r, { once: true }));
      const [hour] = T.shown();
      if (!T.wheels()[0].moving || hour === 6) throw new Error("the wheel should be moving");
      T.card.remove();
      return hour;
    });
    const time = `${String(shown).padStart(2, "0")}:45`;
    await h.wait(300);
    assert.deepEqual(await h.sent(), apply_mode === "auto" ? [`${time}:00`] : []);
    await h.page.evaluate(() => document.getElementById("box").append(T.card));
    await h.wait(300);
    assert.deepEqual(await h.shown(), [shown, 45]);
    assert.deepEqual(await h.pills(), [time]);
    if (apply_mode === "confirm") assert.equal(await h.done(), true);
    await h.idle();
  });
}

test("leaving the view right after a tap on an item saves that item", async (h) => {
  await h.mount({ entity: ALARM });
  const [x, y] = await h.center(0, 1);
  await h.page.mouse.click(x, y);
  await h.page.evaluate(() => T.card.remove());
  await h.wait(300);
  assert.deepEqual(await h.sent(), ["07:45:00"]);
});

test("a card hidden while a wheel moves keeps the pick", async (h) => {
  await h.mount({ entity: ALARM });
  await h.flick(0, 2);
  await h.wait(50);
  await h.page.evaluate(() => { document.getElementById("box").style.display = "none"; });
  await h.wait(1300);
  assert.deepEqual(await h.sent(), ["08:45:00"]);
  await h.page.evaluate(() => { document.getElementById("box").style.display = ""; });
  await h.wait(300);
  assert.deepEqual(await h.shown(), [8, 45]);
  await h.idle();
});

test("leaving the view with a finger still on the wheel picks nothing", async (h) => {
  await h.mount({ entity: ALARM });
  await h.touch("touchStart", [await h.center(0)]);
  await h.page.evaluate(() => { T.vp(0).scrollTop += 68; });
  await h.wait(50);
  await h.page.evaluate(() => T.card.remove());
  await h.touch("touchEnd", []);
  await h.wait(1200);
  assert.deepEqual(await h.sent(), []);
});

test("a wheel follows the entity also when the browser ignores jumps for a moment", async (h) => {
  await h.mount({ entity: ALARM });
  await h.touch("touchStart", [await h.center(0)]);
  await h.outside("18:45:00");
  await h.wait(200);
  await h.page.evaluate(() => {
    const vp = T.vp(0);
    vp.addEventListener("touchend", () => { vp.scrollTo = () => {}; setTimeout(() => delete vp.scrollTo, 250); });
  });
  await h.touch("touchEnd", []);
  await h.wait(1200);
  assert.deepEqual(await h.shown(), [18, 45]);
  assert.deepEqual(await h.sent(), []);
  await h.idle();
});

test("Done can be pressed while the first wheel still moves", async (h) => {
  await h.mount({ entity: ALARM, apply_mode: "confirm" });
  assert.equal(await h.done(), false);
  // A long animated scroll stands in for the momentum of a phone.
  const r = await h.page.evaluate(async () => {
    const vp = T.vp(0);
    vp.dispatchEvent(new WheelEvent("wheel", { deltaY: 500, bubbles: true, composed: true }));
    vp.scrollTo({ top: vp.scrollTop + 34 * 15, behavior: "smooth" });
    await new Promise((r) => setTimeout(r, 200));
    const r = { moving: T.wheels()[0].moving, done: T.done(), draft: !!T.card._draft, shown: T.shown() };
    T.button(1).click();
    return r;
  });
  assert.deepEqual([r.moving, r.draft, r.done], [true, false, true]);
  await h.wait(900);
  assert.deepEqual(await h.sent(), [`${String(r.shown[0]).padStart(2, "0")}:45:00`]);
  assert.deepEqual(await h.shown(), r.shown);
  assert.equal(await h.done(), false);
  await h.idle();
});

test("Done is off again when a wheel comes back to its start", async (h) => {
  await h.mount({ entity: ALARM, apply_mode: "confirm" });
  await h.touch("touchStart", [await h.center(0)]);
  await h.page.evaluate(() => { T.vp(0).scrollTop += 34; });
  await h.wait(100);
  assert.equal(await h.done(), true);
  await h.page.evaluate(() => { T.vp(0).scrollTop -= 34; });
  await h.wait(100);
  assert.equal(await h.done(), false);
  await h.touch("touchEnd", []);
  await h.wait(700);
  assert.equal(await h.done(), false);
  assert.deepEqual(await h.sent(), []);
  await h.idle();
});

// ---------------------------------------------------------------- dragging with the mouse

/** Drag wheel `i` by `dy` pixels; hold still at the end, so there is no momentum. */
async function drag(h, i, dy, { release = true, hold = 200 } = {}) {
  const [x, y] = await h.center(i);
  await h.page.mouse.move(x, y);
  await h.page.mouse.down();
  await h.page.mouse.move(x, y + dy, { steps: 8 });
  await h.wait(hold);
  if (release) await h.page.mouse.up();
}

test("dragging with the mouse turns the wheel", async (h) => {
  await h.mount({ entity: ALARM });
  await drag(h, 0, -70);
  await h.wait(1900);
  assert.deepEqual(await h.shown(), [8, 45]);
  assert.deepEqual(await h.sent(), ["08:45:00"]);
  await h.idle();
});

test("a drag may leave the wheel, and a throw keeps turning", async (h) => {
  await h.mount({ entity: ALARM });
  await drag(h, 1, 272, { hold: 0 }); // 8 items down, released below the card
  await h.wait(2200);
  const [hour, minute] = await h.shown();
  assert.equal(hour, 6);
  assert.ok(minute < 37, `the throw should pass 37, got ${minute}`);
  assert.deepEqual(await h.sent(), [`06:${String(minute).padStart(2, "0")}:00`]);
  await h.idle();
});

test("nothing is picked or saved while the mouse holds the wheel", async (h) => {
  await h.mount({ entity: ALARM });
  await drag(h, 0, -70, { release: false, hold: 1300 });
  assert.deepEqual(await h.sent(), []);
  await h.outside("20:10:00");
  await h.page.mouse.up();
  await h.wait(1900);
  assert.deepEqual(await h.sent(), ["08:10:00"]);
  await h.idle();
});

test("a drag back to the start picks nothing", async (h) => {
  await h.mount({ entity: ALARM });
  await drag(h, 0, -70, { release: false });
  await h.outside("20:10:00");
  const [x, y] = await h.center(0);
  await h.page.mouse.move(x, y, { steps: 5 });
  await h.wait(200);
  await h.page.mouse.up();
  await h.wait(1500);
  assert.deepEqual(await h.sent(), []);
  assert.deepEqual(await h.shown(), [20, 10]);
  await h.idle();
});

test("a card taken out during a drag forgets the drag", async (h) => {
  await h.mount({ entity: ALARM });
  await drag(h, 0, -70, { release: false });
  await h.page.evaluate(() => { T.card.remove(); document.getElementById("box").append(T.card); });
  const [x, y] = await h.center(0);
  await h.page.mouse.move(x, y + 60, { steps: 4 });
  await h.page.mouse.up();
  await h.wait(1500);
  assert.deepEqual(await h.shown(), [6, 45]);
  assert.deepEqual(await h.sent(), []);
  await h.idle();
});

// ---------------------------------------------------------------- found while reviewing the fixes

/** Tell the page that its tab went to the background, or came back. */
const setHidden = (h, hidden) => h.page.evaluate((hidden) => {
  Object.defineProperty(document, "hidden", { configurable: true, get: () => hidden });
  document.dispatchEvent(new Event("visibilitychange"));
}, hidden);

test("leaving the app saves the pick at once", async (h) => {
  await h.mount({ entity: ALARM });
  await h.flick(0, 2);
  await setHidden(h, true);
  await h.wait(100);
  assert.deepEqual(await h.sent(), ["08:45:00"]);
  await h.idle();
});

test("leaving the app with a hidden card does not save the first item", async (h) => {
  await h.mount({ entity: ALARM });
  await h.page.evaluate(() => {
    T.flick(0, 2);
    document.getElementById("box").style.display = "none";
    Object.defineProperty(document, "hidden", { configurable: true, get: () => true });
    document.dispatchEvent(new Event("visibilitychange"));
  });
  await h.wait(1200);
  assert.deepEqual(await h.sent(), []);
});

test("a new configuration stops a moving wheel", async (h) => {
  await h.mount({ entity: ALARM });
  await h.page.evaluate(() => {
    T.flick(0, 2);
    T.card.setConfig({ type: "custom:cupertino-date-time-picker-card", entity: "input_datetime.night_mode", hour_format: "24", display_mode: "inline" });
  });
  await h.wait(1500);
  assert.deepEqual(await h.sent(), []);
  assert.deepEqual(await h.shown(), [22, 15]);
  await h.idle();
});

test("Done without a connection puts the wheels back too", async (h) => {
  await h.mount({ entity: ALARM, apply_mode: "confirm" });
  await h.flick(1, 5);
  await h.wait(600);
  await h.page.evaluate(() => { hass.callService = () => Promise.reject(new Error("offline")); update(); });
  await h.wait(100);
  await h.page.evaluate(() => { T.flick(0, 2); T.button(1).click(); });
  await h.wait(600);
  assert.deepEqual(await h.pills(), ["06:45"]);
  assert.deepEqual(await h.shown(), [6, 45]);
  assert.equal(await h.done(), false);
});

test("12-hour wheels send the shown time", async (h) => {
  await h.mount({ entity: ALARM, hour_format: "12" });
  await h.flick(2, 1);
  await h.wait(500);
  await h.flick(0, 6); // 6 pm to 12 pm
  await h.wait(1700);
  assert.deepEqual(await h.shown(), [12, 45, "pm"]);
  assert.deepEqual(await h.sent(), ["12:45:00"]);
});

(async () => {
  const srv = http.createServer((req, res) => {
    fs.readFile(path.join(root, decodeURIComponent(req.url.split("?")[0])), (err, data) => {
      res.writeHead(err ? 404 : 200, { "Content-Type": req.url.includes(".js") ? "text/javascript" : "text/html" });
      res.end(data);
    });
  });
  await new Promise((r) => srv.listen(0, r));
  const browser = await chromium.launch();
  let failed = 0;
  const queue = tests.filter(({ name }) => !only || name.includes(only));
  const run = async ({ name, fn }) => {
    const context = await browser.newContext({ viewport: { width: 700, height: 900 }, hasTouch: true, timezoneId: "Europe/Berlin" });
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    try {
      await page.goto(`http://localhost:${srv.address().port}/demo/index.html?lang=en-GB`);
      await page.waitForFunction(() => cards.length > 0);
      await page.evaluate(pageHelpers);
      await fn(harness(page, await context.newCDPSession(page)));
      assert.deepEqual(errors, []);
      console.log(`ok    ${name}`);
    } catch (err) {
      failed++;
      console.log(`FAIL  ${name}\n        ${String(err.message).replace(/\s*\n\s*/g, " ").slice(0, 220)}`);
    }
    await context.close();
  };
  // A few at a time: more would make the browser too busy for the timing the tests check.
  await Promise.all(Array.from({ length: 4 }, async () => { while (queue.length) await run(queue.shift()); }));
  await browser.close();
  srv.close();
  console.log(failed ? `\n${failed} failed` : "\nall passed");
  process.exit(failed ? 1 : 0);
})();
