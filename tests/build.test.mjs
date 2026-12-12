import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const BUNDLE = path.join(ROOT, "web", "js", "app.offline.js");

test("离线包与源码保持同步", () => {
  assert.ok(fs.existsSync(BUNDLE), "应存在 web/js/app.offline.js，请运行 node tools/build-offline.mjs");
  execFileSync(process.execPath, [path.join(ROOT, "tools", "build-offline.mjs"), "--check"], { cwd: ROOT, stdio: "pipe" });
});

test("离线包能被浏览器当普通脚本解析", () => {
  const text = fs.readFileSync(BUNDLE, "utf8");
  assert.ok(!/^import\s/m.test(text), "离线包里不应有 import 语句");
  assert.ok(!/^export\s/m.test(text), "离线包里不应有 export 语句");
  execFileSync(process.execPath, ["--check", BUNDLE], { cwd: ROOT, stdio: "pipe" });
  for (const name of ["S", "P", "R"]) {
    assert.ok(text.includes("const " + name + " = {"), "缺少 " + name + " 命名空间别名");
  }
});