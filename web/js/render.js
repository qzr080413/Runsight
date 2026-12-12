import { stageName } from "./srs.js";

export function esc(s) {
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function hhmm(d) {
  if (!d) return "";
  return String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
}

export function statusText(store) {
  if (!store.online) return "未连接本地服务";
  if (store.saveError) return "保存失败";
  return store.lastSavedAt ? "已保存 " + hhmm(store.lastSavedAt) : "已连接";
}

/* ================= 首页 ================= */
export function renderHome(ctx) {
  const { state, plan, stats, summary, book, store, today } = ctx;
  const finished = stats.total > 0 && stats.done >= stats.total;
  const pct = stats.percent;
  const remaining = stats.remaining;
  const reviewLeft = stats.remainingReview;

  const ring = 'background:conic-gradient(#2563eb 0 ' + pct + '%,#eef0f2 0)';

  let title;
  if (stats.total === 0) title = "这本书的新词已经学完了";
  else if (finished) title = "今天的任务完成了";
  else title = "还剩 " + remaining + " 个词，先复习再学新词";

  const mainBtn = stats.total === 0 || finished
    ? '<button class="btn solid" data-act="extend-plan">再多背 10 个</button>'
    : '<button class="btn solid" data-act="start-study">开始学习</button>';
  const subBtn = finished || stats.total === 0
    ? '<button class="btn" data-act="open-wrong">去错词本</button>'
    : '<button class="btn" data-act="show-detail">看任务明细</button>';

  const dateStr = today.slice(5).replace("-", "月") + "日";

  const doneSet = new Set((plan && plan.done) || []);
  const newDone = ((plan && plan.newIds) || []).filter((w) => doneSet.has(w)).length;
  const revGoal = stats.reviewTotal || 0;
  const revDone = ((plan && plan.reviewIds) || []).filter((w) => doneSet.has(w)).length;
  const ratio = (a, b) => (b > 0 ? Math.min(100, Math.round((a / b) * 100)) : 0);

  return `
<div class="page">
  <div class="topbar">
    <div class="left">
      <h1>${esc(book.name)}</h1>
      <button class="btn sm" onclick="location.hash='library'">切换</button>
    </div>
    <span class="muted">${dateStr} · ${esc(statusText(store))}</span>
  </div>

  <div class="task${finished ? " done" : ""}">
    <div class="ring" style="${ring}"><div class="in"><b>${pct}%</b><span>已完成</span></div></div>
    <div class="task-main">
      <div class="kicker">今天的任务</div>
      <h2>${esc(title)}</h2>
      <div class="statcards">
        <div class="stat">
          <span class="si"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4"/><path d="M10 12h5M10 16h5"/></svg></span>
          <div class="sv"><b>${stats.newTotal}</b><span>个</span></div>
          <div class="sl">今日新词</div>
          <div class="sbar"><i style="width:${ratio(newDone, stats.newTotal)}%"></i></div>
        </div>
        <div class="stat">
          <span class="si"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12a8 8 0 1 1-2.3-5.6"/><path d="M20 4v4h-4"/></svg></span>
          <div class="sv"><b>${reviewLeft}</b><span>个</span></div>
          <div class="sl">待复习</div>
          <div class="sbar"><i style="width:${ratio(revDone, revGoal)}%"></i></div>
        </div>
        <div class="stat">
          <span class="si"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg></span>
          <div class="sv"><b>${stats.done}</b><span>个</span></div>
          <div class="sl">已完成</div>
          <div class="sbar"><i style="width:${ratio(stats.done, stats.total)}%"></i></div>
        </div>
      </div>
    </div>
    <div class="task-act">${mainBtn}${subBtn}</div>
  </div>

  <div class="sec-title">当前词书进度</div>
  <div class="card">
    <div class="bar-row">
      <div class="bar"><i style="width:${summary.percent}%"></i></div>
      <span>已学 ${summary.learned} / ${summary.total} · 已掌握 ${summary.mastered}</span>
    </div>
  </div>

  <div class="sec-title">继续</div>
  <div class="entries">
    <a class="entry" href="#wrong">
      <div class="t"><b>错词本</b><span>${ctx.wrongCount ? "共 " + ctx.wrongCount + " 个词" : "还没有错词"}</span></div>
      <span class="n">${ctx.wrongCount}</span>
    </a>
    <a class="entry" href="#fav">
      <div class="t"><b>收藏</b><span>${ctx.starCount ? "共 " + ctx.starCount + " 个词" : "还没收藏单词"}</span></div>
      <span class="n">${ctx.starCount}</span>
    </a>
  </div>

  <div class="databar">
    <span class="p">${esc(store.dataPath || "未连接数据文件")}</span>
    <span class="sp"></span>
    <button class="btn sm" data-act="export-backup">导出备份</button>
    <button class="btn sm" data-act="pick-restore">从文件恢复</button>
  </div>
</div>`;
}

/* ================= 学习会话 ================= */
export function renderStudyCard(ctx) {
  const { word, stage, flipped } = ctx;
  if (!word) return '<div class="qcard"><div class="hint">这一组已经结束</div></div>';

  const letters = word.w.split("").map((c) => "<b>" + esc(c) + "</b>").join("");
  const cols = (word.col || []).map((c) => "<b>" + esc(c) + "</b>").join("");

  if (stage === 1) {
    return `<div class="qcard">
      <div class="hint">先理解这个词怎么用</div>
      <div class="word">${esc(word.w)}</div>
      <div class="ph">${esc(word.p)}</div>
      <div class="cn"><em>${esc(word.pos)}</em>${esc(word.cn)}</div>
      <div class="ex">${esc(word.ex)}<span>${esc(word.excn)}</span></div>
      <div class="cols">${cols}</div>
    </div>`;
  }

  if (stage === 2) {
    if (!flipped) {
      return `<div class="qcard">
        <div class="hint">这个单词是什么意思？想好了再翻面</div>
        <div class="word">${esc(word.w)}</div>
        <div class="ph">${esc(word.p)}</div>
        <div class="flip-row"><button class="btn solid" data-act="flip">看答案</button></div>
      </div>`;
    }
    return `<div class="qcard">
      <div class="word" style="font-size:30px">${esc(word.w)}</div>
      <div class="cn" style="margin-top:18px"><em>${esc(word.pos)}</em>${esc(word.cn)}</div>
      <div class="ex">${esc(word.ex)}<span>${esc(word.excn)}</span></div>
    </div>`;
  }

  if (!flipped) {
    return `<div class="qcard">
      <div class="hint">这个意思，英文怎么拼？</div>
      <div class="cn big">${esc(word.cn)}</div>
      <div class="ph" style="margin-top:12px">${esc(word.pos)}</div>
      <div class="flip-row"><button class="btn solid" data-act="flip">看答案</button></div>
    </div>`;
  }
  return `<div class="qcard">
    <div class="word" style="font-size:34px">${esc(word.w)}</div>
    <div class="ph">${esc(word.p)}</div>
    <div class="letters">${letters}</div>
    <div class="cn" style="margin-top:16px"><em>${esc(word.pos)}</em>${esc(word.cn)}</div>
  </div>`;
}

export function renderStudy(ctx) {
  const { session, stage, progressText, pct, flipped, word, starred, timed, seconds, canUndo } = ctx;
  const disabled = stage !== 1 && !flipped ? " dim" : "";
  const star = `<div class="cardstar${starred ? " on" : ""}" data-act="star-current" title="收藏这个单词">${starred ? "★" : "☆"}</div>`;
  const back = `<button class="btn b0${canUndo ? "" : " dim"}" data-act="undo"${canUndo ? "" : " disabled"}>上一个</button>`;
  const secs = seconds || 20;
  const timerRow = timed
    ? `<div class="r2">
        <span class="timer" id="studyTimer">${secs}</span>
        <span class="timerlabel">秒后自动跳过</span>
        <div class="tbar"><i id="timerFill" style="width:100%"></i></div>
      </div>`
    : `<div class="r2"><span class="timerlabel">阅读卡 · 不计时</span></div>`;
  return `
<div class="page">
  <div class="study-top">
    <div class="r1">
      <span class="stage ${stage === 2 ? "s2" : stage === 3 ? "s3" : ""}">${esc(stageName(stage))}</span>
      <span class="meta">${esc(progressText)}</span>
      <button class="btn sm" data-act="exit-study">退出</button>
    </div>
    ${timerRow}
    <div class="lbar"><i style="width:${pct}%"></i></div>
  </div>
  <div class="qwrap">${star}${renderStudyCard({ word, stage, flipped })}</div>
  <div class="fb">
    ${back}
    <button class="btn b1${disabled}" data-act="fb-no">不认识</button>
    <button class="btn b2${disabled}" data-act="fb-fuzzy">模糊</button>
    <button class="btn b3${disabled}" data-act="fb-know">认识</button>
  </div>
  <div class="kbd">空格 翻面 / 确认 · <kbd>1</kbd> 不认识 · <kbd>2</kbd> 模糊 · <kbd>3</kbd> 认识 · <kbd>←</kbd> 上一个</div>
</div>`;
}

/* ================= 结算 ================= */
export function renderSummary(ctx) {
  const { session, seconds, isSpecial, canUndo } = ctx;
  const words = session.completed.length;
  const total = session.log.know + session.log.fuzzy + session.log.no;
  const acc = total ? Math.round((session.log.know / total) * 100) + "%" : "—";
  const avg = words ? Math.round(seconds / words) + " 秒" : "—";
  const mm = Math.floor(seconds / 60);
  const ss = seconds % 60;
  const warn = session.log.no;

  return `
<div class="page">
  <div class="topbar">
    <div class="left"><h1>这一组背完了</h1></div>
    <span class="muted">用时 ${mm} 分 ${ss} 秒</span>
  </div>

  <div class="card">
    <div class="sum-grid">
      <div class="cell"><b>${words}</b><span>完成词数</span></div>
      <div class="cell"><b>${isSpecial ? 0 : words}</b><span>新学</span></div>
      <div class="cell"><b>${isSpecial ? words : 0}</b><span>复习</span></div>
      <div class="cell"><b>${acc}</b><span>正确率</span></div>
      <div class="cell"><b>${warn}</b><span>新增错词</span></div>
      <div class="cell"><b>${avg}</b><span>平均每个词</span></div>
    </div>
    ${warn > 0 ? `<div class="warnline"><span>这一组有 ${warn} 个词记错了，建议去错词本加练一次。</span></div>` : ""}
  </div>

  <div class="row" style="margin-top:16px">
    ${canUndo ? '<button class="btn" data-act="undo">上一个（撤销最后一张）</button>' : ""}
    <button class="btn solid" data-act="again">再来一组</button>
    <button class="btn" data-act="open-wrong">去错词本看看</button>
    <button class="btn" data-act="go-home">回首页</button>
  </div>
</div>`;
}

/* ================= 词书与计划 ================= */
export function renderLibrary(ctx) {
  const { state, books } = ctx;
  const booksHtml = books.map((b) => {
    const on = b.id === state.settings.currentBook;
    return `<div class="book${on ? " on" : ""}" data-act="switch-book" data-book="${esc(b.id)}">
      <div class="h"><b>${esc(b.name)}</b><span class="tag${on ? " on" : ""}">${on ? "使用中" : "切换"}</span></div>
      <div class="n">${b.total} 词 · 已学 ${b.learned}</div>
      <div class="bar"><i style="width:${b.percent}%"></i></div>
      <div class="foot"><span>掌握 ${b.mastered}</span><span>进度 ${b.percent}%</span></div>
    </div>`;
  }).join("");

  const n = state.settings.dailyNew;
  const chip = (v) => `<div class="c${n === v ? " on" : ""}" data-act="set-daily" data-n="${v}">${v}</div>`;

  return `
<div class="page">
  <div class="topbar">
    <div class="left"><h1>词书与计划</h1></div>
    <span class="muted">切换词书不影响另一本的进度</span>
  </div>

  <div class="books">${booksHtml}</div>

  <div class="sec-title">每日学习计划</div>
  <div class="card">
    <div class="setting">
      <div>
        <b style="font-size:14px">每天新学多少个词</b>
        <div class="hintline">按这个数量自动把词库切成每日任务，复习词另算</div>
      </div>
      <div class="chips">
        ${chip(20)}${chip(50)}${chip(100)}
        <input type="text" inputmode="numeric" placeholder="自定义" id="dailyInput" value="${n === 20 || n === 50 || n === 100 ? "" : n}" data-act="daily-input">
      </div>
    </div>
    <div class="hintline">修改后从明天算起，今天的任务不变。</div>
  </div>

  <div class="sec-title">危险操作</div>
  <div class="card dash">
    <div class="setting">
      <div>
        <b style="font-size:14px">重置进度 / 清空记忆记录</b>
        <div class="hintline">重置后这些词的复习间隔全部归零，需要输入「重置」两个字才执行，且无法撤销</div>
      </div>
      <div class="row">
        <button class="btn danger" data-act="reset-book">重置当前词书</button>
        <button class="btn danger" data-act="clear-all">清空全部记录</button>
      </div>
    </div>
  </div>
</div>`;
}

/* ================= 错词本 / 收藏 ================= */
export function renderListBody(ctx) {
  const { rows, kind, selected } = ctx;
  if (!rows.length) {
    return `<div class="empty"><b>${kind === "wrong" ? "还没有错词，说明你背得挺稳" : "还没收藏单词"}</b>${kind === "wrong" ? "答错或标为「不认识」的词会自动出现在这里" : "学习时点单词右边的星星就能存下来"}</div>`;
  }
  return `<div class="list">${rows.map((r) => `
        <div class="item">
          <div class="chk${selected.has(r.key) ? " on" : ""}" data-act="toggle-sel" data-key="${esc(r.key)}"></div>
          <div class="w"><b>${esc(r.w)}</b><span>${esc(r.p)}</span></div>
          <div class="cn">${esc(r.cn)}</div>
          <div class="st">${r.wrongCount ? "错 " + r.wrongCount + " 次" : esc(r.stageText)}</div>
          <div class="star${r.star ? " on" : ""}" data-act="toggle-star" data-key="${esc(r.key)}">${r.star ? "★" : "☆"}</div>
          <button class="btn sm" data-act="dictate-one" data-key="${esc(r.key)}">默写</button>
        </div>`).join("")}</div>`;
}

export function renderList(ctx) {
  const { rows, kind, query, sort, selected } = ctx;
  const title = kind === "wrong" ? "错词本" : "收藏";

  const sorts = sort === "wrong"
    ? [["count", "错误次数"], ["recent", "最近"], ["alpha", "字母"]]
    : [["alpha", "字母"], ["recent", "最近"]];

  const sortHtml = sorts.map(([k, label]) =>
    `<span class="s${sort === k ? " on" : ""}" data-act="set-sort" data-sort="${k}">${label}</span>`
  ).join("");

  const n = selected.size;
  const selbarId = kind === "wrong" ? "selWrong" : "selFav";
  const allOn = rows.length > 0 && rows.every((r) => selected.has(r.key));

  return `
<div class="page">
  <div class="topbar">
    <div class="left"><h1>${title}</h1><span class="muted" id="listCount">${rows.length} 个词</span></div>
  </div>

  <div class="listbar">
    <input type="text" placeholder="搜单词或中文释义" id="searchInput" value="${esc(query)}" data-act="search">
    <div class="sorts">${sortHtml}</div>
    <button class="btn sm" id="selAllBtn" data-act="select-all">${allOn ? "取消全选" : "全选"}</button>
  </div>

  <div id="listArea">${renderListBody({ rows, kind, selected })}</div>

  <div class="selbar${n ? " on" : ""}" id="${selbarId}">
    <span>已选 ${n} 个</span>
    <button class="btn sm" data-act="dictate-selected">默写所选</button>
    <button class="btn sm" data-act="study-selected">背所选</button>
    <button class="btn sm" data-act="clear-sel">取消</button>
  </div>
</div>`;
}

/* ================= 单词默写 ================= */
export function renderDictateDone(ctx) {
  const { dict, back } = ctx;
  const r = dict.result();
  const asked = r.correct + r.wrong;
  const acc = asked ? Math.round((r.correct / asked) * 100) + "%" : "—";
  return `
<div class="page">
  <div class="topbar">
    <div class="left"><h1>这一组默写完了</h1></div>
    <span class="muted">共 ${r.total} 个词</span>
  </div>
  <div class="card">
    <div class="sum-grid">
      <div class="cell"><b>${r.total}</b><span>词数</span></div>
      <div class="cell"><b>${r.correct}</b><span>拼对</span></div>
      <div class="cell"><b>${r.wrong}</b><span>拼错</span></div>
      <div class="cell"><b>${acc}</b><span>正确率</span></div>
    </div>
  </div>
  <div class="row" style="margin-top:16px">
    <button class="btn solid" data-act="dict-again">再默一遍</button>
    <button class="btn" data-act="dict-exit">回${esc(back || "列表")}</button>
  </div>
</div>`;
}

export function renderDictate(ctx) {
  const { dict, phase, word, back } = ctx;
  const cur = dict.current();
  if (!cur) return renderDictateDone({ dict, back });

  const pct = dict.total ? Math.round((dict.completed.length / dict.total) * 100) : 0;
  const idx = Math.min(dict.completed.length + 1, dict.total);

  const head = `
  <div class="study-top">
    <div class="r1">
      <span class="stage">单词默写</span>
      <span class="meta">第 ${idx} / ${dict.total} 个 · 拼对 ${dict.log.correct} · 拼错 ${dict.log.wrong}</span>
      <button class="btn sm" data-act="dict-exit">退出</button>
    </div>
    <div class="lbar"><i style="width:${pct}%"></i></div>
  </div>`;

  const body = phase === "reveal"
    ? `<div class="qcard">
        <div class="hint">正确拼写是</div>
        <div class="word">${esc(word.w)}</div>
        <div class="ph">${esc(word.p)}</div>
        <div class="cn"><em>${esc(word.pos)}</em>${esc(word.cn)}</div>
        <div class="ex">${esc(word.ex)}<span>${esc(word.excn)}</span></div>
        <div class="dictacts"><button class="btn solid" data-act="dict-next">下一个</button></div>
      </div>`
    : `<div class="qcard">
        <div class="hint">看中文，把英文拼出来</div>
        <div class="cn big">${esc(word.cn)}</div>
        <div class="ph" style="margin-top:12px">${esc(word.pos)}</div>
        <input class="dictin" id="dictInput" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="在这里输入英文，回车提交">
        <div class="dictacts">
          <button class="btn solid" data-act="dict-submit">提交</button>
          <button class="btn" data-act="dict-giveup">不会，看答案</button>
        </div>
      </div>`;

  return `
<div class="page">
  ${head}
  <div class="qwrap">${body}</div>
  <div class="kbd">回车 提交 / 下一个 · Esc 退出</div>
</div>`;
}

/* ================= 弹窗 ================= */
export function renderConfirmModal(ctx) {
  const { title, text, word, okText } = ctx;
  return `<div class="mask" data-act="modal-mask">
    <div class="modal">
      <h3>${esc(title)}</h3>
      <p>${esc(text)}</p>
      <input type="text" id="confirmInput" placeholder="输入「${esc(word)}」确认" data-act="modal-input">
      <div class="acts">
        <button class="btn" data-act="modal-cancel">取消</button>
        <button class="btn solid" data-act="modal-ok">${esc(okText || "确认")}</button>
      </div>
    </div>
  </div>`;
}