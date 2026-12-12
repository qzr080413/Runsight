// 端到端测试的公共脚手架：起本地服务 + 无头 Edge + CDP 连接。
// 文件名不以 .test.mjs 结尾，不会被 node --test 当成用例执行。
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { spawn } from "node:child_process";
import { BOOKS } from "../web/js/data/index.js";
import { todayKey } from "../web/js/state.js";

export const PS = "C:\\Windows\\System32\\WindowsPowerShell\\v1.0\\powershell.exe";
export const EDGE = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
export const ROOT = path.resolve(import.meta.dirname, "..");
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export const TODAY = todayKey();
export const W = BOOKS.cet4_high.words.slice(0, 4).map((x) => x.w);
export const CN = BOOKS.cet4_high.words.slice(0, 4).map((x) => x.cn);

export async function startServer(port, dataPath) {
  const proc = spawn(PS, [
    "-NoProfile", "-ExecutionPolicy", "Bypass",
    "-File", path.join(ROOT, "server.ps1"),
    "-Root", ROOT, "-DataPath", dataPath,
    "-Port", String(port), "-NoBrowser", "-IdleSeconds", "600"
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

export async function launchBrowser(port, profile, url) {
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

export async function connect(wsUrl) {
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

/** 起一套「服务 + 无头 Edge」，默认把 4 个词写进错词本，前两个带进度 */
export async function withApp(t, seedExtra) {
  const httpPort = 19500 + Math.floor(Math.random() * 40);
  const cdpPort = 19600 + Math.floor(Math.random() * 40);
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "bd-e2e3-"));
  const dataPath = path.join(tmp, "data.json");

  const seeded = Object.assign({
    version: 1,
    savedAt: new Date().toISOString(),
    settings: { currentBook: "cet4_high", dailyNew: 2 },
    books: {
      cet4_high: {
        [W[0]]: { stage: 2, interval: 1, dueAt: TODAY, wrongCount: 2, lastSeenAt: "", recentMs: 0, learnedAt: TODAY, completedOn: "" },
        [W[1]]: { stage: 3, interval: 1, dueAt: TODAY, wrongCount: 1, lastSeenAt: "", recentMs: 0, learnedAt: TODAY, completedOn: "" }
      }
    },
    wrongBook: W.map((w) => "cet4_high::" + w),
    starred: ["cet4_high::" + W[0]],
    todayPlan: null,
    history: { sessions: 0, reviews: 0, learned: 0 }
  }, seedExtra || {});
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
  return { cdp, dataPath, tmp };
}

/** 从第一个词的释义里挑一个只命中它自己的中文片段 */
export function pickZhSlice() {
  const cn = CN[0];
  for (let len = 3; len >= 2; len -= 1) {
    for (let i = 0; i + len <= cn.length; i += 1) {
      const s = cn.slice(i, i + len);
      if (/^[\u4e00-\u9fa5]+$/.test(s) && CN.filter((c) => c.includes(s)).length === 1) {
        return { slice: s, expected: 1 };
      }
    }
  }
  throw new Error("找不到可用的中文片段，词库释义：" + CN.join(" | "));
}