import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { EDGE, W, CN, sleep, withApp, pickZhSlice } from "./e2e-helper.mjs";

const typeInto = (id, text) => `(function(){
  const i = document.querySelector('#${id}');
  i.focus();
  i.value = ${JSON.stringify(text)};
  i.dispatchEvent(new Event('input',{bubbles:true}));
  return true;
})()`;

const pressEnter = `document.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true}))`;

test("错词本与收藏：中文搜索", async (t) => {
  if (!fs.existsSync(EDGE)) {
    t.skip("本机没有 Edge，跳过端到端测试");
    return;
  }
  const { cdp } = await withApp(t);
  const { slice, expected } = pickZhSlice();

  await t.test("输入中文释义能筛出对应的词", async () => {
    await cdp.evaluate("location.hash='wrong'; true");
    await cdp.waitFor('document.querySelectorAll(".item").length===4', 6000);

    await cdp.evaluate(`(function(){
      const i = document.querySelector('#searchInput');
      i.focus();
      i.value = '${slice}';
      i.dispatchEvent(new Event('input',{bubbles:true}));
      return true;
    })()`);
    await sleep(300);
    const n = await cdp.evaluate("document.querySelectorAll('.item').length");
    assert.equal(n, expected, "搜「" + slice + "」应只剩 " + expected + " 个");
    const word = await cdp.evaluate("document.querySelector('.item .w b').innerText");
    assert.equal(word, W[0]);
  });

  await t.test("输入过程中输入框节点不被替换（输入法拼写不被打断）", async () => {
    const same = await cdp.evaluate(`(function(){
      const before = document.querySelector('#searchInput');
      window.__before = before;
      before.value = '${CN[1].slice(0, 2)}';
      before.dispatchEvent(new Event('input',{bubbles:true}));
      return document.querySelector('#searchInput') === window.__before;
    })()`);
    assert.equal(same, true, "输入后 #searchInput 应是同一个 DOM 节点");
    const focused = await cdp.evaluate("document.activeElement && document.activeElement.id");
    assert.equal(focused, "searchInput", "输入框应保持焦点");
  });

  await t.test("拼音未上屏（isComposing）时先不过滤，上屏后再过滤", async () => {
    await cdp.evaluate(`(function(){
      const i = document.querySelector('#searchInput');
      i.value = '';
      i.dispatchEvent(new Event('input',{bubbles:true}));
      return true;
    })()`);
    await sleep(200);
    const before = await cdp.evaluate("document.querySelectorAll('.item').length");
    assert.equal(before, 4);

    await cdp.evaluate(`(function(){
      const i = document.querySelector('#searchInput');
      i.value = '${slice}';
      i.dispatchEvent(new InputEvent('input',{bubbles:true,isComposing:true,data:'${slice}'}));
      return true;
    })()`);
    await sleep(250);
    const during = await cdp.evaluate("document.querySelectorAll('.item').length");
    assert.equal(during, 4, "拼写中不应过滤，避免候选被打断");

    await cdp.evaluate(`(function(){
      const i = document.querySelector('#searchInput');
      i.dispatchEvent(new CompositionEvent('compositionend',{bubbles:true,data:'${slice}'}));
      return true;
    })()`);
    await sleep(300);
    const after = await cdp.evaluate("document.querySelectorAll('.item').length");
    assert.equal(after, expected, "上屏后应立即按中文过滤");
  });
});

