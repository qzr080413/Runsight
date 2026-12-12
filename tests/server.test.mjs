import test from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";

const PS = "C:\\Windows\\System32\\WindowsPowerShell\\v1.0\\powershell.exe";
const ROOT = path.resolve(import.meta.dirname, "..");

function freePort(base) {
  return base + Math.floor(Math.random() * 40);
}

async function startServer(port, dataPath) {
  const proc = spawn(PS, [
    "-NoProfile", "-ExecutionPolicy", "Bypass",
    "-File", path.join(ROOT, "server.ps1"),
    "-Root", ROOT,
    "-DataPath", dataPath,
    "-Port", String(port),
    "-NoBrowser",
    "-IdleSeconds", "120"
  ], { cwd: ROOT });

  let stdout = "";
  let stderr = "";
  proc.stdout.on("data", (d) => { stdout += d.toString(); });
  proc.stderr.on("data", (d) => { stderr += d.toString(); });

  const started = Date.now();
  while (!/READY/.test(stdout)) {
    if (proc.exitCode !== null) throw new Error("server exited: " + stderr);
    if (Date.now() - started > 20000) throw new Error("server start timeout");
    await new Promise((r) => setTimeout(r, 120));
  }
  return { proc, stderr: () => stderr };
}

test("本地数据服务", async (t) => {
  const port = freePort(18900);
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "bd-test-"));
  const dataPath = path.join(tmpDir, "data.json");
  const base = "http://127.0.0.1:" + port;
  const srv = await startServer(port, dataPath);

  t.after(() => {
    try { srv.proc.kill(); } catch (_) { }
    try { fs.rmSync(tmpDir, { recursive: true, force: true }); } catch (_) { }
  });

  await t.test("ping 可用", async () => {
    const r = await fetch(base + "/api/ping");
    assert.equal(r.status, 200);
    assert.deepEqual(await r.json(), { ok: true });
  });

  await t.test("返回首页 HTML", async () => {
    const r = await fetch(base + "/");
    assert.equal(r.status, 200);
    assert.match(r.headers.get("content-type"), /text\/html/);
    const html = await r.text();
    assert.match(html, /Runsight/);
    assert.match(html, /js\/app\.js/);
    assert.ok(!/src="\/js\//.test(html), "脚本不能用绝对路径，否则 file:// 打开会白屏");
  });

  await t.test("返回样式表", async () => {
    const r = await fetch(base + "/css/app.css");
    assert.equal(r.status, 200);
    assert.match(r.headers.get("content-type"), /text\/css/);
    const css = await r.text();
    assert.ok(css.length > 500);
  });

  await t.test("返回 ES 模块", async () => {
    const r = await fetch(base + "/js/store.js");
    assert.equal(r.status, 200);
    assert.match(r.headers.get("content-type"), /javascript/);
    const js = await r.text();
    assert.match(js, /export const store/);
  });

  await t.test("数据文件不存在时返回 exists:false", async () => {
    const r = await fetch(base + "/api/state");
    assert.equal(r.status, 200);
    assert.deepEqual(await r.json(), { exists: false });
  });

  await t.test("拒绝非法 JSON", async () => {
    const r = await fetch(base + "/api/state", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{ this is not json"
    });
    assert.equal(r.status, 400);
    const j = await r.json();
    assert.equal(j.ok, false);
    assert.equal(fs.existsSync(dataPath), false, "非法内容不应写盘");
  });

  await t.test("保存后写入文件并原样读回", async () => {
    const payload = {
      version: 1,
      savedAt: new Date().toISOString(),
      settings: { currentBook: "cet4_high", dailyNew: 20 },
      books: {},
      wrongBook: [],
      starred: []
    };
    const r = await fetch(base + "/api/state", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    assert.equal(r.status, 200);
    assert.equal((await r.json()).ok, true);
    assert.ok(fs.existsSync(dataPath), "应生成 data.json");

    const written = JSON.parse(fs.readFileSync(dataPath, "utf8"));
    assert.equal(written.settings.dailyNew, 20);
    assert.equal(fs.existsSync(dataPath + ".tmp"), false, "临时文件应被清理");

    const g = await fetch(base + "/api/state");
    const gj = await g.json();
    assert.equal(gj.exists, true);
    assert.deepEqual(gj.data, payload);
  });

  await t.test("覆盖保存不产生多余文件", async () => {
    const second = { version: 1, settings: { currentBook: "cet6_high", dailyNew: 50 } };
    const r = await fetch(base + "/api/state", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(second)
    });
    assert.equal(r.status, 200);
    const j = JSON.parse(fs.readFileSync(dataPath, "utf8"));
    assert.equal(j.settings.currentBook, "cet6_high");
  });

  await t.test("拒绝路径穿越", async () => {
    const r = await fetch(base + "/../server.ps1");
    assert.equal(r.status, 404);
  });

  await t.test("不存在的文件返回 404", async () => {
    const r = await fetch(base + "/js/nope.js");
    assert.equal(r.status, 404);
  });

  await t.test("api/info 返回数据路径", async () => {
    const r = await fetch(base + "/api/info");
    const j = await r.json();
    assert.equal(j.ok, true);
    assert.equal(j.dataPath, dataPath);
    assert.equal(j.exists, true);
  });

  await t.test("损坏文件改名留档且不覆盖", async () => {
    fs.writeFileSync(dataPath, "{ broken json ][", "utf8");
    const r = await fetch(base + "/api/state");
    const j = await r.json();
    assert.equal(j.corrupt, true);
    assert.equal(j.exists, false);
    assert.ok(j.backup && fs.existsSync(j.backup), "损坏文件应改名留档");
    assert.equal(fs.existsSync(dataPath), false, "损坏文件不应留在原位");
  });
});