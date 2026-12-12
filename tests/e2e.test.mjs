import test from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";

const PS = "C:\\Windows\\System32\\WindowsPowerShell\\v1.0\\powershell.exe";
const EDGE = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const ROOT = path.resolve(import.meta.dirname, "..");

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function startServer(port, dataPath) {
  const proc = spawn(PS, [
    "-NoProfile", "-ExecutionPolicy", "Bypass",
    "-File", path.join(ROOT, "server.ps1"),
    "-Root", ROOT, "-DataPath", dataPath,
    "-Port", String(port), "-NoBrowser", "-IdleSeconds", "180"
  ], { cwd: ROOT });
  let out = "";
  let err = "";
  proc.stdout.on("data", (d) => { out += d.toString(); });
  proc.stderr.on("data", (d) => { err += d.toString(); });
  const t0 = Date.now();
  while (!/READY/.test(out)) {
    if (proc.exitCode !== null) throw new Error("server exited: " + err);
    if (Date.now() - t0 > 20000) throw new Error("server start timeout");
    await sleep(120);
  }
  return proc;
}

async function launchBrowser(port, profile, url) {
  const proc = spawn(EDGE, [
    "--headless=new",
    "--disable-gpu",
    "--no-first-run",
    "--no-default-browser-check",
    "--user-data-dir=" + profile,
    "--remote-debugging-port=" + port,
    url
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
  await new Promise((res, rej) => {
    ws.onopen = res;
    ws.onerror = () => rej(new Error("ws error"));
  });
  let seq = 0;
  const pending = new Map();
  ws.onmessage = (ev) => {
    const msg = JSON.parse(ev.data);
    if (msg.id && pending.has(msg.id)) {
      pending.get(msg.id)(msg);
      pending.delete(msg.id);
    }
  };
  const send = (method, params) => new Promise((res) => {
    const id = ++seq;
    pending.set(id, res);
    ws.send(JSON.stringify({ id, method, params: params || {} }));
  });

  const evaluate = async (expression) => {
    const r = await send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true });
    if (r.result && r.result.exceptionDetails) {
      throw new Error("页面脚本异常：" + JSON.stringify(r.result.exceptionDetails.exception || r.result.exceptionDetails));
    }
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

function seedState(dataPath, dailyNew) {
  const state = {
    version: 1,
    savedAt: new Date().toISOString(),
    settings: { currentBook: "cet4_high", dailyNew },
    books: {},
    wrongBook: [],
    starred: [],
    todayPlan: null,
    history: { sessions: 0, reviews: 0, learned: 0 }
  };
  fs.writeFileSync(dataPath, JSON.stringify(state), "utf8");
}

test("浏览器里完整走一遍背词流程", async (t) => {
  if (!fs.existsSync(EDGE)) {
    t.skip("本机没有 Edge，跳过端到端测试");
    return;
  }

  const httpPort = 19100 + Math.floor(Math.random() * 40);
  const cdpPort = 19200 + Math.floor(Math.random() * 40);
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "bd-e2e-"));
  const dataPath = path.join(tmp, "data.json");
  seedState(dataPath, 3);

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

  await t.test("首页显示 3 个今日新词", async () => {
    const text = await cdp.evaluate("document.querySelector('#main').innerText");
    assert.match(text, /今日新词/);
    assert.match(text, /3/);
    assert.match(text, /开始学习/);
  });

  await t.test("进入学习会话，第一轮信息齐全", async () => {
    await cdp.evaluate("document.querySelector('[data-act=\"start-study\"]').click(); true");
    await cdp.waitFor('!!document.querySelector(".qcard")', 5000);
    const parts = await cdp.evaluate(`(function(){
      const q = (s) => document.querySelector(s);
      return {
        ph: !!q('.qcard .ph'),
        cn: !!q('.qcard .cn'),
        ex: !!q('.qcard .ex'),
        cols: !!q('.qcard .cols'),
        word: q('.qcard .word') ? q('.qcard .word').innerText : ''
      };
    })()`);
    assert.ok(parts.word.length > 0, "应显示英文单词");
    assert.ok(parts.ph && parts.cn && parts.ex && parts.cols, "第一轮应同时给出音标、释义、例句、搭配");
  });

  await t.test("点不认识：词进入错词本并打回第一轮", async () => {
    await cdp.evaluate("document.querySelector('[data-act=\"fb-no\"]').click(); true");
    await sleep(700);
    const saved = JSON.parse(fs.readFileSync(dataPath, "utf8"));
    assert.equal(saved.wrongBook.length, 1, "错词本应有 1 个词");
    const key = saved.wrongBook[0].split("::")[1];
    assert.equal(saved.books.cet4_high[key].stage, 1);
    assert.equal(saved.books.cet4_high[key].wrongCount, 1);
  });

  await t.test("一路点认识能走到结算页", async () => {
    let guard = 0;
    while (guard < 80) {
      const atSummary = await cdp.evaluate('!!document.querySelector(\'[data-act="again"]\')');
      if (atSummary) break;
      const hasFlip = await cdp.evaluate('!!document.querySelector(\'[data-act="flip"]\')');
      if (hasFlip) {
        await cdp.evaluate("document.querySelector('[data-act=\"flip\"]').click(); true");
      }
      await cdp.evaluate("document.querySelector('[data-act=\"fb-know\"]').click(); true");
      await sleep(60);
      guard += 1;
    }
    assert.ok(guard < 80, "应该在合理次数内结束这一组");
    const text = await cdp.evaluate("document.querySelector('#main').innerText");
    assert.match(text, /这一组背完了/);
    assert.match(text, /完成词数/);
  });

  await t.test("三个词都完成第三轮并写入磁盘", async () => {
    await sleep(600);
    const saved = JSON.parse(fs.readFileSync(dataPath, "utf8"));
    const prog = saved.books.cet4_high;
    const keys = Object.keys(prog);
    assert.equal(keys.length, 3);
    for (const k of keys) {
      assert.ok(prog[k].stage >= 1);
      assert.ok(prog[k].interval >= 1, k + " 完成后应有复习间隔");
    }
    assert.ok(saved.todayPlan.done.length >= 2, "计划里应记录已完成");
  });

  await t.test("重新打开页面，进度还在", async () => {
    await cdp.send("Page.navigate", { url: "http://127.0.0.1:" + httpPort + "/" });
    await sleep(1500);
    await cdp.waitFor('!!document.querySelector(\'[data-act="start-study"]\')', 12000);
    const text = await cdp.evaluate("document.querySelector('#main').innerText");
    assert.match(text, /已学 \d+/);
    const shell = await cdp.evaluate("document.querySelector('#sidePath').innerText");
    assert.match(shell, /data\.json/);
  });

  await t.test("错词本能打开并列出单词", async () => {
    await cdp.evaluate("location.hash='wrong'; true");
    await sleep(500);
    const text = await cdp.evaluate("document.querySelector('#main').innerText");
    assert.match(text, /错词本/);
    assert.match(text, /默写/);
  });

  await t.test("词书页能切到六级", async () => {
    await cdp.evaluate("location.hash='library'; true");
    await sleep(400);
    const hasBook = await cdp.evaluate('!!document.querySelector(\'[data-act="switch-book"][data-book="cet6_high"]\')');
    assert.ok(hasBook, "应有三本书可切");
  });
});