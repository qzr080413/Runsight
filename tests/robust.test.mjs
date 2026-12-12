import test from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import net from "node:net";

const PS = "C:\\Windows\\System32\\WindowsPowerShell\\v1.0\\powershell.exe";
const EDGE = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const ROOT = path.resolve(import.meta.dirname, "..");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function startServer(port, dataPath, extra) {
  const args = [
    "-NoProfile", "-ExecutionPolicy", "Bypass",
    "-File", path.join(ROOT, "server.ps1"),
    "-Root", ROOT, "-DataPath", dataPath,
    "-Port", String(port), "-NoBrowser"
  ].concat(extra || ["-IdleSeconds", "180"]);
  const proc = spawn(PS, args, { cwd: ROOT });
  let out = "";
  const t0 = Date.now();
  proc.stdout.on("data", (d) => { out += d.toString(); });
  while (!/READY/.test(out)) {
    if (proc.exitCode !== null) throw new Error("server exited: " + out);
    if (Date.now() - t0 > 20000) throw new Error("server start timeout");
    await sleep(120);
  }
  return proc;
}

async function portOpen(port) {
  return await new Promise((res) => {
    const s = net.connect(port, "127.0.0.1");
    s.on("connect", () => { s.destroy(); res(true); });
    s.on("error", () => res(false));
    setTimeout(() => { try { s.destroy(); } catch (_) { } res(false); }, 800);
  });
}

/** 向系统要一个当前空闲的端口，避免多文件并行测试时随机端口撞车 */
async function freePort() {
  return await new Promise((res, rej) => {
    const srv = net.createServer();
    srv.on("error", rej);
    srv.listen(0, "127.0.0.1", () => {
      const p = srv.address().port;
      srv.close(() => res(p));
    });
  });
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
      await sleep(120);
    }
    return false;
  };
  return { ws, send, evaluate, waitFor };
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
      target = list.find((x) => x.type === "page");
    } catch (_) { /* retry */ }
  }
  return { proc, target };
}

test("数据文件损坏时留档并提示", async (t) => {
  const httpPort = await freePort();
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "bd-bad-"));
  const dataPath = path.join(tmp, "data.json");
  fs.writeFileSync(dataPath, "{ 这不是 json", "utf8");

  const server = await startServer(httpPort, dataPath);
  t.after(() => {
    try { server.kill(); } catch (_) { }
    try { fs.rmSync(tmp, { recursive: true, force: true }); } catch (_) { }
  });

  const res = await (await fetch("http://127.0.0.1:" + httpPort + "/api/state")).json();
  assert.equal(res.corrupt, true, "应报告文件损坏");
  assert.ok(res.backup && fs.existsSync(res.backup), "应留下改名后的备份文件：" + res.backup);
  assert.match(path.basename(res.backup), /^data\.json\.broken\.\d{8}-\d{6}\.json$/);
  assert.equal(fs.existsSync(dataPath), false, "不应生成一份空的 data.json 顶掉原件");
});

test("直接双击 html 时出现未连接横幅", async (t) => {
  if (!fs.existsSync(EDGE)) { t.skip("本机没有 Edge"); return; }
  const cdpPort = await freePort();
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "bd-file-"));
  const page = "file:///" + path.join(ROOT, "web", "index.html").replace(/\\/g, "/");
  const browser = await launchBrowser(cdpPort, path.join(tmp, "profile"), page);
  const cdp = await connect(browser.target.webSocketDebuggerUrl);
  t.after(() => {
    try { cdp.ws.close(); } catch (_) { }
    try { browser.proc.kill(); } catch (_) { }
    try { fs.rmSync(tmp, { recursive: true, force: true }); } catch (_) { }
  });

  const ok = await cdp.waitFor('!document.getElementById("banner").hidden', 12000);
  assert.ok(ok, "file:// 打开时应显示横幅");
  const text = await cdp.evaluate('document.getElementById("bannerText").textContent');
  assert.match(text, /未连接本地数据服务/);
  const cls = await cdp.evaluate('document.getElementById("banner").className');
  assert.match(cls, /banner/, "横幅应有红色样式");
  const clickable = await cdp.evaluate('!!document.querySelector("[data-act=\\"start-study\\"]") || !!document.querySelector(".navitem")');
  assert.ok(clickable, "页面主体仍应可用");
});

