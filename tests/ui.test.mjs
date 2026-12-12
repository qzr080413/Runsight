import test from "node:test";
import assert from "node:assert/strict";
import { spawn, spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";

const PS = "C:\\Windows\\System32\\WindowsPowerShell\\v1.0\\powershell.exe";
const EDGE = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const ROOT = path.resolve(import.meta.dirname, "..");

async function startServer(port, dataPath) {
  const proc = spawn(PS, [
    "-NoProfile", "-ExecutionPolicy", "Bypass",
    "-File", path.join(ROOT, "server.ps1"),
    "-Root", ROOT, "-DataPath", dataPath,
    "-Port", String(port), "-NoBrowser", "-IdleSeconds", "120"
  ], { cwd: ROOT });
  let out = "";
  let err = "";
  proc.stdout.on("data", (d) => { out += d.toString(); });
  proc.stderr.on("data", (d) => { err += d.toString(); });
  const t0 = Date.now();
  while (!/READY/.test(out)) {
    if (proc.exitCode !== null) throw new Error("server exited: " + err);
    if (Date.now() - t0 > 20000) throw new Error("server start timeout");
    await new Promise((r) => setTimeout(r, 120));
  }
  return proc;
}

function dumpDom(url, profile) {
  const r = spawnSync(EDGE, [
    "--headless=new",
    "--disable-gpu",
    "--no-first-run",
    "--no-default-browser-check",
    "--user-data-dir=" + profile,
    "--virtual-time-budget=5000",
    "--dump-dom",
    url
  ], { encoding: "utf8", timeout: 60000 });
  return (r.stdout || "") + "";
}

test("浏览器里能真正打开首页", async (t) => {
  if (!fs.existsSync(EDGE)) {
    t.skip("本机没有 Edge，跳过浏览器渲染测试");
    return;
  }

  const port = 19000 + Math.floor(Math.random() * 60);
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "bd-ui-"));
  const dataPath = path.join(tmp, "data.json");
  const proc = await startServer(port, dataPath);

  t.after(() => {
    try { proc.kill(); } catch (_) { }
    try { fs.rmSync(tmp, { recursive: true, force: true }); } catch (_) { }
  });

  const base = "http://127.0.0.1:" + port;
  const html = dumpDom(base + "/", path.join(tmp, "profile"));

  await t.test("页面完成渲染，没有卡在加载中", () => {
    assert.ok(html.length > 500, "应输出 DOM");
    assert.ok(!html.includes("正在加载…"), "不应停留在加载状态");
  });

  await t.test("首页关键区块都在", () => {
    assert.match(html, /四级高频词/);
    assert.match(html, /今天的任务/);
    assert.match(html, /今日新词/);
    assert.match(html, /待复习/);
    assert.match(html, /开始学习/);
    assert.match(html, /错词本/);
  });

  await t.test("连上本地服务时没有断连横幅", () => {
    assert.ok(!html.includes("未连接本地数据服务"), "不应显示断连提示");
    assert.match(html, /data\.json/);
  });

  await t.test("首次打开就把 data.json 建好", () => {
    assert.equal(fs.existsSync(dataPath), true, "第一次打开首页应生成 data.json，方便用户找到和备份");
    const saved = JSON.parse(fs.readFileSync(dataPath, "utf8"));
    assert.equal(saved.version, 1);
    assert.ok(saved.todayPlan && saved.todayPlan.date, "应带今天的计划");
  });
});