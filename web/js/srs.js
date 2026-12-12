import { addDays } from "./state.js";

export const MAX_INTERVAL = 60;
export const MASTERED_INTERVAL = 21;
export const STAGES = 3;

export const FEEDBACK = {
  know: { label: "认识", key: "3" },
  fuzzy: { label: "模糊", key: "2" },
  no: { label: "不认识", key: "1" }
};

export function blankProgress(todayStr, nowIso) {
  return {
    stage: 1,
    interval: 0,
    dueAt: todayStr,
    wrongCount: 0,
    lastSeenAt: nowIso || "",
    recentMs: 0,
    learnedAt: todayStr,
    completedOn: ""
  };
}

export function stageName(stage) {
  if (stage === 1) return "第一轮 · 理解";
  if (stage === 2) return "第二轮 · 回忆中文";
  return "第三轮 · 回忆拼写";
}

/**
 * 一次反馈后的新记忆状态。
 * know: 晋级到下一轮；间隔变为 新词 1 天 / 已有间隔翻倍（上限 60 天）
 * fuzzy: 留在本轮；间隔压到 1 天
 * no: 打回第一轮；间隔归零
 */
export function applyFeedback(prev, kind, todayStr, nowIso, recentMs) {
  const base = prev ? { ...prev } : blankProgress(todayStr, nowIso);
  const next = { ...base };
  next.lastSeenAt = nowIso || base.lastSeenAt;
  if (typeof recentMs === "number" && recentMs >= 0) next.recentMs = recentMs;

  if (kind === "know") {
    if (next.stage < STAGES) {
      next.stage = next.stage + 1;
      next.dueAt = todayStr;
      next.interval = Math.max(next.interval, 0);
    } else {
      const grown = next.interval > 0 ? next.interval * 2 : 1;
      next.interval = Math.min(grown, MAX_INTERVAL);
      next.dueAt = addDays(todayStr, next.interval);
      next.completedOn = todayStr;
    }
  } else if (kind === "fuzzy") {
    next.interval = 1;
    next.dueAt = addDays(todayStr, 1);
    next.stage = Math.min(Math.max(next.stage, 1), STAGES);
  } else if (kind === "no") {
    next.stage = 1;
    next.interval = 0;
    next.dueAt = todayStr;
    next.wrongCount = (next.wrongCount || 0) + 1;
  } else {
    throw new Error("unknown feedback: " + kind);
  }
  return next;
}

export function isMastered(progress) {
  return !!progress && progress.interval >= MASTERED_INTERVAL;
}

export function isDue(progress, todayStr) {
  if (!progress) return false;
  if (!progress.dueAt) return true;
  return progress.dueAt <= todayStr;
}

export function nextStageOf(progress) {
  return progress ? Math.min(Math.max(progress.stage || 1, 1), STAGES) : 1;
}