test("保存失败时给出提示，点重试后恢复", async (t) => {
  if (!fs.existsSync(EDGE)) { t.skip("本机没有 Edge"); return; }
  const httpPort = await freePort();
  const cdpPort = await freePort();
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "bd-fail-"));
  const dataPath = path.join(tmp, "data.json");

  const server = await startServer(httpPort, dataPath);
  const browser = await launchBrowser(cdpPort, path.join(tmp, "profile"), "http://127.0.0.1:" + httpPort + "/");
  const cdp = await connect(browser.target.webSocketDebuggerUrl);
  t.after(() => {
    try { cdp.ws.close(); } catch (_) { }
    try { browser.proc.kill(); } catch (_) { }
    try { server.kill(); } catch (_) { }
    try { fs.rmSync(tmp, { recursive: true, force: true }); } catch (_) { }
  });

  await cdp.waitFor('!!document.querySelector(".navitem") || !!document.querySelector(\'[data-act="start-study"]\')', 15000);
  await cdp.evaluate("location.hash='library'; true");
  const hasPreset = await cdp.waitFor('!!document.querySelector(\'[data-act="set-daily"]\')', 8000);
  assert.ok(hasPreset, "词书与计划页应有每日新词数选项");

  await cdp.send("Network.enable");
  await cdp.send("Network.setBlockedURLs", { urls: ["*/api/state*"] });

  await cdp.evaluate('document.querySelector(\'[data-act="set-daily"]\').click(); true');
  const shown = await cdp.waitFor('!document.getElementById("banner").hidden', 8000);
  assert.ok(shown, "保存失败后应弹出提示");
  const text = await cdp.evaluate('document.getElementById("bannerText").textContent');
  assert.match(text, /保存失败/);
  assert.match(text, /重试/);

  await cdp.send("Network.setBlockedURLs", { urls: [] });
  await cdp.evaluate('document.getElementById("bannerBtn").click(); true');
  const hidden = await cdp.waitFor('document.getElementById("banner").hidden', 8000);
  assert.ok(hidden, "重试成功后横幅应消失");
  const saved = JSON.parse(fs.readFileSync(dataPath, "utf8"));
  assert.ok(typeof saved.settings.dailyNew === "number", "重试后数据应真的写进文件");
});

test("首次打开就生成 data.json", async (t) => {
  if (!fs.existsSync(EDGE)) { t.skip("本机没有 Edge"); return; }
  const httpPort = await freePort();
  const cdpPort = await freePort();
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "bd-first-"));
  const dataPath = path.join(tmp, "data.json");
  assert.equal(fs.existsSync(dataPath), false, "开始时没有数据文件");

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
  const t0 = Date.now();
  while (!fs.existsSync(dataPath) && Date.now() - t0 < 8000) await sleep(200);
  assert.ok(fs.existsSync(dataPath), "打开首页后应自动生成 data.json");
  const saved = JSON.parse(fs.readFileSync(dataPath, "utf8"));
  assert.equal(saved.version, 1, "数据文件版本应为 1");
  assert.ok(saved.todayPlan, "应已生成今日计划");
});

test("长时间没人用，后台服务自己退出并释放端口", async (t) => {
  const httpPort = await freePort();
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "bd-idle-"));
  const dataPath = path.join(tmp, "data.json");
  const server = await startServer(httpPort, dataPath, ["-IdleSeconds", "2"]);
  t.after(() => {
    try { server.kill(); } catch (_) { }
    try { fs.rmSync(tmp, { recursive: true, force: true }); } catch (_) { }
  });

  assert.ok(await portOpen(httpPort), "刚启动时端口应可访问");
  const t0 = Date.now();
  while (Date.now() - t0 < 20000) {
    if (server.exitCode !== null) break;
    await sleep(400);
  }
  assert.notEqual(server.exitCode, null, "空闲后服务进程应退出");
  assert.equal(await portOpen(httpPort), false, "退出后端口应被释放");
});