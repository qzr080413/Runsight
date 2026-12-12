import test from "node:test";
import assert from "node:assert/strict";
import { createSession } from "../web/js/session.js";

function makeSession(progressMap, items) {
  const prog = { ...(progressMap || {}) };
  const s = createSession({
    items: items || [
      { w: "abandon", kind: "new", stage: 1 },
      { w: "benefit", kind: "new", stage: 1 }
    ],
    today: "2026-12-12",
    mode: "plan",
    getProgress: (w) => prog[w] || null,
    setProgress: (w, v) => { prog[w] = v; }
  });
  return { s, prog };
}

const T = new Date("2026-12-12T10:00:00.000Z");

test("快照能退回队列与作答统计", () => {
  const { s, prog } = makeSession();
  const snap = s.snapshot();
  assert.equal(s.current().w, "abandon");

  s.answer("know", T);
  assert.equal(s.current().w, "benefit", "答完第一轮应推进到下一张");
  assert.equal(s.log.know, 1);

  s.restore(snap);
  assert.equal(s.current().w, "abandon", "撤销后应回到这个词");
  assert.equal(s.log.know, 0, "作答统计应回退");
  assert.equal(s.completed.length, 0);
  assert.ok(prog.abandon, "进度由应用层负责回滚，会话本身只回滚队列");
});

test("撤销后重新作答，行为与第一次相同", () => {
  const { s } = makeSession();
  const snap = s.snapshot();
  s.answer("know", T);
  s.restore(snap);

  const again = s.answer("know", T);
  assert.equal(again.w, "abandon");
  assert.equal(s.current().w, "benefit");
});

test("第三轮答完之后撤销，完成数与轮次都退回去", () => {
  const { s } = makeSession(
    { abandon: { stage: 3, interval: 1, dueAt: "2026-12-12", wrongCount: 0, lastSeenAt: "", recentMs: 0, learnedAt: "2026-12-01", completedOn: "" } },
    [{ w: "abandon", kind: "review", stage: 3 }, { w: "benefit", kind: "new", stage: 1 }]
  );
  assert.equal(s.current().stage, 3);

  const snap = s.snapshot();
  const r = s.answer("know", T);
  assert.equal(r.completedNow, true);
  assert.equal(s.completed.length, 1);

  s.restore(snap);
  assert.equal(s.completed.length, 0, "完成数应退回");
  assert.equal(s.current().w, "abandon");
  assert.equal(s.current().stage, 3);
});

test("答错打回第一轮，撤销后队列恢复原顺序", () => {
  const { s } = makeSession(
    { abandon: { stage: 2, interval: 3, dueAt: "2026-12-12", wrongCount: 1, lastSeenAt: "", recentMs: 0, learnedAt: "2026-12-01", completedOn: "" } },
    [{ w: "abandon", kind: "review", stage: 2 }, { w: "benefit", kind: "new", stage: 1 }]
  );
  const before = s.snapshot();
  s.answer("no", T);

  const tail = s.queue[s.queue.length - 1];
  assert.equal(tail.w, "abandon");
  assert.equal(tail.stage, 1, "不认识应打回第一轮并排到队尾");

  s.restore(before);
  assert.deepEqual(s.queue.map((x) => x.w), ["abandon", "benefit"]);
  assert.equal(s.queue[0].stage, 2, "轮次也应回到撤销前");
});

test("快照是深拷贝，撤销后再操作不会污染旧快照", () => {
  const { s } = makeSession();
  const snap = s.snapshot();
  s.answer("know", T);
  s.answer("know", T);
  assert.equal(snap.queue.length, 2, "旧快照不应被后续作答改动");
  assert.equal(snap.queue[0].w, "abandon");
});

test("restore 传空值时安全返回 false", () => {
  const { s } = makeSession();
  assert.equal(s.restore(null), false);
  assert.equal(s.current().w, "abandon");
});