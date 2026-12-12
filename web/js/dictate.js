/**
 * 单词默写：看中文释义，把英文拼出来。
 * 拼错的词记一次错，并排到队尾再问一遍（只补问一次，避免死循环）。
 * 纯逻辑，不碰 DOM，方便直接测。
 */

export function normalizeSpelling(s) {
  return String(s == null ? "" : s)
    .trim()
    .toLowerCase()
    .replace(/[\s\-'’]/g, "");
}

export function createDictation(items) {
  const queue = (items || []).map((it) => ({ w: it.w, retry: false }));
  const total = queue.length;

  const d = {
    queue,
    total,
    completed: [],
    log: { correct: 0, wrong: 0 },
    last: null
  };

  d.current = function () {
    return queue.length ? queue[0] : null;
  };

  d.remaining = function () {
    return queue.length;
  };

  /** 只判对错，不推进；结果记在 d.last，等界面决定什么时候 commit */
  d.check = function (text) {
    const cur = queue[0];
    if (!cur) return null;
    const got = normalizeSpelling(text);
    const correct = got.length > 0 && got === normalizeSpelling(cur.w);
    d.last = { w: cur.w, correct: correct, input: String(text == null ? "" : text) };
    return { w: cur.w, correct: correct, expected: cur.w };
  };

  /** 直接放弃这一张：按拼错处理 */
  d.giveUp = function () {
    const cur = queue[0];
    if (!cur) return null;
    d.last = { w: cur.w, correct: false, input: "" };
    return { w: cur.w, correct: false, expected: cur.w };
  };

  /** 推进到下一张；返回是否整组结束 */
  d.commit = function () {
    if (!d.last) return null;
    const cur = queue.shift();
    if (!cur) { d.last = null; return null; }
    if (d.last.correct) {
      d.log.correct += 1;
      d.completed.push(cur.w);
    } else {
      d.log.wrong += 1;
      if (!cur.retry) queue.push({ w: cur.w, retry: true });
    }
    d.last = null;
    return { w: cur.w, done: queue.length === 0 };
  };

  /** 判对错并立刻推进（拼对时用） */
  d.submit = function (text) {
    const r = d.check(text);
    if (!r) return null;
    const c = d.commit();
    return { w: r.w, correct: r.correct, expected: r.expected, done: c ? c.done : true };
  };

  d.finished = function () {
    return queue.length === 0;
  };

  d.result = function () {
    return {
      total: total,
      correct: d.log.correct,
      wrong: d.log.wrong,
      asked: d.log.correct + d.log.wrong
    };
  };

  return d;
}