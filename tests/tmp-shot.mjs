// 临时截图脚本（不是测试，不会被 node --test 采集）
// 用法：node tests/tmp-shot.mjs <输出目录>
import fs from "node:fs";
import path from "node:path";
import { withApp, sleep } from "./e2e-helper.mjs";

const out = process.argv[2];
if (!out) throw new Error("缺少输出目录");
fs.mkdirSync(out, { recursive: true });

const hooks = [];
const t = { after: (fn) => hooks.push(fn) };
const { cdp } = await withApp(t, { settings: { currentBook: "cet4_high", dailyNew: 6 } });

async function shot(name) {
  const r = await cdp.send("Page.captureScreenshot", { format: "png" });
  fs.writeFileSync(path.join(out, name + ".png"), Buffer.from(r.result.data, "base64"));
  console.log("shot", name);
}

await cdp.send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
await sleep(300);

await shot("a-home");

await cdp.evaluate("document.querySelector('[data-act=\"start-study\"]').click()");
await sleep(500);
await shot("b-round1");

// 第一轮看完 → 认识，推进到第二轮
await cdp.evaluate("document.querySelector('[data-act=\"fb-know\"]').click()");
await sleep(400);
await shot("c-round2");

// 第二轮翻面后再答
await cdp.evaluate("document.querySelector('[data-act=\"flip\"]')?.click()");
await sleep(300);
await shot("d-round2-answer");

// 默写页
await cdp.evaluate("location.hash='#wrong'");
await sleep(600);
await shot("e-wrong");
await cdp.evaluate("document.querySelector('[data-act=\"dictate-one\"]')?.click()");
await sleep(600);
await shot("f-dictate");

for (const fn of hooks) { try { fn(); } catch (_) { } }
process.exit(0);