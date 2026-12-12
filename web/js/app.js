import { store } from "./store.js";
import * as S from "./state.js";
import * as P from "./plan.js";
import { createSession } from "./session.js";
import { createDictation } from "./dictate.js";
import { createCardTimer, shouldTimeCard, CARD_SECONDS } from "./timer.js";
import { nextStageOf, isMastered } from "./srs.js";
import { BOOK_LIST, getBook, findWord } from "./data/index.js";
import * as R from "./render.js";
import { filterRows, sortRows, allSelected, toggleSelectAll } from "./list.js";

const $ = (id) => document.getElementById(id);

const app = {
  state: null,
  today: "",
  view: "home",
  session: null,
  special: false,
  flipped: false,
  startedAt: 0,
  summary: null,
  selected: new Set(),
  rowKeys: [],
  query: "",
  wrongSort: "count",
  favSort: "alpha",
  modal: null,
  bannerKind: null,
  dict: null,
  dictItems: [],
  dictBook: {},
  dictPhase: "ask",
  dictBack: "wrong",
  undo: null
};

/* ================= 启动 ================= */
async function boot() {
  store.onChange = () => { updateStatus(); };
  const info = await store.info();

  if (!info) {
    showBanner("未连接本地数据服务，这次的学习记录只会暂存在浏览器里。请用「启动背单词.cmd」打开。", "err");
    $("sidePath").textContent = "未连接";
  } else {
    $("sidePath").textContent = store.dataPath;
  }

  const res = await store.load();
  if (res.corrupt) {
    showBanner("数据文件损坏，已改名留档：" + (res.backup || "（未知路径）") + "。请用「从文件恢复」导回备份。", "err");
  } else if (res.offline && info) {
    showBanner("读取数据失败，暂时使用浏览器里的副本。", "warn");
  }

  app.state = S.ensureShape(res.state);
  app.today = S.todayKey();
  P.ensureTodayPlan(app.state, app.today, app.state.settings.currentBook);

  route();

  // 第一次用（还没有数据文件）就先落一次盘，让 data.json 立刻存在，方便用户找到和备份
  if (info && !res.corrupt && !res.state) saveNow();

  heartbeat();
}

function heartbeat() {
  setInterval(() => { fetch("/api/ping", { cache: "no-store" }).catch(() => { }); }, 5000);
}

function updateStatus() {
  const t = R.statusText(store);
  const el = $("sideSaved");
  if (el) el.textContent = t;
  if (store.saveError && app.bannerKind !== "save") {
    showBanner("保存失败（" + store.saveError + "），数据已暂存，请点重试。", "warn", "重试", () => {
      store.saveError = null;
      saveNow().then(() => hideBanner());
    });
  }
}

let bannerTimer = null;
function showBanner(text, kind, btnText, onClick) {
  const el = $("banner");
  $("bannerText").textContent = text;
  el.className = "banner" + (kind === "warn" ? " warn" : "");
  el.hidden = false;
  const btn = $("bannerBtn");
  if (btnText) {
    btn.hidden = false;
    btn.textContent = btnText;
    btn.onclick = onClick;
  } else {
    btn.hidden = true;
    btn.onclick = null;
  }
  app.bannerKind = kind === "warn" ? "save" : "err";
}
function hideBanner() {
  $("banner").hidden = true;
  app.bannerKind = null;
}

/* ================= 保存 ================= */
let saveTimer = null;
function save() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => { saveNow(); }, 300);
}

async function saveNow() {
  if (!app.state) return { ok: true };
  app.state.savedAt = new Date().toISOString();
  const r = await store.save(app.state);
  updateStatus();
  if (r.ok) hideBanner();
  return r;
}

window.addEventListener("beforeunload", () => {
  if (!app.state) return;
  try {
    navigator.sendBeacon("/api/state", new Blob([JSON.stringify(app.state)], { type: "application/json" }));
  } catch (_) { /* ignore */ }
});

