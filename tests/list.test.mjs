import test from "node:test";
import assert from "node:assert/strict";
import { normalizeQuery, matchRow, filterRows, sortRows, allSelected, toggleSelectAll } from "../web/js/list.js";

const ROWS = [
  { key: "cet4_high::abandon", w: "abandon", cn: "v. 放弃；抛弃；离弃", wrongCount: 3, recent: "2026-12-09T10:00:00.000Z" },
  { key: "cet4_high::benefit", w: "benefit", cn: "n. 好处；利益 v. 有益于", wrongCount: 0, recent: "2026-12-11T10:00:00.000Z" },
  { key: "cet4_high::cautious", w: "cautious", cn: "adj. 小心的；谨慎的", wrongCount: 1, recent: "" }
];

test("查询串：去首尾空白并转小写", () => {
  assert.equal(normalizeQuery("  ABANDON "), "abandon");
  assert.equal(normalizeQuery(null), "");
});

test("中文释义可以被搜到", () => {
  const hit = filterRows(ROWS, "谨慎");
  assert.equal(hit.length, 1);
  assert.equal(hit[0].w, "cautious");
});

test("中文释义里的标点不影响匹配", () => {
  assert.equal(filterRows(ROWS, "放弃").length, 1);
  assert.equal(filterRows(ROWS, "好处").length, 1);
});

test("英文查询大小写不敏感，中文前后空格自动忽略", () => {
  assert.equal(filterRows(ROWS, "ABAN").length, 1);
  assert.equal(filterRows(ROWS, "  谨慎  ").length, 1);
});

test("空查询返回全部，搜不到返回空数组", () => {
  assert.equal(filterRows(ROWS, "").length, 3);
  assert.equal(filterRows(ROWS, "   ").length, 3);
  assert.equal(filterRows(ROWS, "紫气东来").length, 0);
});

test("排序：按错误次数、按最近、按字母", () => {
  assert.deepEqual(sortRows(ROWS, "count").map((r) => r.w), ["abandon", "cautious", "benefit"]);
  assert.deepEqual(sortRows(ROWS, "recent").map((r) => r.w), ["benefit", "abandon", "cautious"]);
  assert.deepEqual(sortRows(ROWS, "alpha").map((r) => r.w), ["abandon", "benefit", "cautious"]);
});

test("排序不改动传入的数组", () => {
  const copy = ROWS.slice();
  sortRows(ROWS, "alpha");
  assert.deepEqual(ROWS, copy);
});

test("全选只作用于当前筛选出来的词", () => {
  const visible = filterRows(ROWS, "谨慎").map((r) => r.key);
  const selected = new Set();
  assert.equal(allSelected(selected, visible), false);
  assert.equal(toggleSelectAll(selected, visible), true);
  assert.equal(selected.size, 1);
  assert.equal(allSelected(selected, visible), true);
  assert.equal(toggleSelectAll(selected, visible), false);
  assert.equal(selected.size, 0);
});

test("已全选时再点一次是取消全选", () => {
  const keys = ROWS.map((r) => r.key);
  const selected = new Set(keys);
  assert.equal(allSelected(selected, keys), true);
  toggleSelectAll(selected, keys);
  assert.equal(selected.size, 0);
});

test("空列表点全选不会误判为已全选", () => {
  const selected = new Set();
  assert.equal(allSelected(selected, []), false);
  assert.equal(toggleSelectAll(selected, []), true);
  assert.equal(selected.size, 0);
});