test("收藏与错词本：单词默写", async (t) => {
  if (!fs.existsSync(EDGE)) {
    t.skip("本机没有 Edge，跳过端到端测试");
    return;
  }
  const { cdp, dataPath } = await withApp(t, {
    starred: ["cet4_high::" + W[0], "cet4_high::" + W[3]]
  });

  await t.test("收藏里点「默写」，只显示中文不给英文", async () => {
    await cdp.evaluate("location.hash='fav'; true");
    await cdp.waitFor("document.querySelectorAll('.item').length===2", 6000);

    const btn = '.item [data-act="dictate-one"][data-key="cet4_high::' + W[3] + '"]';
    await cdp.evaluate(`document.querySelector('${btn}').click(); true`);
    await cdp.waitFor('!!document.querySelector("#dictInput")', 5000);

    const cn = await cdp.evaluate("document.querySelector('.qcard .cn.big').innerText");
    assert.equal(cn, CN[3], "卡片上应显示这个中文释义");
    const wordShown = await cdp.evaluate("!!document.querySelector('.qcard .word')");
    assert.equal(wordShown, false, "默写时不能把英文单词露出来");
    const focused = await cdp.evaluate("document.activeElement && document.activeElement.id");
    assert.equal(focused, "dictInput", "输入框应自动获得焦点");
  });

  await t.test("拼错：亮出正确拼写，并记进错词本", async () => {
    await cdp.evaluate(typeInto("dictInput", "zzzz"));
    await cdp.evaluate("document.querySelector('[data-act=\"dict-submit\"]').click(); true");
    await sleep(300);

    const word = await cdp.evaluate("document.querySelector('.qcard .word').innerText");
    assert.equal(word, W[3], "应显示正确拼写");
    const hint = await cdp.evaluate("document.querySelector('.qcard .hint').innerText");
    assert.match(hint, /正确拼写/);

    const saved = JSON.parse(fs.readFileSync(dataPath, "utf8"));
    assert.ok(saved.wrongBook.includes("cet4_high::" + W[3]), "默写错的词应进错词本");
  });

  await t.test("回车进入下一个，拼错的词会再补问一次", async () => {
    await cdp.evaluate(pressEnter);
    await cdp.waitFor('!!document.querySelector("#dictInput")', 4000);
    const meta = await cdp.evaluate("document.querySelector('.study-top .meta').innerText");
    assert.match(meta, /第 1 \/ 1 个/);
  });

  await t.test("拼对后结算，显示正确率", async () => {
    await cdp.evaluate(typeInto("dictInput", "  " + W[3].toUpperCase() + "  "));
    await cdp.evaluate(pressEnter);
    await cdp.waitFor("!!document.querySelector('[data-act=\"dict-again\"]')", 5000);
    const text = await cdp.evaluate("document.querySelector('#main').innerText");
    assert.match(text, /默写完了/);
    assert.match(text, /50%/, "1 对 1 错，正确率应为 50%");
  });

  await t.test("默写不影响今日任务进度", async () => {
    await sleep(500);
    const saved = JSON.parse(fs.readFileSync(dataPath, "utf8"));
    const done = saved.todayPlan ? saved.todayPlan.done.length : 0;
    assert.equal(done, 0, "默写不应改动 todayPlan.done");
  });

  await t.test("退出后回到收藏页", async () => {
    await cdp.evaluate("document.querySelector('[data-act=\"dict-exit\"]').click(); true");
    await cdp.waitFor('document.querySelectorAll(".item").length===2', 5000);
    const hash = await cdp.evaluate("location.hash");
    assert.equal(hash, "#fav");
  });

  await t.test("选中多个词可以「默写所选」", async () => {
    await cdp.evaluate("location.hash='wrong'; true");
    await cdp.waitFor('document.querySelectorAll(".item").length===4', 6000);
    await cdp.evaluate(`(function(){
      const chks = document.querySelectorAll('.item .chk');
      chks[0].click(); chks[1].click();
      return true;
    })()`);
    await sleep(250);
    await cdp.evaluate("document.querySelector('[data-act=\"dictate-selected\"]').click(); true");
    await cdp.waitFor('!!document.querySelector("#dictInput")', 5000);
    const meta = await cdp.evaluate("document.querySelector('.study-top .meta').innerText");
    assert.match(meta, /第 1 \/ 2 个/);
  });
});

test("错词本与收藏：全选", async (t) => {
  if (!fs.existsSync(EDGE)) {
    t.skip("本机没有 Edge，跳过端到端测试");
    return;
  }
  const { cdp } = await withApp(t);
  const { slice } = pickZhSlice();

  await t.test("点全选一次选中全部，再点一次全部取消", async () => {
    await cdp.evaluate("location.hash='wrong'; true");
    await cdp.waitFor('document.querySelectorAll(".item").length===4', 6000);

    await cdp.evaluate("document.querySelector('[data-act=\"select-all\"]').click(); true");
    await sleep(200);
    let bar = await cdp.evaluate("document.querySelector('.selbar').innerText");
    assert.match(bar, /已选 4 个/);
    let on = await cdp.evaluate("document.querySelectorAll('.item .chk.on').length");
    assert.equal(on, 4);
    let label = await cdp.evaluate("document.querySelector('#selAllBtn').innerText");
    assert.equal(label, "取消全选");

    await cdp.evaluate("document.querySelector('[data-act=\"select-all\"]').click(); true");
    await sleep(200);
    on = await cdp.evaluate("document.querySelectorAll('.item .chk.on').length");
    assert.equal(on, 0);
    label = await cdp.evaluate("document.querySelector('#selAllBtn').innerText");
    assert.equal(label, "全选");
  });

  await t.test("全选只选当前搜索出来的词", async () => {
    await cdp.evaluate(`(function(){
      const i = document.querySelector('#searchInput');
      i.value = '${slice}';
      i.dispatchEvent(new Event('input',{bubbles:true}));
      return true;
    })()`);
    await sleep(300);
    assert.equal(await cdp.evaluate("document.querySelectorAll('.item').length"), 1);

    await cdp.evaluate("document.querySelector('[data-act=\"select-all\"]').click(); true");
    await sleep(200);
    const bar = await cdp.evaluate("document.querySelector('.selbar').innerText");
    assert.match(bar, /已选 1 个/, "筛选后全选只应选中筛选出来的那一个");
  });

  await t.test("清空搜索后已选数量不丢", async () => {
    await cdp.evaluate(`(function(){
      const i = document.querySelector('#searchInput');
      i.value = '';
      i.dispatchEvent(new Event('input',{bubbles:true}));
      return true;
    })()`);
    await sleep(300);
    const bar = await cdp.evaluate("document.querySelector('.selbar').innerText");
    assert.match(bar, /已选 1 个/);
    const on = await cdp.evaluate("document.querySelectorAll('.item .chk.on').length");
    assert.equal(on, 1, "恢复全部列表后，之前选中的那个词仍应是勾选状态");
  });
});

