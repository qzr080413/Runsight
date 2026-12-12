export const STORAGE_VERSION = 1;
export const DAILY_MIN = 1;
export const DAILY_MAX = 200;

export function dateKey(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return y + "-" + m + "-" + day;
}

export function todayKey(now) {
  return dateKey(now || new Date());
}

export function addDays(key, n) {
  const [y, m, d] = key.split("-").map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + n);
  return dateKey(dt);
}

export function daysBetween(fromKey, toKey) {
  const [y1, m1, d1] = fromKey.split("-").map(Number);
  const [y2, m2, d2] = toKey.split("-").map(Number);
  const a = new Date(y1, m1 - 1, d1).getTime();
  const b = new Date(y2, m2 - 1, d2).getTime();
  return Math.round((b - a) / 86400000);
}

export function entryKey(bookId, word) {
  return bookId + "::" + word;
}

export function defaultState(nowIso) {
  return {
    version: STORAGE_VERSION,
    savedAt: nowIso || new Date().toISOString(),
    settings: { currentBook: "cet4_high", dailyNew: 20 },
    books: {},
    wrongBook: [],
    starred: [],
    todayPlan: null,
    history: { sessions: 0, reviews: 0, learned: 0 }
  };
}

const BOOK_IDS = ["cet4_high", "cet6_high", "cet_core"];

export function ensureShape(input) {
  const base = defaultState();
  if (!input || typeof input !== "object") return base;
  const s = { ...base, ...input };
  s.version = STORAGE_VERSION;
  s.settings = { ...base.settings, ...(input.settings || {}) };
  if (!BOOK_IDS.includes(s.settings.currentBook)) s.settings.currentBook = "cet4_high";
  s.settings.dailyNew = clampDaily(s.settings.dailyNew);
  s.books = (input.books && typeof input.books === "object") ? input.books : {};
  for (const id of Object.keys(s.books)) {
    if (!s.books[id] || typeof s.books[id] !== "object") s.books[id] = {};
  }
  s.wrongBook = Array.isArray(input.wrongBook) ? input.wrongBook : [];
  s.starred = Array.isArray(input.starred) ? input.starred : [];
  s.history = { ...base.history, ...(input.history || {}) };
  s.todayPlan = normalizePlan(input.todayPlan);
  return s;
}

function normalizePlan(p) {
  if (!p || typeof p !== "object" || !p.date) return null;
  return {
    date: String(p.date),
    book: String(p.book || "cet4_high"),
    reviewIds: Array.isArray(p.reviewIds) ? p.reviewIds : [],
    newIds: Array.isArray(p.newIds) ? p.newIds : [],
    done: Array.isArray(p.done) ? p.done : []
  };
}

export function clampDaily(n) {
  const v = Math.round(Number(n));
  if (!Number.isFinite(v)) return 20;
  if (v < DAILY_MIN) return DAILY_MIN;
  if (v > DAILY_MAX) return DAILY_MAX;
  return v;
}

export function setDailyNew(state, n) {
  state.settings.dailyNew = clampDaily(n);
  return state;
}

export function setCurrentBook(state, bookId) {
  if (!BOOK_IDS.includes(bookId)) return state;
  state.settings.currentBook = bookId;
  return state;
}

export function bookProgress(state, bookId) {
  if (!state.books[bookId]) state.books[bookId] = {};
  return state.books[bookId];
}

export function getProgress(state, bookId, word) {
  const bp = state.books[bookId];
  return (bp && bp[word]) || null;
}

export function resetBook(state, bookId) {
  delete state.books[bookId];
  const prefix = bookId + "::";
  state.wrongBook = state.wrongBook.filter((k) => !k.startsWith(prefix));
  state.starred = state.starred.filter((k) => !k.startsWith(prefix));
  if (state.todayPlan && state.todayPlan.book === bookId) state.todayPlan = null;
  return state;
}

export function clearAllRecords(state) {
  state.books = {};
  state.wrongBook = [];
  state.starred = [];
  state.todayPlan = null;
  state.history = { sessions: 0, reviews: 0, learned: 0 };
  return state;
}

export function toggleStar(state, bookId, word) {
  const key = entryKey(bookId, word);
  const i = state.starred.indexOf(key);
  if (i >= 0) state.starred.splice(i, 1);
  else state.starred.push(key);
  return i < 0;
}

export function isStarred(state, bookId, word) {
  return state.starred.includes(entryKey(bookId, word));
}

export function addWrong(state, bookId, word) {
  const key = entryKey(bookId, word);
  if (!state.wrongBook.includes(key)) state.wrongBook.push(key);
}

export function removeWrong(state, bookId, word) {
  const key = entryKey(bookId, word);
  const i = state.wrongBook.indexOf(key);
  if (i >= 0) state.wrongBook.splice(i, 1);
}

export function splitKey(key) {
  const i = key.indexOf("::");
  return { book: key.slice(0, i), word: key.slice(i + 2) };
}