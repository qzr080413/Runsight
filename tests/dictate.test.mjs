import test from "node:test";
import assert from "node:assert/strict";
import { createDictation, normalizeSpelling } from "../web/js/dictate.js";

const ITEMS = [{ w: "abandon" }, { w: "benefit" }, { w: "well-being" }];

test("归一化：忽略大小写、首尾空格、词间空格与连字符", () => {
  assert.equal(normalizeSpelling("  Abandon "), "abandon");
  assert.equal(normalizeSpelling("well being"), "wellbeing");
  assert.equal(normalizeSpelling("Well-Being"), "wellbeing");
  assert.equal(normalizeSpelling(null), "");
});

test("拼对：大小写与空格宽松，判为正确并推进", () => {
  const d = createDictation(ITEMS);
  const r = d.submit(" Abandon ");
  assert.equal(r.correct, true);
  assert.equal(r.expected, "abandon");
  assert.equal(r.done, false);
  assert.equal(d.log.correct, 1);
  assert.equal(d.current().w, "benefit");
  assert.equal(d.remaining(), 2);
});

test("拼错：判错、不推进到下一个词，等界面确认后 commit", () => {
  const d = createDictation(ITEMS);
  const r = d.check("abandan");
  assert.equal(r.correct, false);
  assert.equal(d.current().w, "abandon", "判错时还停在同一个词上");
  assert.equal(d.log.wrong, 0, "commit 之前不记账");

  d.commit();
  assert.equal(d.log.wrong, 1);
  assert.equal(d.current().w, "benefit");
});

test("空输入不算对", () => {
  const d = createDictation(ITEMS);
  assert.equal(d.check("").correct, false);
  assert.equal(d.check("   ").correct, false);
});

test("拼错的词排到队尾再问一次，再错就不再追", () => {
  const d = createDictation([{ w: "abandon" }]);
  d.check("abandan");
  const c1 = d.commit();
  assert.equal(c1.done, false, "只错一次时还要补问一遍");
  assert.equal(d.current().w, "abandon");
  assert.equal(d.current().retry, true);

  d.check("abandon");   // 补问时拼对
  const c2 = d.commit();
  assert.equal(c2.done, true);
  assert.equal(d.log.correct, 1);
  assert.equal(d.log.wrong, 1);
  assert.equal(d.completed.length, 1);
});

test("补问时又错，不再追加，整组结束", () => {
  const d = createDictation([{ w: "abandon" }]);
  d.submit("xx");
  assert.equal(d.remaining(), 1);
  const r = d.submit("yy");
  assert.equal(r.done, true);
  assert.equal(d.finished(), true);
  assert.equal(d.log.wrong, 2);
  assert.deepEqual(d.completed, []);
});

test("「不会，看答案」按拼错处理", () => {
  const d = createDictation(ITEMS);
  const r = d.giveUp();
  assert.equal(r.correct, false);
  assert.equal(r.expected, "abandon");
  d.commit();
  assert.equal(d.log.wrong, 1);
  assert.equal(d.log.correct, 0);
});

test("全部拼对：完成数、正确率、result 统计", () => {
  const d = createDictation(ITEMS);
  for (const it of ITEMS.slice()) {
    const cur = d.current();
    d.submit(cur.w.toUpperCase());
  }
  assert.equal(d.finished(), true);
  assert.deepEqual(d.completed.sort(), ITEMS.map((x) => x.w).sort());
  const r = d.result();
  assert.equal(r.total, 3);
  assert.equal(r.correct, 3);
  assert.equal(r.wrong, 0);
  assert.equal(r.asked, 3);
});

test("空列表直接算结束，不报错", () => {
  const d = createDictation([]);
  assert.equal(d.finished(), true);
  assert.equal(d.current(), null);
  assert.equal(d.submit("abc"), null);
  assert.equal(d.commit(), null);
  assert.equal(d.result().total, 0);
});

test("一个词都不会背时也不会死循环（每个词最多问两次）", () => {
  const d = createDictation([{ w: "a" }, { w: "b" }]);
  let guard = 0;
  while (!d.finished() && guard < 20) {
    d.submit("zzz");
    guard += 1;
  }
  assert.ok(guard <= 4, "两个词最多问四次，实际问了 " + guard + " 次");
  assert.equal(d.finished(), true);
  assert.equal(d.log.wrong, 4);
});