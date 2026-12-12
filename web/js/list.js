/**
 * 错词本 / 收藏 列表的查询与选择：纯函数，方便直接测。
 * 中文释义也能搜（原来只按整段重新渲染，输入法拼写会被打断）。
 */

export function normalizeQuery(q) {
  return String(q == null ? "" : q).trim().toLowerCase();
}

export function matchRow(row, q) {
  const key = normalizeQuery(q);
  if (!key) return true;
  const w = String(row.w == null ? "" : row.w).toLowerCase();
  const cn = String(row.cn == null ? "" : row.cn).toLowerCase();
  return w.indexOf(key) >= 0 || cn.indexOf(key) >= 0;
}

export function filterRows(rows, query) {
  const q = normalizeQuery(query);
  return rows.filter((r) => matchRow(r, q));
}

export function sortRows(rows, sort) {
  const list = rows.slice();
  if (sort === "count") {
    list.sort((a, b) => (b.wrongCount || 0) - (a.wrongCount || 0) || a.w.localeCompare(b.w));
  } else if (sort === "recent") {
    list.sort((a, b) => String(b.recent || "").localeCompare(String(a.recent || "")) || a.w.localeCompare(b.w));
  } else {
    list.sort((a, b) => a.w.localeCompare(b.w));
  }
  return list;
}

export function allSelected(selected, keys) {
  if (!keys || !keys.length) return false;
  return keys.every((k) => selected.has(k));
}

/** 全选 / 取消全选：只作用在当前筛选出来的这些词上 */
export function toggleSelectAll(selected, keys) {
  const on = allSelected(selected, keys);
  if (on) {
    for (const k of keys) selected.delete(k);
  } else {
    for (const k of keys) selected.add(k);
  }
  return !on;
}