test("学习卡：20 秒倒计时与自动跳过", async (t) => {
  if (!fs.existsSync(EDGE)) {
    t.skip("本机没有 Edge，跳过端到端测试");
    return;
  }
  const { cdp, dataPath } = await withApp(t);

  await t.test("卡片上能看见倒计时，并且在走", async () => {
    await cdp.evaluate("document.querySelector('[data-act=\"start-study\"]').click(); true");
    await cdp.waitFor('!!document.querySelector("#studyTimer")', 8000);

    const first = await cdp.evaluate("document.querySelector('#studyTimer').innerText");
    assert.equal(first, "20", "刚开始应是 20 秒");
    await sleep(3000);
    const later = Number(await cdp.evaluate("document.querySelector('#studyTimer').innerText"));
    assert.ok(later <= 17 && later >= 14, "3 秒后应剩 14~17 秒，实际 " + later);
  });

  await t.test("20 秒到自动跳到下一个，并提示原因", async () => {
    const before = await cdp.evaluate("document.querySelector('.qcard').innerText");
    const changed = await cdp.waitFor(
      `document.querySelector('.qcard').innerText !== ${JSON.stringify(before)}`,
      26000
    );
    assert.ok(changed, "超过 20 秒应自动换到下一张卡");
    const toast = await cdp.evaluate("document.querySelector('#toast').innerText");
    assert.match(toast, /秒到/);
    assert.match(toast, /模糊/);

    const shown = await cdp.evaluate("!!document.querySelector('#studyTimer')");
    assert.equal(shown, true, "新卡应重新开始计时");
  });

  await t.test("超时按「模糊」记账：间隔压到 1 天，轮次不变", async () => {
    await sleep(600);
    const saved = JSON.parse(fs.readFileSync(dataPath, "utf8"));
    const pr = saved.books.cet4_high[W[0]];
    assert.equal(pr.stage, 2, "模糊不应改变轮次");
    assert.equal(pr.interval, 1);
    assert.notEqual(pr.dueAt, new Date().toISOString().slice(0, 10), "应改到明天再复习");
  });

  await t.test("翻面后不再计时，不会把人从答案上赶走", async () => {
    const btn = await cdp.evaluate("!!document.querySelector('[data-act=\"flip\"]')");
    if (btn) {
      await cdp.evaluate("document.querySelector('[data-act=\"flip\"]').click(); true");
    }
    await sleep(400);
    const hasTimer = await cdp.evaluate("!!document.querySelector('#studyTimer')");
    assert.equal(hasTimer, false, "翻面后不应再显示倒计时");

    const card = await cdp.evaluate("document.querySelector('.qcard').innerText");
    await sleep(3000);
    const same = await cdp.evaluate("document.querySelector('.qcard').innerText");
    assert.equal(same, card, "翻面后应停在这张卡上，不再自动跳");
  });
});

