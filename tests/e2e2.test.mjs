import test from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { BOOKS } from "../web/js/data/index.js";
import { todayKey } from "../web/js/state.js";

const PS = "C:\\Windows\\System32\\WindowsPowerShell\\v1.0\\powershell.exe";
const EDGE = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const ROOT = path.resolve(import.meta.dirname, "..");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const TODAY = todayKey();
const W = BOOKS.cet4_high.words.slice(0, 3).map((x) => x.w);

async function startServer(port, dataPath) {
  const proc = spawn(PS, [
    "-NoProfile", "-ExecutionPolicy", "Bypass",
    "-File", path.join(ROOT, "server.ps1"),
    "-Root", ROOT, "-DataPath", dataPath,
    "-Port", String(port), "-NoBrowser", "-IdleSeconds", "180"
  ], { cwd: ROOT });
  let out = "";
  const t0 = Date.now();
  proc.stdout.on("data", (d) => { out += d.toString(); });
  while (!/READY/.test(out)) {
    if (Date.now() - t0 > 20000) throw new Error("server start timeout");
    await sleep(120);
  }
  return proc;
}

async function launchBrowser(port, profile, url) {
  const proc = spawn(EDGE, [
    "--headless=new", "--disable-gpu", "--no-first-run", "--no-default-browser-check",
    "--user-data-dir=" + profile, "--remote-debugging-port=" + port, url
  ], { stdio: "ignore" });
  let target = null;
  const t0 = Date.now();
  while (!target) {
    if (Date.now() - t0 > 25000) throw new Error("devtools not ready");
    await sleep(200);
    try {
      const list = await (await fetch("http://127.0.0.1:" + port + "/json/list")).json();
      target = list.find((x) => x.type === "page" && String(x.url).includes("127.0.0.1"));
    } catch (_) { /* retry */ }
  }
  return { proc, target };
}

async function connect(wsUrl) {
  const ws = new WebSocket(wsUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = () => rej(new Error("ws error")); });
  let seq = 0;
  const pending = new Map();
  ws.onmessage = (ev) => {
    const m = JSON.parse(ev.data);
    if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
  };
  const send = (method, params) => new Promise((res) => {
    const id = ++seq;
    pending.set(id, res);
    ws.send(JSON.stringify({ id, method, params: params || {} }));
  });
  const evaluate = async (expression) => {
    const r = await send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true });
    if (r.result && r.result.exceptionDetails) throw new Error("页面异常：" + JSON.stringify(r.result.exceptionDetails));
    return r.result && r.result.result ? r.result.result.value : undefined;
  };
  const waitFor = async (expr, timeout) => {
    const t0 = Date.now();
    while (Date.now() - t0 < (timeout || 8000)) {
      if (await evaluate(expr)) return true;
      await sleep(120);
    }
    return false;
  };
  return { ws, send, evaluate, waitFor };
}

