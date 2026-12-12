import test from "node:test";
import assert from "node:assert/strict";
import { renderHome, renderStudy, renderSummary, renderLibrary, renderList, renderConfirmModal } from "../web/js/render.js";
import { defaultState, ensureShape, entryKey, todayKey } from "../web/js/state.js";
import { buildTodayPlan, planStats, bookSummary } from "../web/js/plan.js";
import { getBook, BOOKS } from "../web/js/data/index.js";

const TODAY = "2026-12-10";
const NOW = "2026-12-10T09:00:00+08:00";

function ctx(overrides) {
  const state = ensureShape(defaultState(NOW));
  const plan = buildTodayPlan(state, TODAY, "cet4_high");
  return {
    state,
    plan,
    stats: planStats(state),
    summary: bookSummary(state, "cet4_high"),
    book: getBook("cet4_high"),
    store: { online: true, dataPath: "D:\\背单词\\data.json", lastSavedAt: new Date(2026, 11, 10, 14, 32), saveError: null },
    today: TODAY,
    wrongCount: 0,
    starCount: 0,
    ...overrides
  };
}

/* ================= 首页 ================= */
test("首页结构", async (t) => {
  await t.test("展示今日新词、待复习、已完成", () => {
    const c = ctx();
    c.state.todayPlan.reviewIds = ["a", "b"];
    c.stats = planStats(c.state);
    const html = renderHome(c);
    assert.match(html, /今日新词/);
    assert.match(html, /待复习/);
    assert.match(html, /已完成/);
    assert.match(html, /<b>20<\/b>/);
    assert.match(html, /<b>2<\/b>/);
    assert.match(html, /开始学习/);
  });

  await t.test("显示词书名、数据路径与保存状态", () => {
    const html = renderHome(ctx());
    assert.match(html, /四级高频词/);
    assert.match(html, /data\.json/);
    assert.match(html, /已保存 14:32/);
  });

  await t.test("任务完成后切换文案与按钮", () => {
    const c = ctx();
    c.state.todayPlan.done = [...c.state.todayPlan.newIds];
    c.stats = planStats(c.state);
    const html = renderHome(c);
    assert.match(html, /今天的任务完成了/);
    assert.match(html, /再多背 10 个/);
    assert.match(html, /去错词本/);
  });

  await t.test("错词本与收藏数量", () => {
    const html = renderHome(ctx({ wrongCount: 7, starCount: 3 }));
    assert.match(html, /共 7 个词/);
    assert.match(html, /共 3 个词/);
  });
});

/* ================= 学习卡 ================= */
test("三轮卡面", async (t) => {
  const word = BOOKS.cet4_high.words[0];

  await t.test("第一轮信息全给，没有翻面按钮", () => {
    const html = renderStudy({
      session: { total: 5, remaining: 5 }, stage: 1, flipped: false, word,
      progressText: "第 1 / 5 个", pct: 0
    });
    assert.ok(html.includes(word.w), "应含英文");
    assert.ok(html.includes(word.p), "应含音标");
    assert.ok(html.includes(word.cn), "应含释义");
    assert.ok(html.includes(word.ex), "应含例句");
    assert.ok(html.includes(word.col[0]), "应含搭配");
    assert.ok(!html.includes('data-act="flip"'), "第一轮不应有翻面");
    assert.match(html, /第一轮 · 理解/);
  });

  await t.test("第二轮未翻面只露英文和音标", () => {
    const html = renderStudy({
      session: { total: 5, remaining: 4 }, stage: 2, flipped: false, word,
      progressText: "第 2 / 5 个", pct: 20
    });
    assert.ok(html.includes(word.w));
    assert.ok(html.includes(word.p));
    assert.ok(!html.includes(word.cn), "未翻面不应出现释义");
    assert.ok(!html.includes(word.ex), "未翻面不应出现例句");
    assert.match(html, /看答案/);
    assert.match(html, /第二轮 · 回忆中文/);
  });

  await t.test("第二轮翻面后给释义与例句", () => {
    const html = renderStudy({
      session: { total: 5, remaining: 4 }, stage: 2, flipped: true, word,
      progressText: "第 2 / 5 个", pct: 20
    });
    assert.ok(html.includes(word.cn));
    assert.ok(html.includes(word.ex));
    assert.ok(!html.includes('data-act="flip"'));
  });

  await t.test("第三轮未翻面只露中文", () => {
    const html = renderStudy({
      session: { total: 5, remaining: 3 }, stage: 3, flipped: false, word,
      progressText: "第 3 / 5 个", pct: 40
    });
    assert.ok(html.includes(word.cn));
    assert.ok(!html.includes(">" + word.w + "<"), "未翻面不应露出英文拼写");
    assert.match(html, /第三轮 · 回忆拼写/);
  });

  await t.test("第三轮翻面带字母块", () => {
    const html = renderStudy({
      session: { total: 5, remaining: 3 }, stage: 3, flipped: true, word,
      progressText: "第 3 / 5 个", pct: 40
    });
    assert.ok(html.includes(word.w));
    const letters = word.w.split("").map((c) => "<b>" + c + "</b>").join("");
    assert.ok(html.includes(letters), "应有逐字母方块");
  });

  await t.test("未翻面时反馈按钮不可用", () => {
    const html = renderStudy({
      session: { total: 5, remaining: 4 }, stage: 2, flipped: false, word,
      progressText: "第 2 / 5 个", pct: 20
    });
    assert.match(html, /data-act="fb-know">认识/);
    assert.ok(/class="btn b3 dim"/.test(html), "应带 dim 使按钮失效");
  });
});

