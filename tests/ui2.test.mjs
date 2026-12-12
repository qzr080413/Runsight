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
    "--window-size=1280,900",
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
      let ok = false;
      try { ok = await evaluate(expr); } catch (_) { ok = false; }
      if (ok) return true;
      await sleep(100);
    }
    return false;
  };
  const key = async (keyName, code, keyCode, text) => {
    const base = { key: keyName, code, windowsVirtualKeyCode: keyCode, nativeVirtualKeyCode: keyCode };
    if (text) base.text = text;
    await send("Input.dispatchKeyEvent", Object.assign({ type: text ? "keyDown" : "rawKeyDown" }, base));
    await send("Input.dispatchKeyEvent", Object.assign({ type: "keyUp" }, base));
    await sleep(120);
  };
  return { ws, send, evaluate, waitFor, key };
}

test("键盘快捷键、侧栏隐藏与窗口宽度", async (t) => {
  if (!fs.existsSync(EDGE)) { t.skip("本机没有 Edge"); return; }
  const httpPort = 20600 + Math.floor(Math.random() * 40);
  const cdpPort = 20700 + Math.floor(Math.random() * 40);
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "bd-ui2-"));

  const server = await startServer(httpPort, path.join(tmp, "data.json"));
  const browser = await launchBrowser(cdpPort, path.join(tmp, "profile"), "http://127.0.0.1:" + httpPort + "/");
  const cdp = await connect(browser.target.webSocketDebuggerUrl);
  t.after(() => {
    try { cdp.ws.close(); } catch (_) { }
    try { browser.proc.kill(); } catch (_) { }
    try { server.kill(); } catch (_) { }
    try { fs.rmSync(tmp, { recursive: true, force: true }); } catch (_) { }
  });

  await cdp.waitFor('!!document.querySelector(\'[data-act="start-study"]\')', 15000);
  await cdp.send("Page.enable");
  await cdp.send("Page.bringToFront");
  await cdp.send("Emulation.setFocusEmulationEnabled", { enabled: true }).catch(() => { });

  await t.test("1280 与 1600 宽度下没有横向滚动", async () => {
    for (const w of [1280, 1600]) {
      await cdp.send("Emulation.setDeviceMetricsOverride", { width: w, height: 900, deviceScaleFactor: 1, mobile: false });
      await sleep(300);
      for (const hash of ["home", "library", "wrong", "fav"]) {
        await cdp.evaluate("location.hash='" + hash + "'; true");
        await sleep(250);
        const over = await cdp.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth");
        assert.ok(over <= 1, w + " 宽下 " + hash + " 页出现横向滚动 " + over + "px");
      }
    }
    await cdp.send("Emulation.clearDeviceMetricsOverride");
  });

  await t.test("进入学习后侧栏隐藏", async () => {
    await cdp.evaluate("location.hash='home'; true");
    await sleep(300);
    const sideBefore = await cdp.evaluate("getComputedStyle(document.getElementById('side')).display");
    assert.notEqual(sideBefore, "none", "首页应显示侧栏");
    await cdp.evaluate('document.querySelector(\'[data-act="start-study"]\').click(); true');
    await cdp.waitFor('!!document.querySelector(".qcard")', 5000);
    const sideInStudy = await cdp.evaluate("getComputedStyle(document.getElementById('side')).display");
    assert.equal(sideInStudy, "none", "学习时侧栏应隐藏");
  });

  await t.test("空格翻面、数字键作答并推进到结算", async () => {
    const firstWord = await cdp.evaluate("document.querySelector('.qcard .word').innerText");
    const firstText = await cdp.evaluate("document.querySelector('#main').innerText");
    assert.match(firstText, /第一轮/, "新词第一轮应显示完整信息");
    assert.match(firstText, /已完成 0 \/ 20 个/, "刚进来时进度为 0");

    await cdp.key("3", "Digit3", 51, "3");
    await sleep(200);
    const secondText = await cdp.evaluate("document.querySelector('#main').innerText");
    assert.notEqual(secondText, firstText, "按 3 后应换到下一个单词");
    const secondWord = await cdp.evaluate("document.querySelector('.qcard .word, .qcard .cn.big').innerText");
    assert.notEqual(secondWord, firstWord, "单词应向前推进");

    let guard = 0;
    let reachedSummary = false;
    while (guard < 200) {
      if (await cdp.evaluate('!!document.querySelector(\'[data-act="again"]\')')) { reachedSummary = true; break; }
      if (await cdp.evaluate('!!document.querySelector(\'[data-act="flip"]\')')) await cdp.key(" ", "Space", 32);
      await cdp.key("3", "Digit3", 51, "3");
      guard += 1;
    }
    assert.ok(reachedSummary, "按空格/3 一路作答应能走到结算页");
    const text = await cdp.evaluate("document.querySelector('#main').innerText");
    assert.match(text, /正确率/);
    assert.match(text, /再来一组/);
  });

  await t.test("输入框聚焦时快捷键不误触", async () => {
    await cdp.evaluate("location.hash='wrong'; true");
    await sleep(400);
    const has = await cdp.evaluate("!!document.querySelector('#searchInput')");
    if (!has) { assert.ok(true, "错词本为空时没有搜索框"); return; }
    await cdp.evaluate("document.getElementById('searchInput').focus(); true");
    const before = await cdp.evaluate("location.hash");
    await cdp.key("3", "Digit3", 51, "3");
    const after = await cdp.evaluate("location.hash");
    assert.equal(after, before, "输入框里按 3 不应触发跳转");
    const val = await cdp.evaluate("document.getElementById('searchInput').value");
    assert.equal(val, "3", "字符应正常输入到搜索框");
  });
});