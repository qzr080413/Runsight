import test from "node:test";
import assert from "node:assert/strict";
import {
  defaultState, ensureShape, clampDaily, setDailyNew, setCurrentBook, resetBook,
  clearAllRecords, toggleStar, isStarred, addWrong, removeWrong, entryKey,
  dateKey, addDays, daysBetween, getProgress
} from "../web/js/state.js";
import { applyFeedback, isMastered, isDue, nextStageOf } from "../web/js/srs.js";
import {
  buildTodayPlan, ensureTodayPlan, extendPlan, planStats, buildBatch,
  markDone, isPlanFinished, bookSummary
} from "../web/js/plan.js";
import { createSession } from "../web/js/session.js";
import { BOOKS } from "../web/js/data/index.js";

const TODAY = "2026-12-10";
const NOW = "2026-12-10T09:00:00+08:00";

function freshState() {
  return ensureShape(defaultState(NOW));
}

/* ================= 日期 ================= */
test("日期工具", async (t) => {
  await t.test("dateKey 补零", () => {
    assert.equal(dateKey(new Date(2026, 0, 5)), "2026-01-05");
  });
  await t.test("addDays 跨月跨年", () => {
    assert.equal(addDays("2026-12-31", 1), "2027-01-01");
    assert.equal(addDays("2026-03-01", -1), "2026-02-28");
    assert.equal(addDays("2026-12-10", 21), "2026-12-31");
  });
  await t.test("daysBetween", () => {
    assert.equal(daysBetween("2026-12-01", "2026-12-10"), 9);
    assert.equal(daysBetween("2026-12-10", "2026-12-10"), 0);
  });
});

/* ================= 间隔算法 ================= */
test("三档反馈的记忆变化", async (t) => {
  await t.test("新词点认识：晋级到第二轮，不算完成", () => {
    const p = applyFeedback(null, "know", TODAY, NOW, 3000);
    assert.equal(p.stage, 2);
    assert.equal(p.interval, 0);
    assert.equal(p.dueAt, TODAY);
    assert.equal(p.completedOn, "");
    assert.equal(p.recentMs, 3000);
  });

  await t.test("第三轮点认识：完成，间隔 1 天", () => {
    const prev = { stage: 3, interval: 0, dueAt: TODAY, wrongCount: 0, lastSeenAt: "", recentMs: 0, learnedAt: TODAY, completedOn: "" };
    const p = applyFeedback(prev, "know", TODAY, NOW, 2000);
    assert.equal(p.stage, 3);
    assert.equal(p.interval, 1);
    assert.equal(p.dueAt, "2026-12-11");
    assert.equal(p.completedOn, TODAY);
  });

  await t.test("熟练词点认识：间隔翻倍", () => {
    const prev = { stage: 3, interval: 8, dueAt: TODAY, wrongCount: 0, lastSeenAt: "", recentMs: 0, learnedAt: TODAY, completedOn: "" };
    const p = applyFeedback(prev, "know", TODAY, NOW, 1000);
    assert.equal(p.interval, 16);
    assert.equal(p.dueAt, addDays(TODAY, 16));
  });

  await t.test("间隔上限 60 天", () => {
    const prev = { stage: 3, interval: 40, dueAt: TODAY, wrongCount: 0, lastSeenAt: "", recentMs: 0, learnedAt: TODAY, completedOn: "" };
    assert.equal(applyFeedback(prev, "know", TODAY, NOW, 1000).interval, 60);
  });

  await t.test("模糊：留在本轮，间隔压到 1 天", () => {
    const prev = { stage: 2, interval: 16, dueAt: TODAY, wrongCount: 0, lastSeenAt: "", recentMs: 0, learnedAt: TODAY, completedOn: "" };
    const p = applyFeedback(prev, "fuzzy", TODAY, NOW, 5000);
    assert.equal(p.stage, 2);
    assert.equal(p.interval, 1);
    assert.equal(p.dueAt, "2026-12-11");
    assert.equal(p.wrongCount, 0);
  });

  await t.test("不认识：打回第一轮，间隔清零，错误次数 +1", () => {
    const prev = { stage: 3, interval: 8, dueAt: TODAY, wrongCount: 2, lastSeenAt: "", recentMs: 0, learnedAt: TODAY, completedOn: "" };
    const p = applyFeedback(prev, "no", TODAY, NOW, 7000);
    assert.equal(p.stage, 1);
    assert.equal(p.interval, 0);
    assert.equal(p.dueAt, TODAY);
    assert.equal(p.wrongCount, 3);
  });

  await t.test("非法反馈抛错", () => {
    assert.throws(() => applyFeedback(null, "maybe", TODAY, NOW, 1), /unknown feedback/);
  });

  await t.test("掌握与到期判定", () => {
    assert.equal(isMastered({ interval: 21 }), true);
    assert.equal(isMastered({ interval: 16 }), false);
    assert.equal(isMastered(null), false);
    assert.equal(isDue({ dueAt: "2026-12-09" }, TODAY), true);
    assert.equal(isDue({ dueAt: TODAY }, TODAY), true);
    assert.equal(isDue({ dueAt: "2026-12-11" }, TODAY), false);
    assert.equal(nextStageOf(null), 1);
    assert.equal(nextStageOf({ stage: 9 }), 3);
  });
});

