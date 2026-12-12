import { applyFeedback, nextStageOf } from "./srs.js";

/**
 * 一轮会话的队列。
 * 复习词不重头来，按上次停留的轮次进场；新词一律从第一轮开始。
 */
export function createSession(options) {
  const items = options.items || [];
  const getProgress = options.getProgress;
  const setProgress = options.setProgress;
  const today = options.today;

  const session = {
    queue: items.map((it) => ({ w: it.w, kind: it.kind, stage: it.stage })),
    total: items.length,
    completed: [],
    log: { know: 0, fuzzy: 0, no: 0 },
    cardShownAt: 0,
    lastAnswer: null,
    mode: options.mode || "plan"
  };

  session.current = function () {
    return session.queue.length ? session.queue[0] : null;
  };

  session.remaining = function () {
    return session.queue.length;
  };

  session.markShown = function (nowMs) {
    session.cardShownAt = nowMs || Date.now();
  };

  session.answer = function (kind, nowDate) {
    const now = nowDate || new Date();
    const cur = session.queue.shift();
    if (!cur) return null;

    const prevStage = cur.stage;
    const prev = getProgress(cur.w);
    const elapsed = session.cardShownAt ? Math.max(0, now.getTime() - session.cardShownAt) : 0;
    const next = applyFeedback(prev, kind, today, now.toISOString(), elapsed);
    setProgress(cur.w, next);

    if (!session.log[kind]) session.log[kind] = 0;
    session.log[kind] += 1;

    let completedNow = false;
    if (kind === "know") {
      if (prevStage >= 3) {
        session.completed.push(cur.w);
        completedNow = true;
      } else {
        session.queue.push({ w: cur.w, kind: cur.kind, stage: prevStage + 1 });
      }
    } else if (kind === "fuzzy") {
      session.queue.push({ w: cur.w, kind: cur.kind, stage: cur.stage });
    } else {
      session.queue.push({ w: cur.w, kind: cur.kind, stage: 1 });
    }

    session.lastAnswer = { w: cur.w, kind, completedNow, stage: next.stage };
    return session.lastAnswer;
  };

  session.finished = function () {
    return session.queue.length === 0;
  };

  session.accuracy = function () {
    const total = session.log.know + session.log.fuzzy + session.log.no;
    return total ? Math.round((session.log.know / total) * 100) : 0;
  };

  /** 作答前拍一张快照，手滑了可以整体退回 */
  session.snapshot = function () {
    return {
      queue: session.queue.map((x) => ({ w: x.w, kind: x.kind, stage: x.stage })),
      completed: session.completed.slice(),
      log: { ...session.log },
      cardShownAt: session.cardShownAt
    };
  };

  session.restore = function (snap) {
    if (!snap) return false;
    session.queue = snap.queue.map((x) => ({ w: x.w, kind: x.kind, stage: x.stage }));
    session.completed = snap.completed.slice();
    session.log = { ...snap.log };
    session.cardShownAt = snap.cardShownAt || 0;
    session.lastAnswer = null;
    return true;
  };

  return session;
}

/** 复习词的进场轮次：读进度，没有进度就从第一轮 */
export function stageOf(progress) {
  return nextStageOf(progress);
}