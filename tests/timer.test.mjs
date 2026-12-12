import test from "node:test";
import assert from "node:assert/strict";
import { CARD_SECONDS, createCardTimer, shouldTimeCard } from "../web/js/timer.js";

function fakeClock(start) {
  let t = start || 0;
  return {
    now: () => t,
    tick: (ms) => { t += ms; }
  };
}

test("默认 20 秒", () => {
  assert.equal(CARD_SECONDS, 20);
});

test("开始后倒着走，刻度为秒", () => {
  const c = fakeClock(1000);
  const t = createCardTimer({ seconds: 20, now: c.now });
  t.start();
  assert.equal(t.remainingSeconds(), 20);
  c.tick(1000);
  assert.equal(t.remainingSeconds(), 19);
  c.tick(13500);
  assert.equal(t.remainingSeconds(), 6);
  assert.equal(t.expired(), false);
});

test("到 20 秒判定超时，剩余归零", () => {
  const c = fakeClock(0);
  const t = createCardTimer({ seconds: 20, now: c.now });
  t.start();
  c.tick(19999);
  assert.equal(t.expired(), false);
  c.tick(1);
  assert.equal(t.expired(), true);
  assert.equal(t.remainingSeconds(), 0);
  assert.equal(t.remainingMs(), 0);
});

test("停掉以后不再计时，也不会判超时", () => {
  const c = fakeClock(0);
  const t = createCardTimer({ seconds: 20, now: c.now });
  t.start();
  t.stop();
  c.tick(60000);
  assert.equal(t.expired(), false);
  assert.equal(t.isRunning(), false);
});

test("重新开始会把倒计时清零重算", () => {
  const c = fakeClock(0);
  const t = createCardTimer({ seconds: 20, now: c.now });
  t.start();
  c.tick(15000);
  t.start();
  assert.equal(t.remainingSeconds(), 20);
  assert.equal(t.percent(), 100);
});

test("进度条比例随时间减少", () => {
  const c = fakeClock(0);
  const t = createCardTimer({ seconds: 20, now: c.now });
  t.start();
  c.tick(5000);
  assert.equal(t.percent(), 75);
  c.tick(15000);
  assert.equal(t.percent(), 0);
});

test("哪些卡计时：第一轮不计时，翻面后不计时", () => {
  assert.equal(shouldTimeCard(1, false), false);
  assert.equal(shouldTimeCard(2, false), true);
  assert.equal(shouldTimeCard(3, false), true);
  assert.equal(shouldTimeCard(2, true), false);
  assert.equal(shouldTimeCard(3, true), false);
});