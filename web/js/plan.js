import { getBook } from "./data/index.js";
import { isDue, nextStageOf } from "./srs.js";

export const BATCH_SIZE = 20;

export function buildTodayPlan(state, today, bookId) {
  const book = getBook(bookId);
  const prog = state.books[bookId] || {};
  const reviewIds = [];
  const newIds = [];

  for (const w of book.words) {
    const pr = prog[w.w];
    if (pr && isDue(pr, today) && pr.completedOn !== today) reviewIds.push(w.w);
  }
  reviewIds.sort((a, b) => String(prog[a].dueAt || "").localeCompare(String(prog[b].dueAt || "")));

  for (const w of book.words) {
    if (newIds.length >= state.settings.dailyNew) break;
    if (!prog[w.w]) newIds.push(w.w);
  }

  const plan = { date: today, book: bookId, reviewIds, newIds, done: [] };
  state.todayPlan = plan;
  return plan;
}

/** 当天任务一旦生成就固定下来，切换词书不会重排当天的任务 */
export function ensureTodayPlan(state, today, bookId) {
  const p = state.todayPlan;
  if (p && p.date === today) return p;
  return buildTodayPlan(state, today, bookId);
}

export function extendPlan(state, n) {
  const plan = state.todayPlan;
  if (!plan) return null;
  const book = getBook(plan.book);
  const prog = state.books[plan.book] || {};
  const used = new Set([...plan.newIds, ...plan.reviewIds]);
  let added = 0;
  for (const w of book.words) {
    if (added >= n) break;
    if (prog[w.w] || used.has(w.w)) continue;
    plan.newIds.push(w.w);
    added += 1;
  }
  return plan;
}

export function planStats(state) {
  const p = state.todayPlan;
  if (!p) return { total: 0, newTotal: 0, reviewTotal: 0, done: 0, remaining: 0, remainingReview: 0, percent: 0 };
  const total = p.newIds.length + p.reviewIds.length;
  const doneSet = new Set(p.done);
  const done = p.done.length;
  return {
    total,
    newTotal: p.newIds.length,
    reviewTotal: p.reviewIds.length,
    done,
    remaining: Math.max(0, total - done),
    remainingReview: p.reviewIds.filter((w) => !doneSet.has(w)).length,
    percent: total ? Math.round((done / total) * 100) : 0
  };
}

export function buildBatch(state, limit) {
  const plan = state.todayPlan;
  if (!plan) return [];
  const lim = limit || BATCH_SIZE;
  const prog = state.books[plan.book] || {};
  const doneSet = new Set(plan.done);
  const items = [];

  for (const w of plan.reviewIds) {
    if (items.length >= lim) break;
    if (doneSet.has(w)) continue;
    items.push({ w, kind: "review", stage: nextStageOf(prog[w]) });
  }
  for (const w of plan.newIds) {
    if (items.length >= lim) break;
    if (doneSet.has(w)) continue;
    items.push({ w, kind: "new", stage: 1 });
  }
  return items;
}

export function markDone(state, word) {
  const plan = state.todayPlan;
  if (!plan) return;
  if (!plan.done.includes(word)) plan.done.push(word);
}

export function isPlanFinished(state) {
  const s = planStats(state);
  return s.total > 0 && s.done >= s.total;
}

export function bookSummary(state, bookId) {
  const book = getBook(bookId);
  const prog = state.books[bookId] || {};
  let learned = 0;
  let mastered = 0;
  for (const w of book.words) {
    const pr = prog[w.w];
    if (!pr) continue;
    learned += 1;
    if ((pr.interval || 0) >= 21) mastered += 1;
  }
  return {
    id: book.id,
    name: book.name,
    total: book.words.length,
    learned,
    mastered,
    percent: book.words.length ? Math.round((learned / book.words.length) * 100) : 0
  };
}