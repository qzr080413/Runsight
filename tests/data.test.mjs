import test from "node:test";
import assert from "node:assert/strict";
import { BOOK_LIST, BOOKS, getBook, getBookWords, findWord } from "../web/js/data/index.js";

const FIELDS = ["w", "p", "pos", "cn", "ex", "excn"];

function checkBook(book) {
  assert.ok(book.words.length >= 150, book.name + " 词数应 ≥150，实际 " + book.words.length);

  const seen = new Set();
  for (const word of book.words) {
    for (const f of FIELDS) {
      assert.equal(typeof word[f], "string", book.name + " / " + word.w + " 缺字段 " + f);
      assert.ok(word[f].trim().length > 0, book.name + " / " + word.w + " 字段 " + f + " 为空");
    }
    assert.ok(Array.isArray(word.col) && word.col.length >= 1, book.name + " / " + word.w + " 缺常用搭配");
    for (const c of word.col) assert.ok(typeof c === "string" && c.trim().length > 0);
    assert.match(word.p, /^\/.+\/$/, book.name + " / " + word.w + " 音标格式不对：" + word.p);
    assert.ok(!seen.has(word.w), book.name + " 内重复单词：" + word.w);
    seen.add(word.w);
  }
}

test("三本词书数据完整", async (t) => {
  for (const book of BOOK_LIST) {
    await t.test(book.name + "（" + book.words.length + " 词）", () => checkBook(book));
  }
});

test("词书索引与查询", async (t) => {
  await t.test("三本词书 id 唯一", () => {
    const ids = BOOK_LIST.map((b) => b.id);
    assert.equal(new Set(ids).size, 3);
    assert.deepEqual(ids, ["cet4_high", "cet6_high", "cet_core"]);
  });

  await t.test("getBook 回退到第一本", () => {
    assert.equal(getBook("nope").id, "cet4_high");
    assert.equal(getBook("cet6_high").name, "六级高频词");
  });

  await t.test("findWord 命中与未命中", () => {
    assert.equal(findWord("cet4_high", "abandon").cn, "放弃，抛弃；遗弃");
    assert.equal(findWord("cet4_high", "not-a-word"), null);
  });

  await t.test("核心必考词由两本高频词抽取并去重", () => {
    const core = BOOKS.cet_core.words;
    assert.ok(core.length >= 150);
    assert.ok(core.some((w) => w.w === "abandon"), "应包含四级高频词");
    assert.ok(core.some((w) => w.w === "hypothesis"), "应包含六级高频词");
    assert.ok(core.some((w) => w.w === "curriculum"), "应包含专属补充词");
    const sorted = [...core].map((w) => w.w);
    assert.deepEqual(sorted, [...sorted].sort((a, b) => a.localeCompare(b)), "核心词表应按字母排序");
  });

  await t.test("核心词与来源词条完全一致", () => {
    const core = BOOKS.cet_core.words;
    const src = [...BOOKS.cet4_high.words, ...BOOKS.cet6_high.words];
    for (const w of core) {
      const hit = src.find((x) => x.w === w.w);
      if (hit) assert.deepEqual(w, hit, w.w + " 与来源词条不一致");
    }
  });
});