/* ================= 状态与词书 ================= */
test("状态结构与词书操作", async (t) => {
  await t.test("默认状态字段齐全", () => {
    const s = freshState();
    assert.equal(s.version, 1);
    assert.equal(s.settings.currentBook, "cet4_high");
    assert.equal(s.settings.dailyNew, 20);
    assert.deepEqual(s.books, {});
    assert.deepEqual(s.wrongBook, []);
    assert.deepEqual(s.starred, []);
  });

  await t.test("损坏或不完整的数据能补齐", () => {
    const s = ensureShape({ settings: { dailyNew: 999 }, books: { cet4_high: null } });
    assert.equal(s.settings.dailyNew, 200);
    assert.deepEqual(s.books.cet4_high, {});
    assert.equal(s.settings.currentBook, "cet4_high");
    assert.equal(ensureShape(null).version, 1);
    assert.equal(ensureShape("garbage").version, 1);
  });

  await t.test("每日新词数夹取", () => {
    assert.equal(clampDaily(0), 1);
    assert.equal(clampDaily(999), 200);
    assert.equal(clampDaily("abc"), 20);
    assert.equal(clampDaily(50), 50);
    const s = freshState();
    setDailyNew(s, 0);
    assert.equal(s.settings.dailyNew, 1);
  });

  await t.test("切换词书与非法 id", () => {
    const s = freshState();
    setCurrentBook(s, "cet6_high");
    assert.equal(s.settings.currentBook, "cet6_high");
    setCurrentBook(s, "not_a_book");
    assert.equal(s.settings.currentBook, "cet6_high");
  });

  await t.test("重置一本词书只影响自己", () => {
    const s = freshState();
    s.books.cet4_high = { abandon: { stage: 2 } };
    s.books.cet6_high = { abolish: { stage: 1 } };
    s.wrongBook = [entryKey("cet4_high", "abandon"), entryKey("cet6_high", "abolish")];
    s.starred = [entryKey("cet4_high", "abandon")];
    s.todayPlan = { date: TODAY, book: "cet4_high", reviewIds: [], newIds: [], done: [] };

    resetBook(s, "cet4_high");
    assert.equal(s.books.cet4_high, undefined);
    assert.ok(s.books.cet6_high.abolish);
    assert.deepEqual(s.wrongBook, [entryKey("cet6_high", "abolish")]);
    assert.deepEqual(s.starred, []);
    assert.equal(s.todayPlan, null);
  });

  await t.test("清空全部记录", () => {
    const s = freshState();
    s.books = { cet4_high: { abandon: { stage: 2 } }, cet6_high: { abolish: { stage: 1 } } };
    s.wrongBook = ["a::b"];
    s.starred = ["c::d"];
    s.todayPlan = { date: TODAY, book: "cet4_high", reviewIds: [], newIds: [], done: [] };
    clearAllRecords(s);
    assert.deepEqual(s.books, {});
    assert.deepEqual(s.wrongBook, []);
    assert.deepEqual(s.starred, []);
    assert.equal(s.todayPlan, null);
  });

  await t.test("收藏可反复切换", () => {
    const s = freshState();
    assert.equal(toggleStar(s, "cet4_high", "abandon"), true);
    assert.equal(isStarred(s, "cet4_high", "abandon"), true);
    assert.equal(toggleStar(s, "cet4_high", "abandon"), false);
    assert.equal(isStarred(s, "cet4_high", "abandon"), false);
  });

  await t.test("错词本去重与移除", () => {
    const s = freshState();
    addWrong(s, "cet4_high", "abandon");
    addWrong(s, "cet4_high", "abandon");
    assert.equal(s.wrongBook.length, 1);
    removeWrong(s, "cet4_high", "abandon");
    assert.equal(s.wrongBook.length, 0);
    removeWrong(s, "cet4_high", "not-there");
    assert.equal(s.wrongBook.length, 0);
  });
});