/* ================= 结算 ================= */
test("结算页", async (t) => {
  const session = {
    completed: ["a", "b", "c"],
    log: { know: 7, fuzzy: 1, no: 2 },
    accuracy() { return 70; }
  };

  await t.test("六项统计与用时", () => {
    const html = renderSummary({ session, seconds: 252, isSpecial: false });
    assert.match(html, /完成词数/);
    assert.match(html, /70%/);
    assert.match(html, /4 分 12 秒/);
    assert.match(html, /再来一组/);
    assert.match(html, /去错词本看看/);
    assert.match(html, /回首页/);
  });

  await t.test("有错词时给出加练提醒", () => {
    const html = renderSummary({ session, seconds: 100, isSpecial: false });
    assert.match(html, /2 个词记错了/);
  });

  await t.test("无错词时不提醒", () => {
    const html = renderSummary({
      session: { completed: ["a"], log: { know: 3, fuzzy: 0, no: 0 }, accuracy() { return 100; } },
      seconds: 30,
      isSpecial: false
    });
    assert.ok(!html.includes("记错了"));
  });

  await t.test("专项背诵不计入新学", () => {
    const html = renderSummary({ session, seconds: 60, isSpecial: true });
    assert.match(html, /<b>0<\/b><span>新学<\/span>/);
    assert.match(html, /<b>3<\/b><span>复习<\/span>/);
  });
});

/* ================= 词书页 ================= */
test("词书与计划页", async (t) => {
  const state = ensureShape(defaultState(NOW));
  const books = ["cet4_high", "cet6_high", "cet_core"].map((id) => bookSummary(state, id));

  await t.test("三本书都在，当前书带使用中", () => {
    const html = renderLibrary({ state, books });
    assert.match(html, /四级高频词/);
    assert.match(html, /六级高频词/);
    assert.match(html, /四六级核心必考/);
    assert.match(html, /使用中/);
    assert.equal((html.match(/data-act="switch-book"/g) || []).length, 3);
  });

  await t.test("每日数量三档与自定义输入", () => {
    const html = renderLibrary({ state, books });
    assert.match(html, /data-n="20"/);
    assert.match(html, /data-n="50"/);
    assert.match(html, /data-n="100"/);
    assert.match(html, /自定义/);
    assert.match(html, /修改后从明天算起/);
  });

  await t.test("危险操作需要输入重置", () => {
    const html = renderLibrary({ state, books });
    assert.match(html, /重置当前词书/);
    assert.match(html, /清空全部记录/);
  });
});

/* ================= 列表 ================= */
test("错词本与收藏列表", async (t) => {
  const rows = [
    { key: "cet4_high::abandon", book: "cet4_high", w: "abandon", p: "/əˈbændən/", cn: "放弃", wrongCount: 3, stageText: "复习中", recent: "", star: true }
  ];

  await t.test("有数据时渲染行", () => {
    const html = renderList({ rows, kind: "wrong", query: "", sort: "count", selected: new Set() });
    assert.match(html, /abandon/);
    assert.match(html, /错 3 次/);
    assert.match(html, /data-act="dictate-one"/);
    assert.match(html, /默写/);
    assert.match(html, /★/);
  });

  await t.test("选中后出现默写条", () => {
    const html = renderList({ rows, kind: "wrong", query: "", sort: "count", selected: new Set(["cet4_high::abandon"]) });
    assert.match(html, /已选 1 个/);
    assert.match(html, /默写所选/);
    assert.match(html, /背所选/);
  });

  await t.test("有列表就出现全选按钮，全选后文案变成取消全选", () => {
    const none = renderList({ rows, kind: "wrong", query: "", sort: "count", selected: new Set() });
    assert.match(none, /data-act="select-all"/);
    assert.match(none, />全选</);

    const all = renderList({ rows, kind: "wrong", query: "", sort: "count", selected: new Set(["cet4_high::abandon"]) });
    assert.match(all, />取消全选</);
  });

  await t.test("空状态文案", () => {
    const wrong = renderList({ rows: [], kind: "wrong", query: "", sort: "count", selected: new Set() });
    assert.match(wrong, /还没有错词/);
    const fav = renderList({ rows: [], kind: "fav", query: "", sort: "alpha", selected: new Set() });
    assert.match(fav, /还没收藏单词/);
  });
});

/* ================= 弹窗 ================= */
test("确认弹窗", async (t) => {
  await t.test("需要输入确认词时给出输入框", () => {
    const html = renderConfirmModal({ title: "重置？", text: "不可撤销", word: "重置", okText: "重置" });
    assert.match(html, /重置？/);
    assert.match(html, /confirmInput/);
    assert.match(html, /不可撤销/);
  });
});