test("收藏、专项背诵、搜索与重置", async (t) => {
  if (!fs.existsSync(EDGE)) {
    t.skip("本机没有 Edge，跳过端到端测试");
    return;
  }

  const httpPort = 19300 + Math.floor(Math.random() * 40);
  const cdpPort = 19400 + Math.floor(Math.random() * 40);
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "bd-e2e2-"));
  const dataPath = path.join(tmp, "data.json");

  const seeded = {
    version: 1,
    savedAt: new Date().toISOString(),
    settings: { currentBook: "cet4_high", dailyNew: 2 },
    books: {
      cet4_high: {
        [W[0]]: { stage: 2, interval: 1, dueAt: TODAY, wrongCount: 2, lastSeenAt: "", recentMs: 0, learnedAt: TODAY, completedOn: "" },
        [W[1]]: { stage: 3, interval: 1, dueAt: TODAY, wrongCount: 1, lastSeenAt: "", recentMs: 0, learnedAt: TODAY, completedOn: "" }
      }
    },
    wrongBook: ["cet4_high::" + W[0], "cet4_high::" + W[1], "cet4_high::" + W[2]],
    starred: ["cet4_high::" + W[0]],
    todayPlan: null,
    history: { sessions: 0, reviews: 0, learned: 0 }
  };
  fs.writeFileSync(dataPath, JSON.stringify(seeded), "utf8");

  const server = await startServer(httpPort, dataPath);
  const browser = await launchBrowser(cdpPort, path.join(tmp, "profile"), "http://127.0.0.1:" + httpPort + "/");
  const cdp = await connect(browser.target.webSocketDebuggerUrl);

  t.after(() => {
    try { cdp.ws.close(); } catch (_) { }
    try { browser.proc.kill(); } catch (_) { }
    try { server.kill(); } catch (_) { }
    try { fs.rmSync(tmp, { recursive: true, force: true }); } catch (_) { }
  });

  await cdp.waitFor('!!document.querySelector(\'[data-act="start-study"]\')', 15000);

  await t.test("到期复习词排在新词前面", async () => {
    const text = await cdp.evaluate("document.querySelector('#main').innerText");
    assert.match(text, /待复习/);
    await cdp.evaluate("document.querySelector('[data-act=\"start-study\"]').click(); true");
    await cdp.waitFor('!!document.querySelector(".qcard")', 5000);
    const word = await cdp.evaluate("document.querySelector('.qcard .word').innerText");
    assert.equal(word, W[0], "第一个应是到期复习词 " + W[0]);
  });

  await t.test("学习时点星星收藏，再点取消", async () => {
    await cdp.evaluate("document.querySelector('[data-act=\"star-current\"]').click(); true");
    await sleep(500);
    let saved = JSON.parse(fs.readFileSync(dataPath, "utf8"));
    assert.ok(!saved.starred.includes("cet4_high::" + W[0]), "应取消原有收藏");
    await cdp.evaluate("document.querySelector('[data-act=\"star-current\"]').click(); true");
    await sleep(500);
    saved = JSON.parse(fs.readFileSync(dataPath, "utf8"));
    assert.ok(saved.starred.includes("cet4_high::" + W[0]), "应重新收藏");
  });

  await t.test("退出后收藏页能看到这个词", async () => {
    await cdp.evaluate("document.querySelector('[data-act=\"exit-study\"]').click(); true");
    await sleep(400);
    await cdp.evaluate("location.hash='fav'; true");
    await sleep(500);
    const text = await cdp.evaluate("document.querySelector('#main').innerText");
    assert.match(text, /收藏/);
    assert.ok(text.includes(W[0]));
  });

  await t.test("错词本勾选两个词发起点专项背诵", async () => {
    await cdp.evaluate("location.hash='wrong'; true");
    await sleep(500);
    await cdp.evaluate(`(function(){
      const chks = document.querySelectorAll('.item .chk');
      chks[0].click(); chks[1].click();
      return true;
    })()`);
    await sleep(300);
    const bar = await cdp.evaluate("document.querySelector('.selbar').innerText");
    assert.match(bar, /已选 2 个/);
    await cdp.evaluate("document.querySelector('[data-act=\"study-selected\"]').click(); true");
    await cdp.waitFor('!!document.querySelector(".qcard")', 5000);
    const text = await cdp.evaluate("document.querySelector('#main').innerText");
    assert.match(text, /回忆/);
  });

  await t.test("专项背诵只背这两个词，且不影响今日已完成", async () => {
    const before = JSON.parse(fs.readFileSync(dataPath, "utf8"));
    const doneBefore = before.todayPlan ? before.todayPlan.done.length : 0;

    let guard = 0;
    while (guard < 30) {
      if (await cdp.evaluate('!!document.querySelector(\'[data-act="again"]\')')) break;
      if (await cdp.evaluate('!!document.querySelector(\'[data-act="flip"]\')')) {
        await cdp.evaluate("document.querySelector('[data-act=\"flip\"]').click(); true");
      }
      await cdp.evaluate("document.querySelector('[data-act=\"fb-know\"]').click(); true");
      await sleep(60);
      guard += 1;
    }
    assert.ok(guard < 30);
    const text = await cdp.evaluate("document.querySelector('#main').innerText");
    assert.match(text, /复习/);
    await sleep(600);
    const after = JSON.parse(fs.readFileSync(dataPath, "utf8"));
    const doneAfter = after.todayPlan ? after.todayPlan.done.length : 0;
    assert.equal(doneAfter, doneBefore, "专项背诵不应改动今日任务进度");
  });

  await t.test("错词本可以搜索", async () => {
    await cdp.evaluate("location.hash='wrong'; true");
    await sleep(500);
    const total = await cdp.evaluate("document.querySelectorAll('.item').length");
    assert.equal(total, 3);
    await cdp.evaluate(`(function(){
      const i = document.querySelector('#searchInput');
      i.value = '${W[0].slice(0, 3)}';
      i.dispatchEvent(new Event('input',{bubbles:true}));
      return true;
    })()`);
    await sleep(400);
    const filtered = await cdp.evaluate("document.querySelectorAll('.item').length");
    assert.ok(filtered >= 1 && filtered < 3, "搜索应缩小结果集，实际 " + filtered);
  });

  await t.test("重置输入错误文字时不会执行", async () => {
    await cdp.evaluate("location.hash='library'; true");
    await sleep(500);
    await cdp.evaluate("document.querySelector('[data-act=\"reset-book\"]').click(); true");
    await sleep(300);
    await cdp.evaluate(`(function(){
      const i = document.querySelector('#confirmInput');
      i.value = '取消';
      i.dispatchEvent(new Event('input',{bubbles:true}));
      return true;
    })()`);
    await cdp.evaluate("document.querySelector('[data-act=\"modal-ok\"]').click(); true");
    await sleep(400);
    const saved = JSON.parse(fs.readFileSync(dataPath, "utf8"));
    assert.ok(saved.books.cet4_high, "输入不正确时不应重置");
  });

  await t.test("输入「重置」后真正清空这本词书", async () => {
    await cdp.evaluate("document.querySelector('[data-act=\"reset-book\"]').click(); true");
    await sleep(300);
    await cdp.evaluate(`(function(){
      const i = document.querySelector('#confirmInput');
      i.value = '重置';
      i.dispatchEvent(new Event('input',{bubbles:true}));
      return true;
    })()`);
    await cdp.evaluate("document.querySelector('[data-act=\"modal-ok\"]').click(); true");
    await sleep(800);
    const saved = JSON.parse(fs.readFileSync(dataPath, "utf8"));
    assert.equal(saved.books.cet4_high, undefined, "这本书的进度应被清空");
    assert.equal(saved.wrongBook.length, 0, "错词本应清空");
    assert.equal(saved.starred.length, 0, "收藏应清空");
  });
});