/* ================= 每日计划 ================= */
test("每日任务生成", async (t) => {
  await t.test("全新词库按每日数量切分", () => {
    const s = freshState();
    const plan = buildTodayPlan(s, TODAY, "cet4_high");
    assert.equal(plan.newIds.length, 20);
    assert.equal(plan.reviewIds.length, 0);
    assert.equal(plan.date, TODAY);
    assert.equal(plan.book, "cet4_high");
    assert.equal(plan.newIds[0], BOOKS.cet4_high.words[0].w);
  });

  await t.test("到期词排在前面，按到期时间升序", () => {
    const s = freshState();
    const words = BOOKS.cet4_high.words;
    s.books.cet4_high = {
      [words[5].w]: { stage: 2, interval: 1, dueAt: "2026-12-09", completedOn: "" },
      [words[9].w]: { stage: 3, interval: 1, dueAt: "2026-12-01", completedOn: "" }
    };
    const plan = buildTodayPlan(s, TODAY, "cet4_high");
    assert.deepEqual(plan.reviewIds, [words[9].w, words[5].w]);
    assert.equal(plan.newIds.length, 20);
  });

  await t.test("未到期的词不进复习队列，今天已完成的也不进", () => {
    const s = freshState();
    const words = BOOKS.cet4_high.words;
    s.books.cet4_high = {
      [words[1].w]: { stage: 3, interval: 8, dueAt: "2026-12-20", completedOn: "" },
      [words[2].w]: { stage: 3, interval: 1, dueAt: TODAY, completedOn: TODAY }
    };
    const plan = buildTodayPlan(s, TODAY, "cet4_high");
    assert.deepEqual(plan.reviewIds, []);
  });

  await t.test("当天计划固定，切换词书不重排", () => {
    const s = freshState();
    const p1 = ensureTodayPlan(s, TODAY, "cet4_high");
    const p2 = ensureTodayPlan(s, TODAY, "cet6_high");
    assert.equal(p1, p2);
    assert.equal(p2.book, "cet4_high");
    const p3 = ensureTodayPlan(s, "2026-12-11", "cet6_high");
    assert.equal(p3.book, "cet6_high");
    assert.equal(p3.date, "2026-12-11");
  });

  await t.test("新词学完后不足额时不报错", () => {
    const s = freshState();
    s.settings.dailyNew = 200;
    const plan = buildTodayPlan(s, TODAY, "cet4_high");
    assert.equal(plan.newIds.length, 156);
  });

  await t.test("加练会追加新词且不重复", () => {
    const s = freshState();
    buildTodayPlan(s, TODAY, "cet4_high");
    const before = s.todayPlan.newIds.length;
    extendPlan(s, 10);
    assert.equal(s.todayPlan.newIds.length, before + 10);
    const uniq = new Set(s.todayPlan.newIds);
    assert.equal(uniq.size, s.todayPlan.newIds.length);
  });

  await t.test("统计数字自洽", () => {
    const s = freshState();
    buildTodayPlan(s, TODAY, "cet4_high");
    s.todayPlan.reviewIds = ["r1", "r2"];
    const st = planStats(s);
    assert.equal(st.total, 22);
    assert.equal(st.newTotal, 20);
    assert.equal(st.reviewTotal, 2);
    assert.equal(st.done, 0);
    assert.equal(st.percent, 0);
    markDone(s, "r1");
    markDone(s, "r1");
    const st2 = planStats(s);
    assert.equal(st2.done, 1);
    assert.equal(st2.remainingReview, 1);
    assert.equal(isPlanFinished(s), false);
  });

  await t.test("批次先复习后新词，最多 20 个", () => {
    const s = freshState();
    buildTodayPlan(s, TODAY, "cet4_high");
    const words = BOOKS.cet4_high.words;
    s.todayPlan.reviewIds = [words[3].w];
    s.books.cet4_high = { [words[3].w]: { stage: 2, interval: 1, dueAt: TODAY, completedOn: "" } };
    const batch = buildBatch(s);
    assert.equal(batch.length, 20);
    assert.equal(batch[0].w, words[3].w);
    assert.equal(batch[0].kind, "review");
    assert.equal(batch[0].stage, 2, "复习词应按停留轮次进场");
    assert.equal(batch[1].kind, "new");
    assert.equal(batch[1].stage, 1);
  });

  await t.test("已完成词不再进批次", () => {
    const s = freshState();
    buildTodayPlan(s, TODAY, "cet4_high");
    const first = s.todayPlan.newIds[0];
    markDone(s, first);
    const batch = buildBatch(s, 5);
    assert.ok(!batch.some((x) => x.w === first));
  });

  await t.test("词书进度汇总", () => {
    const s = freshState();
    const words = BOOKS.cet4_high.words;
    s.books.cet4_high = {
      [words[0].w]: { interval: 21 },
      [words[1].w]: { interval: 1 }
    };
    const sum = bookSummary(s, "cet4_high");
    assert.equal(sum.total, words.length);
    assert.equal(sum.learned, 2);
    assert.equal(sum.mastered, 1);
    assert.equal(sum.percent, 1);
  });
});