test("学习页：上一个（撤销作答）", async (t) => {
  if (!fs.existsSync(EDGE)) {
    t.skip("本机没有 Edge，跳过端到端测试");
    return;
  }
  const { cdp, dataPath } = await withApp(t, { wrongBook: [] });

  await t.test("还没作答时「上一个」是灰的", async () => {
    await cdp.evaluate("document.querySelector('[data-act=\"start-study\"]').click(); true");
    await cdp.waitFor('!!document.querySelector("[data-act=\\"undo\\"]")', 8000);
    const dim = await cdp.evaluate("document.querySelector('[data-act=\"undo\"]').classList.contains('dim')");
    assert.equal(dim, true, "没有可撤销的操作时应置灰");
  });

  await t.test("答「不认识」后能退回：卡片、进度、错词本、今日已完成全部还原", async () => {
    await cdp.evaluate("document.querySelector('[data-act=\"flip\"]').click(); true");
    await sleep(300);
    await cdp.evaluate("document.querySelector('[data-act=\"fb-no\"]').click(); true");
    await sleep(700);

    let saved = JSON.parse(fs.readFileSync(dataPath, "utf8"));
    assert.equal(saved.books.cet4_high[W[0]].stage, 1, "不认识应打回第一轮");
    assert.equal(saved.books.cet4_high[W[0]].wrongCount, 3);
    assert.ok(saved.wrongBook.includes("cet4_high::" + W[0]), "应记进错词本");
    const nextCardText = await cdp.evaluate("document.querySelector('.qcard').innerText");
    assert.ok(!nextCardText.includes(W[0]), "应换到下一张卡，不再停在 " + W[0]);

    await cdp.evaluate("document.querySelector('[data-act=\"undo\"]').click(); true");
    await sleep(700);

    const back = await cdp.evaluate("document.querySelector('.qcard .word').innerText");
    assert.equal(back, W[0], "撤销后回到刚才那张卡");
    const stage = await cdp.evaluate("document.querySelector('.study-top .stage').innerText");
    assert.match(stage, /第二轮/);

    saved = JSON.parse(fs.readFileSync(dataPath, "utf8"));
    assert.equal(saved.books.cet4_high[W[0]].stage, 2, "轮次应退回");
    assert.equal(saved.books.cet4_high[W[0]].interval, 1, "间隔应退回");
    assert.equal(saved.books.cet4_high[W[0]].wrongCount, 2, "错误次数应退回");
    assert.ok(!saved.wrongBook.includes("cet4_high::" + W[0]), "错词本里那条应被撤掉");
    assert.equal(saved.todayPlan ? saved.todayPlan.done.length : 0, 0, "今日已完成不应留下痕迹");
  });

  await t.test("撤销只能退一步，再点提示没有可返回的", async () => {
    const dim = await cdp.evaluate("document.querySelector('[data-act=\"undo\"]').classList.contains('dim')");
    assert.equal(dim, true, "撤销之后按钮应重新置灰");
  });
});

test("学习页：结算页也能撤销最后一张", async (t) => {
  if (!fs.existsSync(EDGE)) {
    t.skip("本机没有 Edge，跳过端到端测试");
    return;
  }
  const { cdp, dataPath } = await withApp(t, {
    settings: { currentBook: "cet4_high", dailyNew: 1 },
    books: {},
    wrongBook: [],
    starred: []
  });

  await t.test("背完一个词进结算页，然后撤销回到这张卡", async () => {
    await cdp.evaluate("document.querySelector('[data-act=\"start-study\"]').click(); true");
    await cdp.waitFor('!!document.querySelector(".qcard")', 8000);

    for (let i = 0; i < 3; i += 1) {
      if (await cdp.evaluate("!!document.querySelector('[data-act=\"flip\"]')")) {
        await cdp.evaluate("document.querySelector('[data-act=\"flip\"]').click(); true");
        await sleep(150);
      }
      await cdp.evaluate("document.querySelector('[data-act=\"fb-know\"]').click(); true");
      await sleep(250);
    }
    await cdp.waitFor("!!document.querySelector('[data-act=\"again\"]')", 6000);
    const summary = await cdp.evaluate("document.querySelector('#main').innerText");
    assert.match(summary, /背完了/);

    const hasUndo = await cdp.evaluate("!!document.querySelector('[data-act=\"undo\"]')");
    assert.equal(hasUndo, true, "结算页应给出撤销入口");

    await cdp.evaluate("document.dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowLeft',bubbles:true}))");
    await sleep(600);
    const hash = await cdp.evaluate("location.hash");
    assert.equal(hash, "#study", "撤销后应回到学习页");
    const stage = await cdp.evaluate("document.querySelector('.study-top .stage').innerText");
    assert.match(stage, /第三轮/, "应退回这张卡的第三轮");
    const cn = await cdp.evaluate("document.querySelector('.qcard .cn').innerText");
    assert.ok(cn.includes(CN[0].slice(0, 4)), "卡片应是这个词：" + cn);

    await sleep(400);
    const saved = JSON.parse(fs.readFileSync(dataPath, "utf8"));
    assert.ok(saved.books.cet4_high[W[0]], "进度应退回到还没掌握的状态");
    assert.notEqual(saved.books.cet4_high[W[0]].interval, 1, "最后一步应被撤销");
  });
});