/* ================= 路由 ================= */
function route() {
  const raw = (location.hash || "#home").slice(1);
  const known = ["home", "study", "summary", "library", "wrong", "fav", "dictate"];
  const view = known.includes(raw) ? raw : "home";

  document.body.classList.toggle("focus", view === "study" || view === "dictate");
  if (view !== "study") stopCardTimer();

  if (view === "study" && !app.session) {
    startPlanSession();
    return;
  }
  if (view === "dictate" && !app.dict) {
    location.hash = app.dictBack || "wrong";
    return;
  }
  app.view = view;
  document.querySelectorAll(".nav a").forEach((a) => {
    a.classList.toggle("on", a.dataset.nav === view);
  });
  render();
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", route);

/* ================= 渲染分发 ================= */
function render() {
  switch (app.view) {
    case "study": return renderStudyView();
    case "dictate": return renderDictateView();
    case "summary": return renderSummaryView();
    case "library": return renderLibraryView();
    case "wrong": return renderListView("wrong");
    case "fav": return renderListView("fav");
    default: return renderHomeView();
  }
}

function renderHomeView() {
  const state = app.state;
  const plan = app.state.todayPlan;
  const bookId = plan ? plan.book : state.settings.currentBook;
  const summary = P.bookSummary(state, bookId);
  $("main").innerHTML = R.renderHome({
    state,
    plan,
    stats: P.planStats(state),
    summary,
    book: getBook(bookId),
    store,
    today: app.today,
    wrongCount: state.wrongBook.length,
    starCount: state.starred.length
  });
}

function renderLibraryView() {
  const books = BOOK_LIST.map((b) => P.bookSummary(app.state, b.id));
  $("main").innerHTML = R.renderLibrary({ state: app.state, books });
}

function renderListView(kind) {
  const rows = buildRows(kind);
  app.rowKeys = rows.map((r) => r.key);
  $("main").innerHTML = R.renderList({
    rows,
    kind,
    query: app.query,
    sort: kind === "wrong" ? app.wrongSort : app.favSort,
    selected: app.selected
  });
}

/** 只刷新列表区：输入框节点保持不动，中文输入法的拼写过程才不会被整页重渲染打断 */
function refreshListArea() {
  const kind = app.view;
  if (kind !== "wrong" && kind !== "fav") return;
  const rows = buildRows(kind);
  app.rowKeys = rows.map((r) => r.key);
  const area = $("listArea");
  if (area) area.innerHTML = R.renderListBody({ rows, kind, selected: app.selected });
  const cnt = $("listCount");
  if (cnt) cnt.textContent = rows.length + " 个词";
  const allBtn = $("selAllBtn");
  if (allBtn) allBtn.textContent = allSelected(app.selected, app.rowKeys) ? "取消全选" : "全选";
}

function updateSelbar() {
  const bar = document.querySelector(".selbar");
  if (!bar) return;
  const n = app.selected.size;
  bar.classList.toggle("on", n > 0);
  const span = bar.querySelector("span");
  if (span) span.textContent = "已选 " + n + " 个";
}

/** 全选后原地更新勾选状态，不整页重渲染，列表滚动位置不跳 */
function selectAllVisible() {
  const on = toggleSelectAll(app.selected, app.rowKeys);
  document.querySelectorAll(".item .chk").forEach((c) => {
    c.classList.toggle("on", app.selected.has(c.dataset.key));
  });
  const btn = $("selAllBtn");
  if (btn) btn.textContent = on ? "取消全选" : "全选";
  updateSelbar();
}

function buildRows(kind) {
  const keys = kind === "wrong" ? app.state.wrongBook : app.state.starred;
  let rows = keys.map((key) => {
    const { book, word } = S.splitKey(key);
    const data = findWord(book, word);
    if (!data) return null;
    const pr = S.getProgress(app.state, book, word);
    return {
      key,
      book,
      w: data.w,
      p: data.p,
      cn: data.cn,
      wrongCount: pr ? pr.wrongCount || 0 : 0,
      stageText: !pr ? "未学" : isMastered(pr) ? "已掌握" : "复习中",
      recent: pr ? pr.lastSeenAt || "" : "",
      star: kind === "fav" ? true : S.isStarred(app.state, book, word)
    };
  }).filter(Boolean);

  const q = app.query.trim().toLowerCase();
  const filtered = filterRows(rows, q);
  return sortRows(filtered, kind === "wrong" ? app.wrongSort : app.favSort);
}

/* ================= 学习会话 ================= */
function startPlanSession(itemsOverride) {
  const plan = app.state.todayPlan;
  if (!plan) { location.hash = "home"; return; }

  const items = itemsOverride || P.buildBatch(app.state);
  if (!items.length) {
    toast("今天的任务已经完成了");
    app.session = null;
    location.hash = "home";
    return;
  }

  const bookId = plan.book;
  app.session = createSession({
    items,
    today: app.today,
    mode: "plan",
    getProgress: (w) => S.getProgress(app.state, bookId, w),
    setProgress: (w, v) => {
      if (!app.state.books[bookId]) app.state.books[bookId] = {};
      app.state.books[bookId][w] = v;
    }
  });
  app.special = false;
  app.flipped = false;
  app.undo = null;
  app.startedAt = Date.now();
  app.view = "study";
  app.session.markShown(Date.now());
  document.body.classList.add("focus");
  renderStudyView();
}

function openStudyItems(items) {
  if (!items.length) { toast("没有可背的词"); return; }
  app.session = createSession({
    items,
    today: app.today,
    mode: "special",
    getProgress: (w) => {
      const bookId = app.state.settings.currentBook;
      return S.getProgress(app.state, bookId, w);
    },
    setProgress: (w, v) => {
      const bookId = app.state.settings.currentBook;
      if (!app.state.books[bookId]) app.state.books[bookId] = {};
      app.state.books[bookId][w] = v;
    }
  });
  app.special = true;
  app.flipped = false;
  app.undo = null;
  app.startedAt = Date.now();
  app.view = "study";
  app.session.markShown(Date.now());
  document.body.classList.add("focus");
  location.hash = "study";
  renderStudyView();
}

function renderStudyView() {
  const s = app.session;
  if (!s) { location.hash = "home"; return; }
  if (s.finished()) { finishSession(); return; }

  const cur = s.current();
  const bookId = app.special ? app.state.settings.currentBook : app.state.todayPlan.book;
  const word = findWord(bookId, cur.w);
  const done = s.completed.length;

  $("main").innerHTML = R.renderStudy({
    session: s,
    word,
    stage: cur.stage,
    flipped: app.flipped,
    starred: S.isStarred(app.state, bookId, cur.w),
    progressText: "已完成 " + done + " / " + s.total + " 个",
    pct: Math.round((done / s.total) * 100),
    timed: shouldTimeCard(cur.stage, app.flipped),
    seconds: CARD_SECONDS,
    canUndo: !!app.undo
  });

  startCardTimer();
}

/* ================= 20 秒倒计时 ================= */
const cardTimer = createCardTimer({ seconds: CARD_SECONDS });
let cardTickId = null;

function startCardTimer() {
  stopCardTimer();
  const cur = app.session && app.session.current();
  if (app.view !== "study" || !cur) return;
  if (!shouldTimeCard(cur.stage, app.flipped)) return;
  cardTimer.start();
  paintTimer();
  cardTickId = setInterval(cardTick, 250);
}

function stopCardTimer() {
  if (cardTickId) { clearInterval(cardTickId); cardTickId = null; }
  cardTimer.stop();
}

function paintTimer() {
  const el = $("studyTimer");
  if (!el) return;
  const left = cardTimer.remainingSeconds();
  el.textContent = String(left);
  el.classList.toggle("warn", left <= 5);
  const fill = $("timerFill");
  if (fill) fill.style.width = cardTimer.percent() + "%";
}

function cardTick() {
  if (document.hidden) return; // 切走窗口不计时，回来接着算
  paintTimer();
  if (!cardTimer.expired()) return;
  stopCardTimer();
  onCardTimeout();
}

function onCardTimeout() {
  const s = app.session;
  if (!s || app.view !== "study") return;
  const cur = s.current();
  if (!cur) return;
  toast(CARD_SECONDS + " 秒到，这个先记「模糊」，稍后会再出现");
  answer("fuzzy", true);
}

function flipCard() {
  const cur = app.session && app.session.current();
  if (!cur || cur.stage === 1) return;
  app.flipped = true;
  renderStudyView();
}

function answer(kind, force) {
  const s = app.session;
  if (!s) return;
  const cur = s.current();
  if (!cur) return;
  // 正常路径要求先翻面再作答；倒计时到点是程序代答，用 force 放行
  if (cur.stage !== 1 && !app.flipped && !force) return;

  // 先拍快照，供「上一个」撤销
  const bookIdBefore = app.special ? app.state.settings.currentBook : app.state.todayPlan.book;
  const wordKey = S.entryKey(bookIdBefore, cur.w);
  const prevProgress = S.getProgress(app.state, bookIdBefore, cur.w);
  app.undo = {
    session: s,
    bookId: bookIdBefore,
    word: cur.w,
    key: wordKey,
    snapshot: s.snapshot(),
    progress: prevProgress ? { ...prevProgress } : null,
    wasWrong: app.state.wrongBook.includes(wordKey),
    wasDone: !!(app.state.todayPlan && app.state.todayPlan.done.includes(cur.w))
  };

  const r = s.answer(kind, new Date());
  if (!r) { app.undo = null; return; }

  const bookId = app.special ? app.state.settings.currentBook : app.state.todayPlan.book;
  if (kind === "no") S.addWrong(app.state, bookId, r.w);
  if (r.completedNow && !app.special) P.markDone(app.state, r.w);

  app.flipped = false;
  save();

  if (s.finished()) finishSession();
  else {
    s.markShown(Date.now());
    renderStudyView();
  }
}

function finishSession() {
  const s = app.session;
  if (!s) { location.hash = "home"; return; }
  stopCardTimer();
  const seconds = Math.max(1, Math.round((Date.now() - app.startedAt) / 1000));
  app.summary = { seconds, special: app.special, session: s };
  app.state.history.sessions = (app.state.history.sessions || 0) + 1;
  save();
  app.view = "summary";
  location.hash = "summary";
  renderSummaryView();
}

function renderSummaryView() {
  if (!app.summary) { location.hash = "home"; return; }
  $("main").innerHTML = R.renderSummary({
    session: app.summary.session,
    seconds: app.summary.seconds,
    isSpecial: app.summary.special,
    canUndo: !!app.undo
  });
}

/* ================= 上一个（撤销上一张） ================= */
function undoLast() {
  const u = app.undo;
  if (!u || !app.session || u.session !== app.session) {
    toast("没有可以返回的上一步");
    return;
  }

  app.session.restore(u.snapshot);

  if (u.progress) {
    if (!app.state.books[u.bookId]) app.state.books[u.bookId] = {};
    app.state.books[u.bookId][u.word] = u.progress;
  } else if (app.state.books[u.bookId]) {
    delete app.state.books[u.bookId][u.word];
  }

  const wi = app.state.wrongBook.indexOf(u.key);
  if (!u.wasWrong && wi >= 0) app.state.wrongBook.splice(wi, 1);
  if (u.wasWrong && wi < 0) app.state.wrongBook.push(u.key);

  if (app.state.todayPlan) {
    const done = app.state.todayPlan.done;
    const di = done.indexOf(u.word);
    if (!u.wasDone && di >= 0) done.splice(di, 1);
    if (u.wasDone && di < 0) done.push(u.word);
  }

  app.undo = null;
  app.flipped = false;
  app.summary = null;
  save();

  document.body.classList.add("focus");
  app.view = "study";
  if (location.hash !== "#study") location.hash = "study";
  renderStudyView();
  toast("已返回上一个：" + u.word);
}

/* ================= 单词默写 ================= */
function startDictation(items, back) {
  const list = (items || []).filter((x) => x && x.w);
  if (!list.length) { toast("没有可默写的词"); return; }

  app.dictItems = list.map((x) => ({ w: x.w, book: x.book }));
  app.dictBook = {};
  app.dictItems.forEach((x) => { app.dictBook[x.w] = x.book; });
  app.dict = createDictation(app.dictItems);
  app.dictPhase = "ask";
  app.dictBack = back || (app.view === "fav" ? "fav" : "wrong");
  app.selected.clear();
  app.view = "dictate";
  document.body.classList.add("focus");
  if (location.hash !== "#dictate") location.hash = "dictate";
  renderDictateView();
}

function renderDictateView() {
  const d = app.dict;
  if (!d) { location.hash = app.dictBack || "wrong"; return; }
  const cur = d.current();
  const word = cur ? findWord(app.dictBook[cur.w] || app.state.settings.currentBook, cur.w) : null;
  $("main").innerHTML = R.renderDictate({
    dict: d,
    phase: app.dictPhase,
    word,
    back: app.dictBack === "fav" ? "收藏" : "错词本"
  });
  const inp = $("dictInput");
  if (inp) inp.focus();
}

function dictRecordWrong(word) {
  const book = app.dictBook[word];
  if (book) S.addWrong(app.state, book, word);
  save();
}

function dictSubmit() {
  const d = app.dict;
  if (!d) return;
  if (app.dictPhase === "reveal") { dictNext(); return; }

  const inp = $("dictInput");
  const r = d.check(inp ? inp.value : "");
  if (!r) return;

  if (r.correct) {
    d.commit();
    app.dictPhase = "ask";
    toast("✓ 拼对了：" + r.expected);
    renderDictateView();
  } else {
    // 判错但不推进，先把正确拼写亮出来，等她点「下一个」
    app.dictPhase = "reveal";
    dictRecordWrong(r.w);
    renderDictateView();
  }
}

function dictNext() {
  const d = app.dict;
  if (!d) return;
  d.commit();
  app.dictPhase = "ask";
  renderDictateView();
}

function dictGiveUp() {
  const d = app.dict;
  if (!d) return;
  const r = d.giveUp();
  if (!r) return;
  app.dictPhase = "reveal";
  dictRecordWrong(r.w);
  renderDictateView();
}

function exitDictation() {
  app.dict = null;
  app.dictPhase = "ask";
  document.body.classList.remove("focus");
  location.hash = app.dictBack || "wrong";
}

/* ================= 交互动作 ================= */
document.addEventListener("click", (e) => {
  const target = e.target.closest("[data-act]");
  if (!target) return;
  const act = target.dataset.act;
  if (!act) return;

  switch (act) {
    case "start-study":
      app.session = null;
      location.hash = "study";
      route();
      break;

    case "exit-study":
      app.session = null;
      app.flipped = false;
      app.undo = null;
      stopCardTimer();
      document.body.classList.remove("focus");
      location.hash = "home";
      break;

    case "flip": flipCard(); break;
    case "undo": undoLast(); break;
    case "fb-no": answer("no"); break;
    case "fb-fuzzy": answer("fuzzy"); break;
    case "fb-know": answer("know"); break;

    case "star-current": {
      const cur = app.session && app.session.current();
      if (!cur) return;
      const bookId = app.special ? app.state.settings.currentBook : app.state.todayPlan.book;
      const on = S.toggleStar(app.state, bookId, cur.w);
      save();
      renderStudyView();
      toast(on ? "已收藏「" + cur.w + "」" : "已取消收藏「" + cur.w + "」");
      break;
    }

    case "again":
      app.session = null;
      location.hash = "study";
      break;

    case "go-home":
      app.summary = null;
      location.hash = "home";
      break;

    case "open-wrong": location.hash = "wrong"; break;

    case "switch-book": {
      const id = target.dataset.book;
      if (!id || id === app.state.settings.currentBook) return;
      askConfirm({
        title: "切换到「" + getBook(id).name + "」？",
        text: "两本书的进度互不影响。今天已经生成的任务仍按原词书走完，明天起按新词书安排。",
        okText: "切换",
        onOk: () => {
          S.setCurrentBook(app.state, id);
          P.ensureTodayPlan(app.state, app.today, id);
          save();
          render();
          toast("已切换到" + getBook(id).name);
        }
      });
      break;
    }

    case "set-daily": {
      const n = Number(target.dataset.n);
      S.setDailyNew(app.state, n);
      save();
      render();
      toast("明天的每日新词数改为 " + app.state.settings.dailyNew + " 个");
      break;
    }

    case "reset-book": {
      const bookId = app.state.settings.currentBook;
      askConfirm({
        title: "重置「" + getBook(bookId).name + "」？",
        text: "这本书的进度、错词、收藏都会被清空，无法撤销。其他两本不受影响。",
        needWord: "重置",
        okText: "重置",
        danger: true,
        onOk: () => {
          S.resetBook(app.state, bookId);
          app.session = null;
          P.ensureTodayPlan(app.state, app.today, bookId);
          save();
          render();
          toast("已重置，这本书从零开始");
        }
      });
      break;
    }

    case "clear-all": {
      askConfirm({
        title: "清空全部记忆记录？",
        text: "三本词书的进度、错词本、收藏和今天的任务都会清空，无法撤销。",
        needWord: "重置",
        okText: "全部清空",
        danger: true,
        onOk: () => {
          S.clearAllRecords(app.state);
          app.session = null;
          P.ensureTodayPlan(app.state, app.today, app.state.settings.currentBook);
          save();
          render();
          toast("已清空全部记录");
        }
      });
      break;
    }

    case "toggle-sel": {
      const key = target.dataset.key;
      const on = !app.selected.has(key);
      if (on) app.selected.add(key);
      else app.selected.delete(key);
      target.classList.toggle("on", on);
      updateSelbar();
      break;
    }

    case "clear-sel": {
      app.selected.clear();
      document.querySelectorAll(".item .chk").forEach((c) => c.classList.remove("on"));
      const allBtn = $("selAllBtn");
      if (allBtn) allBtn.textContent = "全选";
      updateSelbar();
      break;
    }

    case "select-all":
      selectAllVisible();
      break;

    case "toggle-star": {
      const key = target.dataset.key;
      const { book, word } = S.splitKey(key);
      S.toggleStar(app.state, book, word);
      save();
      render();
      break;
    }

    case "study-one": {
      const key = target.dataset.key;
      const { book, word } = S.splitKey(key);
      const pr = S.getProgress(app.state, book, word);
      const prevBook = app.state.settings.currentBook;
      if (book !== prevBook) {
        S.setCurrentBook(app.state, book);
        save();
      }
      openStudyItems([{ w: word, kind: "special", stage: nextStageOf(pr) }]);
      break;
    }

    case "dictate-one": {
      const { book, word } = S.splitKey(target.dataset.key);
      startDictation([{ w: word, book }], app.view);
      break;
    }

    case "dictate-selected": {
      const items = [...app.selected].map((key) => {
        const { book, word } = S.splitKey(key);
        return { w: word, book };
      }).filter((x) => x.w);
      if (!items.length) { toast("先勾选要默写的词"); return; }
      startDictation(items, app.view);
      break;
    }

    case "dict-submit": dictSubmit(); break;
    case "dict-giveup": dictGiveUp(); break;
    case "dict-next": dictNext(); break;
    case "dict-exit": exitDictation(); break;

    case "dict-again": {
      startDictation(app.dictItems.slice(), app.dictBack);
      break;
    }

    case "study-selected": {
      const items = [...app.selected].map((key) => {
        const { book, word } = S.splitKey(key);
        if (book !== app.state.settings.currentBook) S.setCurrentBook(app.state, book);
        const pr = S.getProgress(app.state, book, word);
        return { w: word, kind: "special", stage: nextStageOf(pr) };
      }).filter((x) => x.w);
      app.selected.clear();
      openStudyItems(items);
      break;
    }

    case "set-sort": {
      const sort = target.dataset.sort;
      if (app.view === "wrong") app.wrongSort = sort;
      else app.favSort = sort;
      render();
      break;
    }

    case "extend-plan": {
      const added = P.extendPlan(app.state, 10);
      if (!added) { toast("今天没有任务可以追加"); return; }
      save();
      render();
      toast("已追加 10 个新词");
      break;
    }

    case "show-detail": {
      const st = P.planStats(app.state);
      toast("共 " + st.total + " 个词：" + st.reviewTotal + " 个复习 + " + st.newTotal + " 个新词");
      break;
    }

    case "export-backup": exportBackup(); break;
    case "pick-restore": pickRestore(); break;

    case "modal-cancel":
    case "modal-mask":
      if (act === "modal-mask" && e.target !== target) break;
      app.modal = null;
      renderModal();
      break;

    case "modal-ok": confirmModal(); break;
  }
});

document.addEventListener("input", (e) => {
  const t = e.target;
  if (t.dataset.act === "search") {
    app.query = t.value;
    // 输入法还在拼（拼音未上屏）时先不刷新，等 compositionend 再过滤，否则中文候选会被打断
    if (!e.isComposing) refreshListArea();
    return;
  }
  if (t.dataset.act === "daily-input") {
    const v = String(t.value).replace(/[^\d]/g, "");
    t.value = v;
  }
});

document.addEventListener("compositionend", (e) => {
  const t = e.target;
  if (t && t.dataset && t.dataset.act === "search") {
    app.query = t.value;
    refreshListArea();
  }
});

document.addEventListener("change", (e) => {
  const t = e.target;
  if (t.dataset.act === "daily-input") {
    const n = Number(t.value || 20);
    S.setDailyNew(app.state, n);
    save();
    render();
    toast("明天的每日新词数改为 " + app.state.settings.dailyNew + " 个");
  }
});

document.addEventListener("keydown", (e) => {
  if (app.modal) {
    if (e.key === "Enter") { e.preventDefault(); confirmModal(); }
    if (e.key === "Escape") { app.modal = null; renderModal(); }
    return;
  }
  if (app.view === "dictate") {
    if (e.key === "Enter") { e.preventDefault(); dictSubmit(); return; }
    if (e.key === "Escape") { e.preventDefault(); exitDictation(); }
    return;
  }
  if (app.view === "summary") {
    if (e.key === "ArrowLeft") { e.preventDefault(); undoLast(); }
    return;
  }
  if (app.view !== "study" || !app.session) return;
  const tag = (document.activeElement && document.activeElement.tagName) || "";
  if (tag === "INPUT" || tag === "TEXTAREA") return;

  const cur = app.session.current();
  if (!cur) return;

  if (e.code === "Space") {
    e.preventDefault();
    if (cur.stage !== 1 && !app.flipped) flipCard();
    else answer("know");
    return;
  }
  if (e.key === "1") { e.preventDefault(); answer("no"); }
  if (e.key === "2") { e.preventDefault(); answer("fuzzy"); }
  if (e.key === "3") { e.preventDefault(); answer("know"); }
  if (e.key === "ArrowLeft") { e.preventDefault(); undoLast(); }
});

/* ================= 弹窗 ================= */
function askConfirm(opts) {
  app.modal = { ...opts, value: "" };
  renderModal();
}

function renderModal() {
  const old = $("modalRoot");
  if (old) old.remove();
  if (!app.modal) return;
  const wrap = document.createElement("div");
  wrap.id = "modalRoot";
  wrap.innerHTML = R.renderConfirmModal({
    title: app.modal.title,
    text: app.modal.text,
    word: app.modal.needWord || "",
    okText: app.modal.okText
  });
  document.body.appendChild(wrap);
  const input = $("confirmInput");
  if (input) {
    if (!app.modal.needWord) input.style.display = "none";
    setTimeout(() => { if (app.modal && app.modal.needWord) input.focus(); }, 30);
    input.addEventListener("input", () => { app.modal.value = input.value; });
  }
}

function confirmModal() {
  const m = app.modal;
  if (!m) return;
  if (m.needWord) {
    const val = ($("confirmInput") && $("confirmInput").value || "").trim();
    if (val !== m.needWord) {
      toast("输入不正确，已取消", true);
      app.modal = null;
      renderModal();
      return;
    }
  }
  app.modal = null;
  renderModal();
  if (m.onOk) m.onOk();
}

/* ================= 备份与恢复 ================= */
async function exportBackup() {
  try {
    const r = await fetch("/api/state", { cache: "no-store" });
    const j = await r.json();
    if (!j.exists) { toast("还没有可备份的数据"); return; }
    const text = JSON.stringify(j.data, null, 2);
    const blob = new Blob([text], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "背单词数据_" + app.today + ".json";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 3000);
    toast("已导出备份文件");
  } catch (e) {
    toast("导出失败：" + e.message, true);
  }
}

function pickRestore() {
  const input = document.createElement("input");
  input.type = "file";
  input.accept = ".json,application/json";
  input.onchange = () => {
    const file = input.files && input.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      let parsed;
      try {
        parsed = JSON.parse(String(reader.result));
      } catch (e) {
        toast("这个文件不是合法的 JSON", true);
        return;
      }
      if (!parsed || typeof parsed !== "object" || !parsed.settings) {
        toast("这份文件看起来不是背单词的数据", true);
        return;
      }
      askConfirm({
        title: "用这份备份覆盖当前数据？",
        text: "当前进度会被这份文件替换，建议先导出一次备份。",
        okText: "覆盖",
        onOk: async () => {
          app.state = S.ensureShape(parsed);
          P.ensureTodayPlan(app.state, app.today, app.state.settings.currentBook);
          const r = await saveNow();
          if (!r.ok) { toast("恢复后保存失败：" + r.error, true); return; }
          app.session = null;
          location.hash = "home";
          route();
          toast("已恢复，共 " + (app.state.wrongBook.length) + " 个错词记录");
        }
      });
    };
    reader.readAsText(file, "utf-8");
  };
  input.click();
}

/* ================= 提示 ================= */
let toastTimer = null;
function toast(msg, isErr) {
  const el = $("toast");
  el.textContent = msg;
  el.className = "toast on" + (isErr ? " err" : "");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.className = "toast"; }, 2400);
}

boot();