/* ================= 会话队列 ================= */
test("三轮会话队列", async (t) => {
  function makeSession(items) {
    const store = {};
    return {
      store,
      s: createSession({
        items,
        today: TODAY,
        getProgress: (w) => store[w] || null,
        setProgress: (w, v) => { store[w] = v; }
      })
    };
  }

  await t.test("认识后晋级到下一轮并排到队尾", () => {
    const { s, store } = makeSession([
      { w: "a", kind: "new", stage: 1 },
      { w: "b", kind: "new", stage: 1 }
    ]);
    assert.equal(s.current().w, "a");
    s.answer("know", new Date("2026-12-10T09:00:05+08:00"));
    assert.equal(store.a.stage, 2);
    assert.deepEqual(s.queue.map((x) => x.w + x.stage), ["b1", "a2"]);
  });

  await t.test("第三轮认识算完成，不再回队", () => {
    const { s } = makeSession([{ w: "a", kind: "review", stage: 3 }]);
    const r = s.answer("know", new Date("2026-12-10T09:00:05+08:00"));
    assert.equal(r.completedNow, true);
    assert.deepEqual(s.completed, ["a"]);
    assert.equal(s.queue.length, 0);
    assert.equal(s.finished(), true);
  });

  await t.test("模糊留在原轮次", () => {
    const { s } = makeSession([
      { w: "a", kind: "review", stage: 2 },
      { w: "b", kind: "new", stage: 1 }
    ]);
    s.answer("fuzzy", new Date("2026-12-10T09:00:05+08:00"));
    assert.deepEqual(s.queue.map((x) => x.w + x.stage), ["b1", "a2"]);
  });

  await t.test("不认识打回第一轮", () => {
    const { s, store } = makeSession([
      { w: "a", kind: "review", stage: 3 },
      { w: "b", kind: "new", stage: 1 }
    ]);
    s.answer("no", new Date("2026-12-10T09:00:05+08:00"));
    assert.equal(store.a.stage, 1);
    assert.equal(store.a.wrongCount, 1);
    assert.deepEqual(s.queue.map((x) => x.w + x.stage), ["b1", "a1"]);
  });

  await t.test("三个词全认识需九次作答", () => {
    const { s } = makeSession([
      { w: "a", kind: "new", stage: 1 },
      { w: "b", kind: "new", stage: 1 },
      { w: "c", kind: "new", stage: 1 }
    ]);
    let n = 0;
    while (!s.finished() && n < 100) {
      s.answer("know", new Date("2026-12-10T09:00:05+08:00"));
      n += 1;
    }
    assert.equal(n, 9);
    assert.deepEqual(s.completed.sort(), ["a", "b", "c"]);
    assert.equal(s.accuracy(), 100);
  });

  await t.test("回忆时长被记录", () => {
    const { s, store } = makeSession([{ w: "a", kind: "new", stage: 1 }]);
    s.markShown(new Date("2026-12-10T09:00:00+08:00").getTime());
    s.answer("fuzzy", new Date("2026-12-10T09:00:04+08:00"));
    assert.equal(store.a.recentMs, 4000);
  });

  await t.test("空队列作答返回 null", () => {
    const { s } = makeSession([]);
    assert.equal(s.current(), null);
    assert.equal(s.answer("know"), null);
    assert.equal(s.finished(), true);
  });
});