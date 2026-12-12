// 把 web/js 下的 ES module 合成一个普通脚本，供 file:// 直接双击打开时使用。
// 用法： node tools/build-offline.mjs           生成 web/js/app.offline.js
//        node tools/build-offline.mjs --check   只检查现有文件是否与源码同步
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const JS_DIR = path.join(ROOT, "web", "js");
const OUT = path.join(JS_DIR, "app.offline.js");

// 顺序就是依赖顺序；第二项是给 app.js 用的命名空间别名
const ORDER = [
  ["data/cet4.js", null],
  ["data/cet6.js", null],
  ["data/core.js", null],
  ["data/index.js", null],
  ["state.js", "S"],
  ["srs.js", null],
  ["plan.js", "P"],
  ["session.js", null],
  ["dictate.js", null],
  ["timer.js", null],
  ["list.js", null],
  ["render.js", "R"],
  ["store.js", null],
  ["app.js", null]
];

function exportNames(code) {
  const names = [];
  const re = /^export\s+(?:async\s+)?(?:function|const|let|var|class)\s+([A-Za-z0-9_$]+)/gm;
  let m;
  while ((m = re.exec(code)) !== null) names.push(m[1]);
  return names;
}

function toPlain(code) {
  return code
    .replace(/^import\s[^\n]*;\s*$/gm, "")
    .replace(/^export\s+/gm, "");
}

function build() {
  const chunks = [];
  for (const [file, ns] of ORDER) {
    const full = path.join(JS_DIR, file);
    const code = fs.readFileSync(full, "utf8");
    chunks.push("/* ==== " + file + " ==== */\n" + toPlain(code).trim());
    if (ns) {
      const names = exportNames(code);
      if (names.length === 0) throw new Error(file + " 没有可导出的名字");
      chunks.push("const " + ns + " = { " + names.join(", ") + " };");
    }
  }
  return [
    "/* 由 tools/build-offline.mjs 生成，请勿手改。源码在 web/js/ 下。 */",
    "(function () {",
    '"use strict";',
    chunks.join("\n\n"),
    "})();",
    ""
  ].join("\n");
}

const text = build();

if (process.argv.includes("--check")) {
  const old = fs.existsSync(OUT) ? fs.readFileSync(OUT, "utf8") : "";
  if (old !== text) {
    console.error("app.offline.js 与源码不同步，请运行 node tools/build-offline.mjs");
    process.exit(1);
  }
  console.log("app.offline.js 已同步");
} else {
  fs.writeFileSync(OUT, text, "utf8");
  console.log("已生成 web/js/app.offline.js（" + text.length + " 字节）");
}