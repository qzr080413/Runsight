import test from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import net from "node:net";

const ROOT = path.resolve(import.meta.dirname, "..");
const VBS = path.join(ROOT, "launch.vbs");
const CMD = path.join(ROOT, "启动背单词.cmd");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function portOpen(port) {
  return new Promise((res) => {
    const s = net.connect(port, "127.0.0.1");
    s.on("connect", () => { s.destroy(); res(true); });
    s.on("error", () => res(false));
    setTimeout(() => { try { s.destroy(); } catch (_) { } res(false); }, 600);
  });
}

async function waitPort(port, timeout) {
  const t0 = Date.now();
  while (Date.now() - t0 < (timeout || 20000)) {
    if (await portOpen(port)) return true;
    await sleep(250);
  }
  return false;
}

test("启动脚本能拉起服务和页面", async (t) => {
  assert.ok(fs.existsSync(VBS), "应有 launch.vbs");
  const cmdText = fs.readFileSync(CMD, "utf8");
  assert.match(cmdText, /wscript\.exe/, "cmd 通过 wscript 启动 vbs");
  assert.match(cmdText, /launch\.vbs/);
  assert.ok(!/[^\x00-\x7F]/.test(cmdText.replace(/^\uFEFF/, "")), "cmd 里不能出现中文，否则本地代码页会读成乱码");
  assert.match(cmdText, /%\*/, "cmd 应把参数透传给 vbs");

  const vbsText = fs.readFileSync(VBS, "utf8");
  assert.match(vbsText, /-WindowStyle Hidden/, "服务窗口应隐藏，避免弹黑框");
  assert.match(vbsText, /WScript\.Arguments/, "vbs 应支持透传参数");
  assert.ok(!/[^\x00-\x7F]/.test(vbsText.replace(/^\uFEFF/, "")), "vbs 也保持纯 ASCII，避免脚本引擎读中文出错");

  const port = 20050 + Math.floor(Math.random() * 40);
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "bd-launch-"));
  const dataPath = path.join(tmp, "data.json");
  // 走用户真正双击的那条路：cmd -> wscript -> vbs -> powershell -> server.ps1
  const proc = spawn("cmd.exe", [
    "/c", CMD, "-NoBrowser", "-Port", String(port),
    "-DataPath", dataPath, "-IdleSeconds", "6"
  ], { stdio: "ignore" });
  t.after(() => {
    try { proc.kill(); } catch (_) { }
    try { fs.rmSync(tmp, { recursive: true, force: true }); } catch (_) { }
  });

  assert.ok(await waitPort(port, 25000), "启动脚本应让服务监听端口");

  const page = await fetch("http://127.0.0.1:" + port + "/");
  assert.equal(page.status, 200);
  const html = await page.text();
  assert.match(html, /<title>Runsight<\/title>/);
  assert.match(html, /app\.offline\.js/, "index.html 应带离线兜底脚本");
  assert.ok(!/src="\/js\//.test(html), "index.html 不能用绝对路径，否则双击打开会白屏");
  assert.ok(!/href="\/css\//.test(html), "样式也不应用绝对路径");

  const info = await (await fetch("http://127.0.0.1:" + port + "/api/info")).json();
  assert.equal(info.ok, true);
  assert.equal(path.normalize(info.dataPath), path.normalize(dataPath), "数据路径应取脚本传入的值");

  const css = await fetch("http://127.0.0.1:" + port + "/css/app.css");
  assert.equal(css.status, 200);
  assert.match(css.headers.get("content-type") || "", /css/);
  const cssText = await css.text();
  assert.match(cssText, /--blue:#2563eb/i, "样式表应是白底蓝钮规范（主色 #2563EB）");
  assert.match(cssText, /--line:#e5e7eb/i, "分割线应统一为 #E5E7EB");
});