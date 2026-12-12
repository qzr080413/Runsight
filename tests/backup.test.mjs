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
  const events = [];
  const waiters = [];
  ws.onmessage = (ev) => {
    const m = JSON.parse(ev.data);
    if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); return; }
    if (m.method) {
      events.push(m);
      for (let i = waiters.length - 1; i >= 0; i -= 1) {
        if (waiters[i].method === m.method) { waiters[i].resolve(m.params); waiters.splice(i, 1); }
      }
    }
  };
  const send = (method, params) => new Promise((res) => {
    const id = ++seq;
    pending.set(id, res);
    ws.send(JSON.stringify({ id, method, params: params || {} }));
  });
  const nextEvent = (method, timeout) => new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error("等待事件超时：" + method)), timeout || 8000);
    waiters.push({ method, resolve: (p) => { clearTimeout(timer); resolve(p); } });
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
      await sleep(120);
    }
    return false;
  };
  const clickAt = async (selector) => {
    const box = await evaluate(`(function(){
      const el = document.querySelector(${JSON.stringify(selector)});
      if (!el) return null;
      el.scrollIntoView({ block: "center" });
      const r = el.getBoundingClientRect();
      return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    })()`);
    if (!box) throw new Error("找不到元素：" + selector);
    await send("Input.dispatchMouseEvent", { type: "mouseMoved", x: box.x, y: box.y, button: "none" });
    await send("Input.dispatchMouseEvent", { type: "mousePressed", x: box.x, y: box.y, button: "left", clickCount: 1 });
    await send("Input.dispatchMouseEvent", { type: "mouseReleased", x: box.x, y: box.y, button: "left", clickCount: 1 });
  };
  return { ws, send, evaluate, waitFor, nextEvent, clickAt };
}

test("备份导出与从文件恢复", async (t) => {
  if (!fs.existsSync(EDGE)) { t.skip("本机没有 Edge"); return; }
  const httpPort = 20200 + Math.floor(Math.random() * 40);
  const cdpPort = 20300 + Math.floor(Math.random() * 40);
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "bd-bak-"));
  const downloads = path.join(tmp, "downloads");
  fs.mkdirSync(downloads);
  const dataPath = path.join(tmp, "data.json");

  const seed = {
    version: 1,
    savedAt: new Date().toISOString(),
    settings: { currentBook: "cet4_high", dailyNew: 50 },
    books: {},
    wrongBook: ["cet4_high::abandon", "cet4_high::absorb"],
    starred: ["cet4_high::abandon"],
    todayPlan: null,
    history: { sessions: 0, reviews: 0, learned: 0 }
  };
  fs.writeFileSync(dataPath, JSON.stringify(seed), "utf8");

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
  await cdp.send("Page.enable");
  await cdp.send("Page.setDownloadBehavior", { behavior: "allow", downloadPath: downloads }).catch(() => { });
  await cdp.send("Browser.setDownloadBehavior", { behavior: "allow", downloadPath: downloads }).catch(() => { });

  let exported = "";

  await t.test("导出的备份文件内容与当前数据一致", async () => {
    await cdp.waitFor('!!document.querySelector(\'[data-act="export-backup"]\')', 5000);
    await cdp.evaluate('document.querySelector(\'[data-act="export-backup"]\').click(); true');
    const t0 = Date.now();
    while (Date.now() - t0 < 8000) {
      const list = fs.readdirSync(downloads).filter((f) => f.endsWith(".json"));
      if (list.length) { exported = path.join(downloads, list[0]); break; }
      await sleep(200);
    }
    assert.ok(exported && fs.existsSync(exported), "应下载出备份文件");
    const data = JSON.parse(fs.readFileSync(exported, "utf8"));
    assert.equal(data.settings.dailyNew, 50);
    assert.equal(data.wrongBook.length, 2);
  });

  await t.test("从备份文件恢复覆盖当前数据", async () => {
    await cdp.evaluate("location.hash='library'; true");
    await cdp.waitFor('!!document.querySelector(\'[data-act="set-daily"][data-n="100"]\')', 5000);
    await cdp.evaluate('document.querySelector(\'[data-act="set-daily"][data-n="100"]\').click(); true');
    await sleep(700);
    assert.equal(JSON.parse(fs.readFileSync(dataPath, "utf8")).settings.dailyNew, 100, "先改成 100");

    await cdp.evaluate("location.hash='home'; true");
    await cdp.waitFor('!!document.querySelector(\'[data-act="pick-restore"]\')', 5000);
    await cdp.send("Page.setInterceptFileChooserDialog", { enabled: true });
    const chooser = cdp.nextEvent("Page.fileChooserOpened", 10000);
    await cdp.clickAt('[data-act="pick-restore"]');
    const ev = await chooser;
    await cdp.send("DOM.setFileInputFiles", { files: [exported], backendNodeId: ev.backendNodeId });
    await sleep(600);

    const asked = await cdp.waitFor('!!document.querySelector(\'[data-act="modal-ok"]\')', 5000);
    assert.ok(asked, "应弹出覆盖确认");
    await cdp.evaluate('document.querySelector(\'[data-act="modal-ok"]\').click(); true');
    await sleep(900);

    const after = JSON.parse(fs.readFileSync(dataPath, "utf8"));
    assert.equal(after.settings.dailyNew, 50, "恢复后应回到备份里的 50");
    assert.equal(after.wrongBook.length, 2);
  });

  await t.test("人手复制文件也能恢复", async () => {
    const manual = path.join(tmp, "手动备份.json");
    fs.copyFileSync(dataPath, manual);
    const junk = JSON.parse(fs.readFileSync(dataPath, "utf8"));
    junk.settings.dailyNew = 20;
    junk.wrongBook = [];
    fs.writeFileSync(dataPath, JSON.stringify(junk), "utf8");
    const gone = await (await fetch("http://127.0.0.1:" + httpPort + "/api/state")).json();
    assert.equal(gone.data.wrongBook.length, 0, "此时文件里已没有错词");

    fs.copyFileSync(manual, dataPath);
    const back = await (await fetch("http://127.0.0.1:" + httpPort + "/api/state")).json();
    assert.equal(back.data.settings.dailyNew, 50);
    assert.equal(back.data.wrongBook.length, 2);
  });
});